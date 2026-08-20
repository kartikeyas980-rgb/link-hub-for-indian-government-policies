import { NextResponse } from 'next/server';
import { execSync } from 'child_process';
import path from 'path';
import fs from 'fs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface ModelMetrics {
  name: string;
  category_accuracy: number;
  subcategory_accuracy: number;
  cv_category_mean: number;
  cv_category_std: number;
  cv_subcategory_mean: number;
  cv_subcategory_std: number;
}

interface PythonResult {
  models: ModelMetrics[];
  best_category: string;
  best_subcategory: string;
  real_world_cv_category: number;
  real_world_cv_subcategory: number;
  training_examples: number;
  testing_examples: number;
  total_csv_entries: number;
  india_entries: number;
  labeled_entries: number;
  distribution: Record<string, number>;
}

function parseMetrics(output: string): PythonResult {
  const lines = output.split('\n');

  const models: ModelMetrics[] = [];
  let bestCat = '', bestSub = '';
  let rwCvCat = 0, rwCvSub = 0;
  let trainingEx = 0, testingEx = 0;
  let totalCsv = 0, indiaEntries = 0, labeledEntries = 0;
  const dist: Record<string, number> = {};

  let inModelTable = false;
  let inDistribution = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.includes('Training examples:')) {
      const m = line.match(/(\d+)/);
      if (m) trainingEx = parseInt(m[1]);
    }
    if (line.includes('Testing examples:')) {
      const m = line.match(/(\d+)/);
      if (m) testingEx = parseInt(m[1]);
    }
    if (line.includes('Total entries in CSV:')) {
      const m = line.match(/(\d+)/);
      if (m) totalCsv = parseInt(m[1]);
    }
    if (line.includes('Indian entries found:')) {
      const m = line.match(/(\d+)/);
      if (m) indiaEntries = parseInt(m[1]);
    }
    if (line.includes('Labeled entries (ground truth) found:')) {
      const m = line.match(/(\d+)/);
      if (m) labeledEntries = parseInt(m[1]);
    }

    if (line.includes('Model') && line.includes('Cat Acc') && line.includes('Sub Acc')) {
      inModelTable = true;
      continue;
    }
    if (line.includes('---')) {
      if (inModelTable) continue;
    }

    if (inModelTable && line.trim() && !line.includes('Best') && !line.includes('Model')) {
      const parts = line.trim().split(/\s+/);
      if (parts.length >= 7) {
        models.push({
          name: parts.slice(0, -6).join(' '),
          category_accuracy: parseFloat(parts[parts.length - 6]),
          subcategory_accuracy: parseFloat(parts[parts.length - 5]),
          cv_category_mean: parseFloat(parts[parts.length - 4]),
          cv_category_std: parseFloat(parts[parts.length - 3].replace('(+/-', '').replace(')', '')),
          cv_subcategory_mean: parseFloat(parts[parts.length - 2]),
          cv_subcategory_std: parseFloat(parts[parts.length - 1].replace('(+/-', '').replace(')', '')),
        });
      }
    }
    if (inModelTable && line.includes('Best Category')) {
      inModelTable = false;
      const m = line.match(/Best Category model: (.+) \(/);
      if (m) bestCat = m[1];
    }
    if (line.includes('Best Subcategory model:')) {
      const m = line.match(/Best Subcategory model: (.+) \(/);
      if (m) bestSub = m[1];
    }

    if (line.includes('Category CV:')) {
      const m = line.match(/Category CV:\s+([\d.]+)/);
      if (m) rwCvCat = parseFloat(m[1]);
    }
    if (line.includes('Subcategory CV:')) {
      const m = line.match(/Subcategory CV:\s+([\d.]+)/);
      if (m) rwCvSub = parseFloat(m[1]);
    }

    if (line.includes('CLASSIFICATION DISTRIBUTION')) {
      inDistribution = true;
      continue;
    }
    if (inDistribution && line.trim()) {
      const m = line.match(/\s{2}(.+)\s+(\d+) entries/);
      if (m) dist[m[1].trim()] = parseInt(m[2]);
    }
    if (inDistribution && line.includes('DONE!')) {
      inDistribution = false;
    }
  }

  return {
    models,
    best_category: bestCat,
    best_subcategory: bestSub,
    real_world_cv_category: rwCvCat,
    real_world_cv_subcategory: rwCvSub,
    training_examples: trainingEx,
    testing_examples: testingEx,
    total_csv_entries: totalCsv,
    india_entries: indiaEntries,
    labeled_entries: labeledEntries,
    distribution: dist,
  };
}

export async function GET() {
  try {
    const classifierPath = path.join(process.cwd(), 'rawdataset', 'classifier.py');
    if (!fs.existsSync(classifierPath)) {
      return NextResponse.json({ error: 'Classifier not found at ' + classifierPath }, { status: 500 });
    }

    const stdout = execSync(`python "${classifierPath}"`, {
      timeout: 120000,
      cwd: process.cwd(),
      encoding: 'utf-8',
    });

    const result = parseMetrics(stdout);

    const modelPerformancePath = path.join(process.cwd(), 'rawdataset', 'model_performance.png');
    let chartBase64: string | null = null;
    if (fs.existsSync(modelPerformancePath)) {
      chartBase64 = fs.readFileSync(modelPerformancePath).toString('base64');
    }

    return NextResponse.json({ ...result, chartBase64 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: 'Failed to run Python classifier', details: message }, { status: 500 });
  }
}
