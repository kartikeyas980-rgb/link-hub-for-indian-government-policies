import { trainingData, testingData, type TrainingExample, type TestResult, type TrainingStats } from '@/data/trainingData';

export interface ClassifierModel {
  name: string;
  train(data: TrainingExample[]): void;
  predictCategory(text: string): 'scheme' | 'job';
  predictSubcategory(text: string): 'education' | 'health' | 'agriculture' | 'others';
  predict(text: string): { category: 'scheme' | 'job'; subcategory: 'education' | 'health' | 'agriculture' | 'others' };
  test(testData: TrainingExample[]): TestResult;
  getTrainingStats(): TrainingStats;
  isTrained(): boolean;
}

export interface ModelComparisonResult {
  name: string;
  accuracy: number;
  categoryAccuracy: number;
  subcategoryAccuracy: number;
  correct: number;
  totalTested: number;
}

export interface FullComparison {
  models: ModelComparisonResult[];
  trainingStats: { totalTrainingDocs: number; vocabularySize: number; categoryDistribution: Record<string, number>; subcategoryDistribution: Record<string, number> };
  confusionMatrices: Record<string, Record<string, Record<string, number>>>;
}

const STOP_WORDS = new Set([
  'the','and','for','are','but','not','you','all','can','had','her','was','one',
  'our','out','has','any','may','its','per','with','from','this','that','have',
  'been','were','will','would','could','should','their','them','they','what',
  'when','where','which','into','over','such','than','also','about','after',
  'before','between','other','more','some','these','those','each','very','just',
  'than','then','make','like','than','then',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter(w => w.length > 2 && !STOP_WORDS.has(w));
}

function buildVocabulary(data: TrainingExample[]): Set<string> {
  const vocab = new Set<string>();
  for (const ex of data) {
    for (const t of tokenize(ex.text)) vocab.add(t);
  }
  return vocab;
}

function textToVector(text: string, vocab: string[]): number[] {
  const tokens = tokenize(text);
  const vec = new Array(vocab.length).fill(0);
  for (const t of tokens) {
    const idx = vocab.indexOf(t);
    if (idx !== -1) vec[idx]++;
  }
  return vec;
}

function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  if (na === 0 || nb === 0) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

function softmax(logits: number[]): number[] {
  const max = Math.max(...logits);
  const exps = logits.map(l => Math.exp(l - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map(e => e / sum);
}

function sigmoid(z: number): number {
  return 1 / (1 + Math.exp(-Math.max(-500, Math.min(500, z))));
}

function runTest(model: ClassifierModel, data: TrainingExample[]): TestResult {
  let categoryCorrect = 0;
  let subcategoryCorrect = 0;
  const confusionMatrix: Record<string, Record<string, number>> = {};

  for (const example of data) {
    const predictedCategory = model.predictCategory(example.text);
    const predictedSubcategory = model.predictSubcategory(example.text);

    if (predictedCategory === example.category) categoryCorrect++;
    if (predictedSubcategory === example.subcategory) subcategoryCorrect++;

    const key = `${example.category}/${example.subcategory}`;
    const predictedKey = `${predictedCategory}/${predictedSubcategory}`;
    if (!confusionMatrix[key]) confusionMatrix[key] = {};
    confusionMatrix[key][predictedKey] = (confusionMatrix[key][predictedKey] || 0) + 1;
  }

  const total = data.length;
  return {
    accuracy: (categoryCorrect + subcategoryCorrect) / (2 * total),
    categoryAccuracy: categoryCorrect / total,
    subcategoryAccuracy: subcategoryCorrect / total,
    confusionMatrix,
    totalTested: total,
    correct: categoryCorrect + subcategoryCorrect,
  };
}

// ============ NAIVE BAYES ============

class NaiveBayesClassifier implements ClassifierModel {
  name = 'Naive Bayes';
  private categoryCounts: Record<string, number> = {};
  private subcategoryCounts: Record<string, number> = {};
  private categoryWordCounts: Record<string, Record<string, number>> = {};
  private subcategoryWordCounts: Record<string, Record<string, number>> = {};
  private totalDocs = 0;
  private vocabulary = new Set<string>();
  private trained = false;

  train(data: TrainingExample[]): void {
    for (const example of data) {
      const tokens = tokenize(example.text);
      const cat = example.category;
      const sub = example.subcategory;

      this.categoryCounts[cat] = (this.categoryCounts[cat] || 0) + 1;
      this.subcategoryCounts[sub] = (this.subcategoryCounts[sub] || 0) + 1;
      this.totalDocs++;

      if (!this.categoryWordCounts[cat]) this.categoryWordCounts[cat] = {};
      if (!this.subcategoryWordCounts[sub]) this.subcategoryWordCounts[sub] = {};

      for (const token of tokens) {
        this.vocabulary.add(token);
        this.categoryWordCounts[cat][token] = (this.categoryWordCounts[cat][token] || 0) + 1;
        this.subcategoryWordCounts[sub][token] = (this.subcategoryWordCounts[sub][token] || 0) + 1;
      }
    }
    this.trained = true;
  }

  private predictFromModel(text: string, wordCounts: Record<string, Record<string, number>>, counts: Record<string, number>): string {
    const tokens = tokenize(text);
    const vocabSize = this.vocabulary.size;
    const totalInClass = Object.values(counts).reduce((a, b) => a + b, 0);

    let bestClass = '';
    let bestProb = -Infinity;

    for (const cls of Object.keys(counts)) {
      const prior = Math.log(counts[cls] / totalInClass);
      const totalWordsInClass = Object.values(wordCounts[cls] || {}).reduce((a, b) => a + b, 0);
      let logProb = prior;
      for (const token of tokens) {
        const wordFreq = (wordCounts[cls] && wordCounts[cls][token]) || 0;
        logProb += Math.log((wordFreq + 1) / (totalWordsInClass + vocabSize));
      }
      if (logProb > bestProb) { bestProb = logProb; bestClass = cls; }
    }
    return bestClass;
  }

  predictCategory(text: string): 'scheme' | 'job' {
    return this.predictFromModel(text, this.categoryWordCounts, this.categoryCounts) as 'scheme' | 'job';
  }
  predictSubcategory(text: string): 'education' | 'health' | 'agriculture' | 'others' {
    return this.predictFromModel(text, this.subcategoryWordCounts, this.subcategoryCounts) as 'education' | 'health' | 'agriculture' | 'others';
  }
  predict(text: string): { category: 'scheme' | 'job'; subcategory: 'education' | 'health' | 'agriculture' | 'others' } {
    return { category: this.predictCategory(text), subcategory: this.predictSubcategory(text) };
  }
  test(testData: TrainingExample[]): TestResult { return runTest(this, testData); }
  getTrainingStats() {
    return {
      totalTrainingDocs: this.totalDocs,
      vocabularySize: this.vocabulary.size,
      categoryDistribution: { ...this.categoryCounts },
      subcategoryDistribution: { ...this.subcategoryCounts },
    };
  }
  isTrained(): boolean { return this.trained; }
}

// ============ LOGISTIC REGRESSION ============

class LogisticRegressionClassifier implements ClassifierModel {
  name = 'Logistic Regression';
  private vocab: string[] = [];
  private categoryWeights: Record<string, number[]> = {};
  private subcategoryWeights: Record<string, number[]> = {};
  private categoryBias: Record<string, number> = {};
  private subcategoryBias: Record<string, number> = {};
  private categoryList: string[] = [];
  private subcategoryList: string[] = [];
  private trained = false;
  private totalDocs = 0;
  private catDist: Record<string, number> = {};
  private subDist: Record<string, number> = {};

  train(data: TrainingExample[]): void {
    this.vocab = [...buildVocabulary(data)];
    const cats = [...new Set(data.map(d => d.category))];
    const subs = [...new Set(data.map(d => d.subcategory))];
    this.categoryList = cats;
    this.subcategoryList = subs;

    for (const cat of cats) {
      this.categoryWeights[cat] = new Array(this.vocab.length).fill(0);
      this.categoryBias[cat] = 0;
    }
    for (const sub of subs) {
      this.subcategoryWeights[sub] = new Array(this.vocab.length).fill(0);
      this.subcategoryBias[sub] = 0;
    }

    this.totalDocs = data.length;
    for (const d of data) {
      this.catDist[d.category] = (this.catDist[d.category] || 0) + 1;
      this.subDist[d.subcategory] = (this.subDist[d.subcategory] || 0) + 1;
    }

    const learningRate = 0.1;
    const epochs = 50;

    for (let epoch = 0; epoch < epochs; epoch++) {
      for (const example of data) {
        const vec = textToVector(example.text, this.vocab);

        for (const cat of cats) {
          const target = example.category === cat ? 1 : 0;
          let z = this.categoryBias[cat];
          for (let i = 0; i < vec.length; i++) z += this.categoryWeights[cat][i] * vec[i];
          const pred = sigmoid(z);
          const error = pred - target;
          this.categoryBias[cat] -= learningRate * error;
          for (let i = 0; i < vec.length; i++) {
            this.categoryWeights[cat][i] -= learningRate * error * vec[i];
          }
        }

        for (const sub of subs) {
          const target = example.subcategory === sub ? 1 : 0;
          let z = this.subcategoryBias[sub];
          for (let i = 0; i < vec.length; i++) z += this.subcategoryWeights[sub][i] * vec[i];
          const pred = sigmoid(z);
          const error = pred - target;
          this.subcategoryBias[sub] -= learningRate * error;
          for (let i = 0; i < vec.length; i++) {
            this.subcategoryWeights[sub][i] -= learningRate * error * vec[i];
          }
        }
      }
    }
    this.trained = true;
  }

  private predictOne(text: string, weights: Record<string, number[]>, bias: Record<string, number>, classes: string[]): string {
    const vec = textToVector(text, this.vocab);
    const scores = classes.map(cls => {
      let z = bias[cls] || 0;
      const w = weights[cls] || [];
      for (let i = 0; i < vec.length; i++) z += (w[i] || 0) * vec[i];
      return z;
    });
    const probs = softmax(scores);
    let bestIdx = 0;
    for (let i = 1; i < probs.length; i++) {
      if (probs[i] > probs[bestIdx]) bestIdx = i;
    }
    return classes[bestIdx];
  }

  predictCategory(text: string): 'scheme' | 'job' {
    return this.predictOne(text, this.categoryWeights, this.categoryBias, this.categoryList) as 'scheme' | 'job';
  }
  predictSubcategory(text: string): 'education' | 'health' | 'agriculture' | 'others' {
    return this.predictOne(text, this.subcategoryWeights, this.subcategoryBias, this.subcategoryList) as 'education' | 'health' | 'agriculture' | 'others';
  }
  predict(text: string) {
    return { category: this.predictCategory(text), subcategory: this.predictSubcategory(text) };
  }
  test(testData: TrainingExample[]): TestResult { return runTest(this, testData); }
  getTrainingStats() {
    return {
      totalTrainingDocs: this.totalDocs, vocabularySize: this.vocab.length,
      categoryDistribution: { ...this.catDist }, subcategoryDistribution: { ...this.subDist },
    };
  }
  isTrained(): boolean { return this.trained; }
}

// ============ K-NEAREST NEIGHBORS ============

class KNNClassifier implements ClassifierModel {
  name = 'K-Nearest Neighbors (k=5)';
  private trainVectors: number[][] = [];
  private trainLabels: Array<{ category: string; subcategory: string }> = [];
  private vocab: string[] = [];
  private trained = false;
  private k = 5;
  private catDist: Record<string, number> = {};
  private subDist: Record<string, number> = {};

  train(data: TrainingExample[]): void {
    this.vocab = [...buildVocabulary(data)];
    this.trainVectors = data.map(d => textToVector(d.text, this.vocab));
    this.trainLabels = data.map(d => ({ category: d.category, subcategory: d.subcategory }));
    for (const d of data) {
      this.catDist[d.category] = (this.catDist[d.category] || 0) + 1;
      this.subDist[d.subcategory] = (this.subDist[d.subcategory] || 0) + 1;
    }
    this.trained = true;
  }

  private predictOne(text: string): { category: string; subcategory: string } {
    const vec = textToVector(text, this.vocab);
    const similarities = this.trainVectors.map((tv, i) => ({
      sim: cosineSimilarity(vec, tv),
      label: this.trainLabels[i],
    }));
    similarities.sort((a, b) => b.sim - a.sim);
    const topK = similarities.slice(0, this.k);

    const catVotes: Record<string, number> = {};
    const subVotes: Record<string, number> = {};
    for (const neighbor of topK) {
      const weight = Math.max(0.1, neighbor.sim);
      catVotes[neighbor.label.category] = (catVotes[neighbor.label.category] || 0) + weight;
      subVotes[neighbor.label.subcategory] = (subVotes[neighbor.label.subcategory] || 0) + weight;
    }

    let bestCat = '', bestCatVotes = -1;
    for (const [c, v] of Object.entries(catVotes)) { if (v > bestCatVotes) { bestCatVotes = v; bestCat = c; } }
    let bestSub = '', bestSubVotes = -1;
    for (const [s, v] of Object.entries(subVotes)) { if (v > bestSubVotes) { bestSubVotes = v; bestSub = s; } }

    return { category: bestCat, subcategory: bestSub };
  }

  predictCategory(text: string): 'scheme' | 'job' {
    return this.predictOne(text).category as 'scheme' | 'job';
  }
  predictSubcategory(text: string): 'education' | 'health' | 'agriculture' | 'others' {
    return this.predictOne(text).subcategory as 'education' | 'health' | 'agriculture' | 'others';
  }
  predict(text: string) {
    return this.predictOne(text) as { category: 'scheme' | 'job'; subcategory: 'education' | 'health' | 'agriculture' | 'others' };
  }
  test(testData: TrainingExample[]): TestResult { return runTest(this, testData); }
  getTrainingStats() {
    return {
      totalTrainingDocs: this.trainLabels.length, vocabularySize: this.vocab.length,
      categoryDistribution: { ...this.catDist }, subcategoryDistribution: { ...this.subDist },
    };
  }
  isTrained(): boolean { return this.trained; }
}

// ============ EXPORTS ============

let nbInstance: NaiveBayesClassifier | null = null;
let lrInstance: LogisticRegressionClassifier | null = null;
let knnInstance: KNNClassifier | null = null;
let cachedComparison: FullComparison | null = null;
let cachedTrainingStats: TrainingStats | null = null;

export function getClassifier(): ClassifierModel {
  if (!nbInstance || !nbInstance.isTrained()) {
    nbInstance = new NaiveBayesClassifier();
    nbInstance.train(trainingData);
  }
  return nbInstance;
}

export function getLogisticRegression(): ClassifierModel {
  if (!lrInstance || !lrInstance.isTrained()) {
    lrInstance = new LogisticRegressionClassifier();
    lrInstance.train(trainingData);
  }
  return lrInstance;
}

export function getKNN(): ClassifierModel {
  if (!knnInstance || !knnInstance.isTrained()) {
    knnInstance = new KNNClassifier();
    knnInstance.train(trainingData);
  }
  return knnInstance;
}

export function getTestResults(): TestResult {
  return getClassifier().test(testingData);
}

export function getComparisonResults(): FullComparison {
  if (cachedComparison) return cachedComparison;

  const models = [
    { name: 'Naive Bayes', fn: () => getClassifier() },
    { name: 'Logistic Regression', fn: () => getLogisticRegression() },
    { name: 'K-Nearest Neighbors (k=5)', fn: () => getKNN() },
  ];

  const modelResults: ModelComparisonResult[] = [];
  const confusionMatrices: Record<string, Record<string, Record<string, number>>> = {};

  for (const { name, fn } of models) {
    const model = fn();
    const result = model.test(testingData);
    modelResults.push({
      name,
      accuracy: result.accuracy,
      categoryAccuracy: result.categoryAccuracy,
      subcategoryAccuracy: result.subcategoryAccuracy,
      correct: result.correct,
      totalTested: result.totalTested,
    });
    confusionMatrices[name] = result.confusionMatrix;
  }

  const trainingStats = getClassifier().getTrainingStats();

  cachedComparison = { models: modelResults, trainingStats, confusionMatrices };
  return cachedComparison;
}

export function getTrainingStats() {
  if (cachedTrainingStats) return cachedTrainingStats;
  cachedTrainingStats = getClassifier().getTrainingStats();
  return cachedTrainingStats;
}

export function classifyResource(
  name: string,
  description: string,
  eligibility: string
): { category: 'scheme' | 'job'; subcategory: 'education' | 'health' | 'agriculture' | 'others' } {
  return getClassifier().predict(`${name} ${description} ${eligibility}`);
}

export function classifyMany(
  items: Array<{ name: string; description: string; eligibility: string }>
): Array<{ category: 'scheme' | 'job'; subcategory: 'education' | 'health' | 'agriculture' | 'others' }> {
  return items.map(item => getClassifier().predict(`${item.name} ${item.description} ${item.eligibility}`));
}
