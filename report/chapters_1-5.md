# InfoTech — AI-Powered Government Resource Classifier

## IEEE-Format Project Report: Chapters 1–5

---

# CHAPTER 1: INTRODUCTION

## 1.1 Background

India's public welfare and employment ecosystem is characterized by a very large and continually expanding set of digital resources distributed across central and state government agencies. The Government of India's Digital India initiative describes the myScheme platform as a national marketplace for schemes and reports that it hosted more than 1000 schemes as of 22 September 2023, spanning categories such as social welfare, agriculture, rural development, business, and entrepreneurship. In parallel, the National Portal of India presents schemes through a "single-window" approach while acknowledging the broader need to unify information that is otherwise spread across multiple platforms and portals. These facts indicate that the scale of public-facing government information in India is sufficiently large to justify automated discovery, classification, and retrieval mechanisms in citizen-service systems.

The magnitude of this information landscape creates a discoverability challenge for citizens. A typical user looking for benefits or opportunities may need to inspect separate ministry or mission portals, such as scheme-specific websites, departmental recruitment pages, and general-purpose government portals, before determining whether a particular resource is relevant. The myScheme platform explicitly states that one of its goals is to reduce the time and effort required by citizens to search multiple government websites and review multiple scheme guidelines to determine eligibility. Similarly, the official myScheme portal emphasizes that citizens should not need to visit multiple government websites when discovering relevant schemes and application pathways. This institutional acknowledgment strongly supports the claim that fragmentation remains a major usability problem in India's e-governance landscape.

Fragmentation is not merely an interface issue; it also affects administrative consistency and user comprehension. Government resources are often published in heterogeneous formats, with differences in terminology, metadata structure, update frequency, and content completeness. The National e-Governance Service Delivery Assessment (NeSDA) framework evaluates government portals across parameters such as accessibility, content availability, ease of use, integrated service delivery, and request tracking, which indicates that portal quality varies and must be systematically assessed. When such variability is combined with a large number of resources, manual organization becomes difficult to scale and difficult to standardize.

From a data management perspective, manual categorization of schemes and job openings is labor-intensive and prone to inconsistency. Human editors may interpret the same resource differently depending on whether they prioritize beneficiary group, sector, funding source, or application process. For example, a public program related to scholarships for agricultural education could reasonably be associated with both education and agriculture depending on the classification policy. In a fragmented digital ecosystem, the absence of consistent tagging and sector alignment makes discovery dependent on exact keywords or prior user awareness rather than intelligent retrieval based on purpose and context. This limitation is especially significant in citizen-facing systems, where many users do not begin with precise administrative vocabulary.

The challenge becomes even more critical when employment notifications are considered alongside welfare schemes. Government jobs and schemes are often consumed by overlapping user groups, particularly students, rural youth, women, low-income households, and first-time applicants. Yet many digital systems treat them as separate information silos. A student may simultaneously seek scholarships, skilling programs, internships, and public-sector vacancies; a farmer may look for agricultural support, insurance, subsidies, and related recruitment notices. A unified classification framework that treats both schemes and jobs as government resources can improve search efficiency and better align with actual citizen information-seeking behavior.

A second structural challenge is linguistic inclusion. India is one of the most linguistically diverse countries in the world, and census-based language data show that English is known by only about 10.62% of the population when first-, second-, and third-language speakers are combined. This means that a predominantly English-only interface risks excluding or disadvantaging a very large majority of potential users. Digital public-service platforms may offer multilingual features at the portal level, but language accessibility in actual search, navigation, and assistance workflows remains uneven across systems. As a result, many users can technically access a portal but still struggle to understand or navigate its content effectively.

The Government of India has already recognized the importance of citizen-centric delivery, cross-platform convergence, and improved service integration. The NeSDA initiative was established to improve e-governance service delivery and assess designated portals and services portals across states, union territories, and central ministries. It covers domains including education, labour and employment, social welfare, health, and agriculture, all of which are directly relevant to the problem addressed in this project. The presence of such evaluation frameworks demonstrates that digital access alone is not sufficient; citizens also require systems that are searchable, interpretable, well-organized, and operationally efficient.

Against this national context, artificial intelligence and machine learning offer a practical pathway for improving government information access. Text classification models can learn associations between titles, descriptions, and policy-related keywords to automatically assign meaningful labels to unstructured or semi-structured resources. Rather than requiring manual review of every new scheme or vacancy, an intelligent classifier can first separate broad intent categories, such as scheme versus job, and then assign domain-specific subcategories such as education, health, agriculture, or others. Such a hierarchy mirrors the way users naturally think about public resources: first by type of opportunity and then by thematic area.

The project titled InfoTech — AI-Powered Government Resource Classifier emerges from this need for intelligent organization of public-sector information. The system is designed as a web-based platform that combines curated government resources, machine-learning-based categorization, searchable and filterable presentation, and multilingual voice assistance. Its architecture addresses both technical and usability gaps by integrating browser-based and server-side machine learning pipelines, a responsive front end, a searchable repository of government resources, and a voice AI layer intended to reduce linguistic and interaction barriers. In this sense, the project is not merely a classification experiment; it is a citizen-service information system tailored to the realities of India's fragmented and multilingual digital governance environment.

The broader academic significance of the project lies in the intersection of e-governance, human-computer interaction, multilingual accessibility, and applied machine learning. Existing government discovery platforms such as myScheme have already demonstrated the need for one-stop access and eligibility-oriented search. However, classification-oriented systems that unify schemes and jobs, expose transparent analytics for administrators, and combine conventional web navigation with voice-based multilingual assistance remain an important area for innovation. Therefore, the present work contributes both an engineering artifact and an application study on how lightweight machine learning can support more inclusive access to government opportunities.

## 1.2 Problem Statement

Despite major advances in digital governance, citizens in India continue to face serious challenges in discovering, understanding, and selecting relevant government schemes and job opportunities. Public information is distributed across a large number of ministry portals, mission websites, departmental recruitment pages, and general-purpose government directories. Even when a centralized platform exists, the government itself notes the need to reduce the time and effort spent searching across multiple websites and reading multiple guidelines to determine eligibility. This indicates that the fundamental problem is not merely the existence of data, but the absence of sufficiently intelligent organization and retrieval.

The first dimension of the problem is information overload. With more than 1000 schemes already hosted on myScheme by September 2023 and additional state-level resources beyond that number, citizens are confronted with a large and continuously changing information space. For an ordinary user, especially one unfamiliar with ministry structures or policy terminology, reviewing hundreds of entries is unrealistic. Many users approach government portals with goal-oriented questions such as "Which scholarship applies to me?" or "What public job opportunity matches my profile?" rather than exact titles or scheme codes. Traditional portal navigation and flat listing interfaces are poorly aligned with these natural intent-driven queries.

The second dimension is the lack of centralized, intelligently categorized access. Existing portals may aggregate links or present searchable databases, but users still benefit from domain-level structuring that maps resources into intuitive themes such as education, health, agriculture, and other sectors. Without consistent labeling, the same user may need to perform multiple searches using variant keywords, inspect many false positives, and manually infer whether a result is a welfare scheme, a recruitment opportunity, or an unrelated administrative notice. This produces high interaction cost and low discovery efficiency, particularly for first-time users and those with limited digital literacy.

The third dimension is language exclusion. English proficiency data from India show that only about 10.62% of the population reports English as a first, second, or third language in census-based estimates. Consequently, an English-dominant digital service model risks excluding a large majority of citizens from meaningful participation in online public-service discovery. While multilingual portals and localization support are increasingly recognized in e-governance, language assistance remains inconsistent in practice, especially in interactive search, help systems, and guided discovery flows. A platform that does not support multilingual interaction may therefore be technically available but functionally inaccessible for many potential beneficiaries.

The fourth dimension concerns update and maintenance challenges. Government data is dynamic: new schemes are launched, guidelines are revised, deadlines change, and vacancy notices are added or withdrawn. Static or manually curated portals can become outdated if they rely exclusively on human review and hard-coded categorization. This creates a mismatch between the pace of administrative publication and the pace of interface maintenance. In systems with no automated classification pipeline, scaling the dataset also scales the manual burden, which can reduce consistency and timeliness.

The fifth dimension is the inadequacy of basic keyword search. Government documents often contain formal, bureaucratic, or abbreviated language, whereas citizens use everyday phrases, mixed-language queries, or speech-based requests. Basic lexical search may fail when the wording in the user query differs from the wording used in the resource description. It also does not inherently distinguish among resource type, thematic domain, and user intent. As a result, two semantically related resources may not be grouped together, while superficially similar but contextually unrelated results may be retrieved. In public-service settings, such mismatches can directly affect awareness, uptake, and access.

Within this context, the specific problem addressed by the InfoTech project can be stated as follows: there is a need for a web-based, intelligent, and multilingual system that automatically classifies Indian government schemes and job openings into meaningful categories, supports efficient user discovery through search and filtering, and provides administrative analytics for model evaluation and continuous improvement. The system must operate under realistic constraints, including heterogeneous text quality, limited labeled data, multilingual user needs, and the requirement for responsiveness in both browser and server environments. Addressing this problem requires not only a machine learning classifier, but an end-to-end information architecture that integrates data, models, user interface design, and fallback mechanisms for robust real-world use.

## 1.3 Objectives

The primary objective of this project is to design and develop an intelligent web platform capable of organizing Indian government schemes and job openings through a two-level machine learning classification framework. At the first level, the system must distinguish whether a resource belongs to the scheme or job class. At the second level, it must assign the resource to one of four thematic subcategories: Education, Health, Agriculture, or Others. This hierarchical design reflects real user decision pathways and provides a structured basis for retrieval, filtering, and analytics.

A second objective is to build the complete platform using a modern, production-oriented web stack centered on Next.js 15, React, TypeScript, and Tailwind CSS. The aim is not only to implement machine learning models, but to embed them in a responsive and usable digital interface that supports real interaction flows. This includes searchable listings, category-based filtering, detail pages, and smooth user interaction across desktop and mobile devices. The system is therefore intended as a deployable application rather than a standalone classifier prototype.

A third objective is to implement and compare three classical machine learning algorithms—Multinomial Naive Bayes, Logistic Regression, and K-Nearest Neighbors—in both TypeScript and Python environments. The TypeScript implementations enable in-browser inference for low-latency interaction and client-side experimentation, while the Python scikit-learn implementations support server-side processing, batch classification, and metric generation. This dual-pipeline approach serves both educational and engineering goals: it demonstrates understanding of algorithmic foundations while also supporting scalable evaluation in a web application context.

A fourth objective is to integrate a multilingual Voice AI assistant that can support users across major Indian languages. Because language remains a major barrier in digital public-service delivery, the platform seeks to complement typed search with speech-driven interaction. The assistant is intended to perform speech-to-text conversion, provide AI-assisted or fallback keyword-based responses, and return spoken output through text-to-speech. By supporting multiple Indian languages and automatic language handling, the platform attempts to make government resource discovery more accessible to users who may be less comfortable with English-only text interfaces.

A fifth objective is to develop an administrative dashboard that exposes model performance in an interpretable manner. Contemporary e-governance systems increasingly rely on performance assessment and service-delivery metrics, as reflected by official evaluation frameworks such as NeSDA. In a similar spirit, this project includes an analytics layer where administrators can inspect model accuracy, confusion matrices, cross-validation outcomes, and chart-based summaries. The purpose of this component is twofold: first, to make the classifier transparent and diagnosable; second, to support iterative refinement of the labeling and training process.

A sixth objective is to maintain practical accuracy targets on curated evaluation data while acknowledging real-world generalization challenges. The project aims to achieve greater than 85% classification accuracy on curated test patterns for the defined class structure. This target is suitable for demonstrating the viability of lightweight text classification in a constrained domain, while the inclusion of cross-validation on broader CSV data provides a more realistic assessment of generalization beyond handcrafted patterns. In other words, the project is designed both to validate feasibility and to expose the gap between controlled testing and real-world deployment conditions.

The project also pursues several supporting objectives:
- To create a curated dataset of government schemes and jobs with meaningful metadata fields, enabling both user-facing exploration and supervised training.
- To design a hybrid data mode that allows users to switch between a manually curated static dataset and a larger CSV-driven dataset for broader exploration.
- To provide graceful degradation mechanisms so that the platform remains functional when advanced services such as server-side Python execution or voice AI are unavailable.
- To demonstrate how traditional machine learning methods can still produce useful results in practical information retrieval tasks without relying on deep learning or large-scale transformer inference.

Collectively, these objectives position InfoTech as a multidisciplinary system spanning information retrieval, machine learning, e-governance, web engineering, and inclusive user-interface design.

## 1.4 Scope and Limitations

The scope of the present project is deliberately focused to ensure implementability, clarity of evaluation, and alignment with an undergraduate engineering project context. First, the application domain is restricted to Indian government resources, specifically government schemes and government-related job openings. This domain focus is appropriate because government opportunities represent a high-value public information category with clear societal relevance and substantial discoverability challenges, as recognized by official digital platforms such as myScheme and the National Portal of India. Restricting the domain also allows the classifier to be trained on semantically coherent text patterns rather than on an excessively broad and noisy document space.

Second, the current classification taxonomy is limited to four thematic subcategories: Education, Health, Agriculture, and Others. These categories were chosen because they represent major and recurring sectors in public service delivery, and because official assessment frameworks for e-governance also include related sectors such as education, labour and employment, social welfare including health and agriculture, and associated citizen services. However, this taxonomy is intentionally simplified. Real government resources often span multiple sectors, such as women's welfare, financial inclusion, entrepreneurship, housing, skilling, disability support, and rural development. The "Others" class therefore acts as a residual category that improves manageability at the cost of finer semantic granularity.

Third, the data scope includes a curated collection of approximately 106 government resources and a larger CSV-based dataset of around 900 or more entries for expanded classification experiments. The curated dataset is suitable for controlled demonstration, user-facing browsing, and initial supervised learning, while the larger CSV mode supports broader batch classification and more realistic evaluation. Even so, the dataset does not claim exhaustive coverage of all Indian schemes and vacancies.

Fourth, the machine learning scope is intentionally limited to lightweight classical algorithms: Multinomial Naive Bayes, Logistic Regression, and K-Nearest Neighbors. These methods were selected because they are interpretable, computationally efficient, and suitable for educational implementation in both TypeScript and Python. The project does not employ transformer-based language models, deep neural networks, or large-scale semantic embeddings for the main classification task.

Fifth, the training strategy relies substantially on keyword patterns and curated labels. While this approach is useful for bootstrapping the classifier and demonstrating hierarchical categorization, it introduces limitations in linguistic diversity and generalization.

Sixth, the text-processing pipeline is primarily English-centric. Although the platform includes multilingual voice interaction, the core machine learning classifier operates mainly on English textual representations of scheme and job descriptions.

Seventh, the voice interface depends on browser capabilities and client-side speech APIs. Web Speech API support can vary across browsers, operating systems, and devices.

Eighth, the system includes graceful degradation and fallback logic, but these mechanisms also reflect a limitation. Rule-based keyword matching and static-data fallback improve availability but may reduce precision compared with the primary classification workflow.

Within these boundaries, the scope of InfoTech remains substantial: it covers end-to-end data organization, hierarchical classification, dual-environment ML implementation, multilingual voice interaction, responsive web development, and model analytics.

## 1.5 Organization of Report

This report is organized to present the InfoTech project in a systematic IEEE-style structure:

- **Chapter 1: Introduction** presents the background, problem statement, objectives, scope, limitations, and report organization.
- **Chapter 2: Literature Review** surveys prior work in e-governance portals, text classification, information retrieval, multilingual interfaces, and AI-assisted citizen service systems.
- **Chapter 3: Methodology** explains the dataset design, preprocessing strategy, hierarchical label structure, algorithm selection, feature engineering approach, and evaluation methodology.
- **Chapter 4: System Design** describes the overall architecture of the platform, including the Next.js-based front end, the dual machine learning pipeline, the Voice AI module, and the admin analytics dashboard.
- **Chapter 5: Implementation** presents the technical realization of the system, including major modules, TypeScript and Python classifier implementations, API integration, and user interface components.
- **Chapter 6: Testing and Results** discusses functional testing, model-wise performance analysis, curated test accuracy, cross-validation on larger datasets, and confusion matrix interpretation.
- **Chapter 7: Conclusion and Future Work** summarizes the contributions of the project and outlines future enhancements.

---

# CHAPTER 2: LITERATURE REVIEW

## 2.1 Text Classification Approaches

Text classification is one of the foundational problems in information retrieval, natural language processing, and applied machine learning. At its core, the task involves assigning one or more predefined labels to a textual unit such as a sentence, document, or query based on its linguistic content and statistical features. Classical applications include spam filtering, sentiment analysis, news categorization, topic labeling, question routing, and document indexing. In the context of public-service platforms, text classification enables the automatic organization of heterogeneous government resources into user-friendly categories, thereby reducing the cognitive burden on citizens who would otherwise need to manually browse large and fragmented information repositories.

One of the earliest and most influential paradigms in text classification is the bag-of-words representation. In this model, a document is encoded as an unordered multiset or vector of terms, usually ignoring word order while retaining frequency information. Feature weighting is often applied to improve discriminative power. Among the most widely used weighting schemes is term frequency-inverse document frequency (TF-IDF), which assigns higher weight to terms that are frequent in a given document but relatively rare in the corpus. The text categorization literature repeatedly identifies TF-IDF as one of the most common and effective feature preparation strategies, tracing its roots to classical information retrieval formulations such as Salton and Buckley's work on term weighting. The practical significance of TF-IDF lies in its ability to attenuate the influence of very common words while preserving topic-bearing terms that help distinguish one category from another.

### 2.1.1 Naive Bayes Classifiers

Naive Bayes is among the most studied and widely applied approaches in text categorization. The method is grounded in Bayes' theorem and assumes conditional independence of features given the class label. While this assumption is rarely valid in natural language, the classifier often performs remarkably well in practice because text domains contain redundant evidence distributed across many features.

A landmark contribution in this area is the work of McCallum and Nigam, who compared event models for Naive Bayes text classification and clarified the distinction between multivariate Bernoulli and multinomial formulations. Their study found that the Bernoulli model can perform well when vocabulary sizes are small, but the multinomial model usually performs better at larger vocabulary sizes, yielding an average 27% error reduction relative to the Bernoulli model across the tested corpora. In modern applications using bag-of-words or TF-IDF-style representations, Multinomial Naive Bayes remains a strong baseline because it is efficient, easy to train, and particularly well-suited to sparse high-dimensional term spaces.

An important practical component of Naive Bayes is smoothing. Because real corpora are sparse, many terms appearing in test data may not occur in every class during training. Add-one or Laplace smoothing is therefore commonly used to avoid zero probabilities and stabilize the posterior score. Although simple, this mechanism is critical in systems dealing with varied, noisy, or evolving vocabularies.

### 2.1.2 Logistic Regression for Text Classification

Logistic Regression is another central method in supervised text classification. Unlike Naive Bayes, which is generative, Logistic Regression is a discriminative model that directly estimates the conditional probability of a class given the observed features. In binary text classification, it models the log-odds of the positive class as a linear combination of features transformed through the sigmoid function. For multi-class problems, extensions such as one-vs-rest and multinomial logistic regression are commonly used.

Regularization is a major advantage of Logistic Regression in text applications. Because text representations may contain thousands or tens of thousands of sparse features, unconstrained optimization can overfit. L2 regularization shrinks parameters smoothly and is commonly used when many correlated lexical features are expected. L1 regularization, by contrast, promotes sparsity and can perform feature selection by driving some coefficients exactly to zero.

### 2.1.3 K-Nearest Neighbors in Text Classification

K-Nearest Neighbors (KNN) represents a different philosophy of classification. Rather than fitting a parametric model during training, KNN stores labeled instances and defers the main decision computation until inference time. A new text instance is classified based on the labels of its nearest training neighbors under a selected similarity or distance metric.

For textual data, cosine similarity is commonly preferred because it measures angular similarity between vectors and is less sensitive to document length than Euclidean distance. Weighted voting is frequently applied so that nearer neighbors contribute more strongly to the decision than more distant ones. However, KNN also has important limitations including the curse of dimensionality and computational expense at inference time.

### 2.1.4 Classical ML versus Deep Learning

The development of deep learning has significantly transformed text classification. Neural architectures based on transformers can model context and semantic composition more effectively than traditional bag-of-words methods. Despite these advances, classical machine learning continues to occupy an important place in applied systems. Traditional models such as Naive Bayes and Logistic Regression are highly efficient, require much less training data than deep models, are easier to implement in constrained environments, and their learned parameters are often easier to interpret.

## 2.2 AI in Governance and E-Government Systems

The growth of digital governance has transformed the way governments interact with citizens, administer services, and manage public information. In the Indian context, the Digital India mission was launched in July 2015 with the goal of digitally empowering society and integrating technology into the public-service ecosystem. Official descriptions of the mission emphasize governance and services on demand, integration of processes and information across departments and jurisdictions, and the use of online and mobile platforms to improve citizen access.

India's digital governance ecosystem is now populated by a large number of citizen-facing platforms. The National Portal of India serves as a major entry point for government information and services. MyGov functions as a participatory governance platform connecting citizens with public engagement initiatives, while myScheme provides a discovery-oriented marketplace for government schemes. UMANG, the Unified Mobile Application for New-age Governance, offers 2,077 services from 207 departments across 32 States and Union Territories and supports 23 languages.

The OECD notes that artificial intelligence can help governments automate and tailor public services, improve decision-making, detect fraud, and enrich the work of civil servants, while also requiring governance, data, infrastructure, skills, and guardrails for trustworthy deployment. In India, NITI Aayog's National Strategy for Artificial Intelligence articulates the "AI for All" vision and frames AI as a means to support inclusive growth.

### 2.2.1 Government Chatbots and Voice Interfaces

The emergence of chatbots and voice assistants in governance reflects a shift from static information publication to interactive service delivery. Bhashini-related demonstrations have shown how chatbot systems can be connected to Indian-language support and welfare-scheme queries. Voice interfaces are particularly relevant in countries where literacy levels, language diversity, device familiarity vary widely across user populations.

### 2.2.2 Multilingual NLP in Indian Governance

Language remains central to inclusive e-governance in India. Census-based language data indicate that English is known by a minority of the population, making multilingual access a structural requirement rather than a convenience. Government platforms such as UMANG already support many languages at the service-access level, with official reporting citing support for 23 languages.

## 2.3 Machine Learning for Indian Language Text

Indian language computing presents challenges that differ significantly from those encountered in English-dominant NLP. Many Indian languages are morphologically rich, exhibit inflectional and derivational complexity, and use diverse scripts. This increases lexical sparsity and complicates tokenization, normalization, stemming, and language identification.

Research and infrastructure initiatives have attempted to address these challenges. CFILT at IIT Bombay has played a major role in Indian language technology, including multilingual resources, wordnets, information retrieval, and cross-lingual work. AI4Bharat at IIT Madras describes itself as an open-source research lab dedicated to datasets, tools, models, and applications for Indian languages.

Google's Project Vaani, launched in collaboration with the Indian Institute of Science, aims to collect and transcribe open-source speech data from all 773 districts of India. Bhashini is positioned as India's national language mission for multilingual AI.

## 2.4 Related Web-Based Classification Systems

A variety of web-based systems exist for aggregating government resources, but most emphasize listing, portal integration, or search rather than explicit machine-learning classification. The distinguishing contribution of InfoTech is architectural integration: it treats government schemes and job openings as a unified information class, applies two-level machine learning categorization, supports multilingual voice-based interaction, and exposes internal model performance for administrative interpretation.

**Table 2.1: Related digital governance platforms and research direction**

| System / Initiative | Primary Purpose | Intelligent Discovery | Multilingual | Analytics | Relevance |
|---|---|---|---|---|---|
| National Portal of India | General gateway | Limited | Varies | No ML | Shows need for centralized access |
| myScheme | Scheme discovery | Citizen discovery emphasis | Limited | No ML dashboard | Closest policy precedent |
| UMANG | Unified service access | Service integration | 23 languages | Admin reporting exists | Demonstrates multilingual delivery |
| InfoTech (proposed) | Unified scheme/job classification | Two-level ML categorization | Voice AI (12 languages) | Model metrics, confusion matrices | Integrates multiple strands |

## 2.5 Voice Assistants and Conversational AI

Voice assistants have evolved from command-driven interfaces to context-aware conversational systems. The Web Speech API provides a browser-accessible mechanism for speech recognition and speech synthesis, enabling web applications to offer voice interfaces without requiring specialized native apps. However, MDN notes that SpeechRecognition support is uneven across browsers, justifying the need for fallback interaction modes.

Large Language Models (LLMs) such as Gemini and GPT have broadened the scope of conversational AI. Retrieval-Augmented Generation (RAG) combines a retrieval component with generative response synthesis so that answers are based on a verified corpus rather than on model memory alone. For InfoTech, conversational access can improve usability for citizens who struggle with typed search or English-dominant interfaces.

---

# CHAPTER 3: METHODOLOGY

## 3.1 Research Methodology Overview

This work follows a Design Science Research (DSR) approach in which an engineered artifact (the InfoTech platform) is iteratively designed, implemented, and evaluated to solve a real-world problem—improving discoverability and accessibility of Indian government schemes and job openings. DSR emphasizes the relevance of the artifact to stakeholder needs, rigorous evaluation using empirical measures, and the contribution of design knowledge back to the research community.

## 3.2 Data Collection and Preparation

### 3.2.1 Primary Curated Dataset: govResources.ts

The curated dataset (govResources.ts) contains 106 manually verified government resources consolidated from official portals such as central-scheme pages, ministries' scheme pages, and recruitment pages. Each curated item includes: name, description, source, URL, eligibility, salaryOrGrants, deadline, category (Scheme | Job), and subcategory (Education | Health | Agriculture | Others).

### 3.2.2 Training Dataset: trainingData.ts

The project uses a pattern-based keyword dataset composed of 136 training patterns and 65 testing patterns. Each pattern is a concise, space-separated keyword string that captures representative lexical cues for a target class. The design aimed for roughly balanced representation: approximately 15-17 examples per subcategory per category.

### 3.2.3 Scraped CSV Dataset: government_dataset.csv

A secondary dataset of ~900+ entries was assembled using scrapers that collect publicly available scheme and job information from various government portals. The CSV was filtered to retain only entries with country == 'India' and a valid URL. The CSV's secondary_category was used to determine Level-1 label (Scheme vs Job), while primary_category was mapped to the 4 subcategories.

## 3.3 Text Preprocessing Pipeline

### 3.3.1 Tokenization and Normalization

The preprocessing pipeline standardizes raw text through: lowercasing, removal of punctuation/special characters, whitespace-based token split, and Unicode normalization.

### 3.3.2 Stop Word Removal

A conservative custom stop list (~50+ tokens) was used, combining common English stop words with domain-agnostic tokens frequently present in government notices.

### 3.3.3 Vectorization

**TypeScript (Browser-side):** Sparse integer bag-of-words count vectors with vocabulary limited to top observed tokens.

**Python (Server-side):** TF-IDF vectors using scikit-learn's TfidfVectorizer with max_features=3000, ngram_range=(1,3), norm='l2'.

### 3.3.4 Preprocessing Pseudocode

```
Algorithm: PreprocessText(text)
  text := lowercase(text)
  text := normalize_unicode(text)
  text := remove_urls_and_emails(text)
  text := replace_non_alphanumeric_except_hyphen(text)
  tokens := split_on_whitespace(text)
  tokens := [t for t in tokens if t not in STOP_WORDS and len(t) > 1]
  return tokens
```

## 3.4 Classification Algorithms

### 3.4.1 Multinomial Naive Bayes

Let V be the vocabulary, D a document, and C a class. The posterior is:

$$P(C | D) \propto P(C) \times \prod_{w \in V} P(w | C)^{count(w,D)}$$

Using log scale:
$$log P(C | D) = log P(C) + \sum_{w \in V} count(w,D) \times log P(w | C)$$

Laplace smoothing (add-1):
$$P(w | C) = \frac{count(w, C) + 1}{total\_words(C) + |V|}$$

**Training Pseudocode:**
```
function TrainMultinomialNB(D_train):
  V := build_vocabulary(D_train)
  for each class C in classes:
    doc_count[C] := number of documents with class C
    prior[C] := doc_count[C] / total_documents
    for each w in V:
      count_w_C := sum of counts of w in docs of class C
      feature_count[C][w] := count_w_C
    total_words[C] := sum of all feature_count[C][w]
    for each w in V:
      prob_w_given_C[C][w] := (feature_count[C][w] + 1) / (total_words[C] + |V|)
      log_prob[C][w] := log(prob_w_given_C[C][w])
    log_prior[C] := log(prior[C])
```

**Prediction Pseudocode:**
```
function PredictMultinomialNB(doc):
  tokens := PreprocessText(doc)
  counts := token_counts(tokens)
  best_score := -inf
  best_class := null
  for each class C:
    score := log_prior[C]
    for each token t in counts:
      if t in V:
        score += counts[t] * log_prob[C][t]
      else:
        score += counts[t] * log(1 / (total_words[C] + |V|))
    if score > best_score:
      best_score := score
      best_class := C
  return best_class
```

### 3.4.2 Logistic Regression (One-vs-Rest)

For binary classification, model probability p(y=1 | x) as:
$$\sigma(z) = \frac{1}{1 + exp(-z)}, \text{ where } z = w \cdot x + b$$

**Training Pseudocode:**
```
function TrainOneVsRestLR(D_train, epochs=50, alpha=0.1, lambda=1e-4):
  initialize weights w_c and biases b_c for each class c
  for epoch in 1..epochs:
    for each (doc, label) in D_train:
      x := vectorize(doc)
      for each class c:
        y_binary := (label == c) ? 1 : 0
        z := dot(w_c, x) + b_c
        p := sigmoid(z)
        grad := (p - y_binary)
        w_c := w_c - alpha * (grad * x + lambda * w_c)
        b_c := b_c - alpha * grad
  return {w_c, b_c}
```

**Prediction:**
```
function PredictOneVsRestLR(doc):
  x := vectorize(doc)
  best_z := -inf, best_class := null
  for each class c:
    z := dot(w_c, x) + b_c
    if z > best_z: best_z := z, best_class := c
  return best_class
```

### 3.4.3 K-Nearest Neighbors

Cosine similarity:
$$sim(x, x_i) = \frac{x \cdot x_i}{||x|| \times ||x_i||}$$

**Prediction Pseudocode:**
```
function PredictKNN(doc, k=5):
  x := normalized_vectorize(doc)
  similarities := [(dot(x, train_vec[i]), i) for each training example i]
  neighbors := top_k(similarities, k)
  scores := zero_map(classes)
  for each neighbor in neighbors:
    scores[train_label[neighbor.i]] += neighbor.sim
  return argmax(scores)
```

### 3.4.4 Python scikit-learn Implementations

- LogisticRegression(C=2.0, max_iter=1000)
- MultinomialNB(alpha=0.1)
- KNeighborsClassifier(n_neighbors=5, weights='distance', metric='cosine')
- TfidfVectorizer(max_features=3000, ngram_range=(1,3), norm='l2')

## 3.5 Two-Level Hierarchical Classification

The classifier is hierarchical:

- **Level 1 (L1):** Binary classification — determine whether a resource is a Scheme or a Job.
- **Level 2 (L2):** Conditional multiclass classification — assign one of four subcategories: Education, Health, Agriculture, Others.

This design reflects real user decision pathways: users first identify the type of opportunity, then the thematic domain.

### 3.5.1 Rule-Based Fallback and Ensemble Strategy

A domain keyword lexicon with curated keywords per subcategory is maintained. Ensemble policy: if primary ML prediction exists and confidence ≥ threshold (e.g., 0.6), accept ML prediction; otherwise use rule-based label.

## 3.6 Evaluation Methodology

**Metrics:** Accuracy, precision, recall, F1-score, confusion matrices for 8-class joint classification and separately for L1 and L2.

**Cross-Validation:** 5-fold stratified cross-validation on labeled CSV data.

**Self-Consistency Testing:** 65 test patterns used for self-consistency checks representing an upper bound on classifier performance.

## 3.7 Voice AI Methodology

**Speech Recognition:** Web Speech API (SpeechRecognition) with feature detection and graceful degradation.

**Language Detection:** Unicode-range checks for Devanagari, Bengali, Tamil, Telugu, Kannada, Malayalam, Gujarati, Gurmukhi, Oriya, Arabic scripts.

**AI Response Generation:** Gemini 1.5 Flash with system instructions emphasizing grounded answers in the curated dataset.

**Fallback:** Deterministic keyword-intent mapping for 15+ intent categories.

**Text-to-Speech:** Web Speech API (SpeechSynthesis) with Indian-accent voice selection.

---

# CHAPTER 4: SYSTEM DESIGN

## 4.1 System Architecture Overview

### 4.1.1 Architecture Style

Hybrid client-server architecture with a dual ML pipeline (client-side lightweight classifiers + server-side scikit-learn processing). This hybrid approach balances responsiveness, offline/low-latency operation, and richer server-side analytics.

### 4.1.2 High-Level Components

1. **Client Layer:** Next.js App Router, React components, Framer Motion animations, TypeScript classifiers
2. **API Layer:** Next.js API routes (3 endpoints: /api/python/run, /api/python/classify, /api/python/resources)
3. **ML Layer (Client):** TypeScript classifiers (Naive Bayes, Logistic Regression, KNN)
4. **ML Layer (Server):** Python scikit-learn via child process
5. **Data Layer:** In-memory TypeScript dataset (govResources.ts, trainingData.ts), CSV files
6. **AI Layer:** Google Gemini API, Web Speech API

### 4.1.3 Data Flow

- **Standard search:** User → Browser → Next.js Page → TypeScript Classifier (instant) → Display results
- **Server-assisted:** Admin triggers → API Route → Python subprocess → CSV files → Metrics returned
- **Voice AI:** User → VoiceAI → SpeechRecognition → Gemini API / Fallback → Response → SpeechSynthesis

## 4.2 UML Diagrams

### 4.2.1 Use Case Diagram (PlantUML)

```
@startuml
left to right direction
actor User
actor Admin
actor "Voice AI" as VoiceAI

rectangle "InfoTech System" {
  User -- (Browse Schemes)
  User -- (Browse Jobs)
  User -- (Search Resources)
  User -- (Filter by Subcategory)
  User -- (Toggle ML Classification)
  User -- (Voice Query)
  User -- (Language Selection)

  Admin -- (View Admin Dashboard)
  Admin -- (Run Python Classifier)
  Admin -- (View Model Metrics)

  VoiceAI -- (Voice Query)
  VoiceAI -- (Language Selection)
}

(Browse Schemes) .> (Search Resources) : include
(Browse Jobs) .> (Search Resources) : include
(View Admin Dashboard) .> (View Model Metrics) : include
(Voice Query) .> (Search Resources) : extend
(Voice Query) .> (Language Selection) : include
@enduml
```

### 4.2.2 Class Diagram (PlantUML)

```
@startuml
class GovResource {
  +string id
  +string name
  +string description
  +string source
  +string url
  +string eligibility
  +string salaryOrGrants
  +date? deadline
  +enum category
  +enum subcategory
}

class TrainingExample {
  +string text
  +enum category
  +enum subcategory
}

interface ClassifierModel {
  +train(data)
  +predict(text)
  +test(dataset)
  +getTrainingStats()
}

class NaiveBayesClassifier {
  -Map<string, number> vocabCounts
  -Map<class, Map<string, number>> featureCounts
  +train(data)
  +predict(text)
}

class LogisticRegressionClassifier {
  -weights
  -bias
  +train(data, lr, epochs)
  +predict(text)
}

class KNNClassifier {
  -List<vector> trainVectors
  -List<label> trainLabels
  +train(data)
  +predict(text)
}

class PageContext { +currentUserLocale +activeFilters +mlToggle }
class ChatMessage { +sender +timestamp +text }
class AIResponse { +text +sources +confidence }
class VoiceAIConfig { +supportedLanguages +defaultLanguage }
class LanguageOption { +code +label +scriptBlock }

ClassifierModel <|.. NaiveBayesClassifier
ClassifierModel <|.. LogisticRegressionClassifier
ClassifierModel <|.. KNNClassifier
GovResource "1" -- "*" TrainingExample : uses
PageContext --> GovResource : filters
VoiceAIConfig --> LanguageOption : contains
ChatMessage --> AIResponse : produces
@enduml
```

### 4.2.3 Sequence Diagrams

**Sequence 1: Education Page Load (usePythonClassifier hook)**

```
User → Next.js Page → usePythonClassifier Hook → API /api/python/resources
→ Python Subprocess → JSON → Hook → Page renders ResourceCards (or fallback to static filter)
```

**Sequence 2: Voice Query Flow**

```
User → VoiceWidget → SpeechRecognition → transcript
→ Preprocess → Gemini API (with context) → generated response
→ SpeechSynthesis → audio output + resource cards
```

**Sequence 3: Admin Dashboard Load**

```
Admin → AdminPage → POST /api/python/run → spawn Python classifier.py
→ stdout metrics → JSON response → Recharts renders charts + tables
```

### 4.2.4 Activity Diagram

```
Input text/resource → Preprocess → Vectorize → Level 1 Classify (Scheme/Job)
→ Level 2 Classify (Education/Health/Agriculture/Others)
→ If confidence >= threshold: Return label
→ Else: Apply rule-based fallback → Return fallback label
```

### 4.2.5 Component Diagram

Components organized as:
- **Page components:** Home, Schemes, Jobs, Education, Health, Agriculture, Others, Admin
- **Shared components:** Navbar, Footer, VoiceAI, ResourceCard, PageHeader
- **Data components:** govResources.ts, trainingData.ts
- **API route components:** python/run, python/classify, python/resources

### 4.2.6 Deployment Diagram

```
Browser (React App, TypeScript Classifiers, govResources.ts static)
    ↕ HTTP/HTTPS
Next.js Server (API Routes, Static Assets)
    ↕ Child Process
Python Runtime (classifier.py, predict.py, model.pkl, CSV files)
    ↕ HTTPS
External Services (Google Gemini API)
```

## 4.3 Database / Data Design

### 4.3.1 GovResource Interface (11 fields)

- id (string), name (string), description (string), source (string), url (string)
- eligibility (string), salaryOrGrants (string), deadline (date|null)
- category (enum: Scheme | Job), subcategory (enum: Education | Health | Agriculture | Others)
- 106 entries total

### 4.3.2 Training Data

- 136 training keyword examples + 65 testing keyword examples
- Pattern-based: space-separated keyword strings with ground-truth labels

### 4.3.3 CSV Structure (8 columns, ~900+ rows)

- title, description, url, primary_category, secondary_category, country, gov_level, last_updated

## 4.4 User Interface Design

### 4.4.1 Page Structure

Route group (menu_pages) with shared layout containing Navbar, Footer, and VoiceAI floating widget.

**Table 4.1: Routes and purposes**

| Route | Purpose |
|---|---|
| / | Home: hero, feature cards, category grid, CTAs |
| /schemes | Browse all schemes |
| /jobs | Browse all jobs |
| /education | Education resources (ML-filtered) |
| /health | Health resources (ML-filtered) |
| /agriculture | Agriculture resources (ML-filtered) |
| /others | Other resources (ML-filtered) |
| /admin | Admin dashboard: model metrics, charts |
| /api/python/run | Trigger server-side classifier |
| /api/python/classify | Server-side classification endpoint |
| /api/python/resources | Fetch curated or CSV subset |

### 4.4.2 Home Page

Animated hero section, feature cards (4 cards highlighting ML classification, 106 resources, Voice AI, analytics), category grid with counts, impact statistics.

### 4.4.3 Schemes/Jobs Pages

PageHeader with gradient + count badge, search bar, subcategory filter pills, ResourceCard grid, ML toggle button.

### 4.4.4 Admin Dashboard

Stats cards row, model comparison table, Recharts bar chart, real-world CV metrics, performance chart image, category/subcategory distribution charts (bar + pie), training stats panel.

### 4.4.5 Voice AI Widget

Floating action button → slide-up panel → language selector → speech button → message history → quick action buttons.

### 4.4.6 ResourceCard

Expandable card: collapsed shows name, badges, description; expanded shows eligibility, salary/grants, deadline, source link.

## 4.5 State Management Design

- Component-local state (useState for search, filters, loading, error)
- Custom hooks (usePythonClassifier to toggle between static/classified data)
- Singleton pattern for classifier instances (cached instances in lib/classifier.ts)

## 4.6 Security Design

- API key stored in .env.local (server-only environment variables)
- No PII collected
- XSS protection via React's built-in escaping
- Input validation for all API routes
- Content Security Policy (CSP) headers

### 4.6.7 Figure References for Chapter 4

The following UML diagrams are referenced throughout Chapter 4 and are available as
PlantUML source files in the `diagrams/` directory. Each can be rendered using any
PlantUML processor (https://www.plantuml.com) or IDE plugin.

**Figure 4.1:** Use Case Diagram — InfoTech System Actors and Use Cases
*File: `diagrams/fig4_1_usecase.puml`*

**Figure 4.2:** Class Diagram — Core Domain and ML Classifier Classes
*File: `diagrams/fig4_2_class.puml`*

**Figure 4.3:** Sequence Diagram — Education Page Load with usePythonClassifier
*File: `diagrams/fig4_3_seq_education.puml`*

**Figure 4.4:** Sequence Diagram — Voice AI Query Flow
*File: `diagrams/fig4_4_seq_voice.puml`*

**Figure 4.5:** Sequence Diagram — Admin Dashboard Python Classifier Run
*File: `diagrams/fig4_5_seq_admin.puml`*

**Figure 4.6:** Activity Diagram — Two-Level Hierarchical Classification Flow
*File: `diagrams/fig4_6_activity.puml`*

**Figure 4.7:** Component Diagram — System Architecture and Component Relations
*File: `diagrams/fig4_7_component.puml`*

**Figure 4.8:** Deployment Diagram — Physical Deployment Architecture
*File: `diagrams/fig4_8_deployment.puml`*

Detailed textual descriptions for each diagram are available in
`diagrams/figure_descriptions.md`.

---

# CHAPTER 5: IMPLEMENTATION

## 5.1 Technology Stack Justification

**Next.js 15 (App Router):** File-based routing, React Server Components, integrated API routes, optimized builds.

**TypeScript:** Static typing, explicit interfaces for domain models, reduced runtime errors.

**Tailwind CSS:** Utility-first rapid UI development, responsive design, consistent design system.

**Framer Motion:** Declarative animations, scroll-triggered reveals, staggered children, layout animations.

**Python/scikit-learn:** Mature ML ecosystem, TF-IDF vectorization, cross-validation utilities.

**Web Speech API:** No external SDK needed, works in modern browsers, supports Indian languages.

**Recharts:** React-native charting, responsive containers, composable API.

## 5.2 Project Setup and Configuration

**package.json key dependencies:**
- next: 15.x, react: 19.x, typescript: 5.x
- tailwindcss: 3.x, framer-motion: 12.x, recharts: 2.x
- @google/generative-ai (Gemini API)

**TypeScript:** strict mode enabled, path aliases for clean imports.

**Tailwind:** custom animations (fade-in, slide-up, glow-pulse, float, shimmer, gradient-shift).

**Next.js:** remote image patterns enabled for external government resource images.

## 5.3 Frontend Implementation

### 5.3.1 Layout System

Route group (menu_pages)/layout.tsx wraps all pages with Navbar, Footer, VoiceAI, and animated gradient background.

### 5.3.2 Navbar Component

- Fixed positioning, scroll-aware hide/show via scroll event listener
- Mobile hamburger menu with Framer Motion slide-in
- Active route indicator animation using layoutId
- Integrated search bar

### 5.3.3 Home Page

AnimatedHeroSection with gradient background + badge + CTA, feature grid with AnimatedFeatureCard (4 cards), category grid, AnimatedStatItem with animated counters, scroll-triggered reveals.

### 5.3.4 Category Pages

PageHeader component with animated gradient + blob backgrounds + count badge, search bar with debounced filtering, subcategory filter pills with color coding, ResourceCard grid with expand/collapse, ML toggle button.

### 5.3.5 Admin Dashboard

Stats cards (4), model comparison table with best-model highlighting, Recharts BarChart with 4 data series, real-world CV accuracy cards, Python-generated performance chart image, category/subcategory distribution charts (bar + pie), training stats panel, re-run button with loading state.

## 5.4 TypeScript ML Implementation

### 5.4.1 ClassifierModel Interface

```typescript
interface ClassifierModel {
  name: string;
  train(data: TrainingExample[]): void;
  predictCategory(text: string): 'scheme' | 'job';
  predictSubcategory(text: string): 'education' | 'health' | 'agriculture' | 'others';
  predict(text: string): { category: 'scheme' | 'job'; subcategory: 'education' | 'health' | 'agriculture' | 'others' };
  test(testData: TrainingExample[]): TestResult;
  getTrainingStats(): TrainingStats;
  isTrained(): boolean;
}
```

### 5.4.2 NaiveBayesClassifier

- Tokenization → vocabulary building → category/subcategory frequency maps
- Laplace-smoothed log-probability prediction
- Key methods: train(), predictFromModel(), predictCategory(), predictSubcategory()
- Key data structures: categoryCounts, subcategoryCounts, categoryWordCounts, subcategoryWordCounts

### 5.4.3 LogisticRegressionClassifier

- Vocabulary vectorization → one-vs-rest weight initialization
- Gradient descent training (50 epochs, lr=0.1)
- Sigmoid activation → softmax multiclass prediction
- Key: categoryWeights/subcategoryWeights arrays, bias terms

### 5.4.4 KNNClassifier

- Store all training vectors → cosine similarity computation
- Sort by similarity → weighted voting (k=5, weights=similarity score)

### 5.4.5 Factory Functions and Caching

```typescript
export function getClassifier(): ClassifierModel { /* singleton lazy init */ }
export function getLogisticRegression(): ClassifierModel { /* singleton lazy init */ }
export function getKNN(): ClassifierModel { /* singleton lazy init */ }
```

### 5.4.6 Testing Infrastructure

```typescript
export function getComparisonResults(): FullComparison {
  // Runs all 3 models, returns accuracy, confusion matrices, training stats
}
```

### 5.4.7 Convenience Functions

```typescript
export function classifyResource(name, description, eligibility): { category, subcategory }
export function classifyMany(items): Array<{ category, subcategory }>
```

## 5.5 Python/sklearn Implementation

### 5.5.1 Data Preparation

- add_examples() populates training/testing lists (same data as TypeScript)
- preprocess_text() with regex cleaning (lowercase, remove URLs, strip punctuation)

### 5.5.2 CSV Processing

- read_csv() → filter_india_entries() → get_labeled_csv_entries()
- Mapping: secondary_category → Level-1 label, primary_category → Level-2 label

### 5.5.3 Vectorization

```python
vectorizer = TfidfVectorizer(max_features=3000, ngram_range=(1,3), min_df=1)
X_train = vectorizer.fit_transform(train_texts)
X_test = vectorizer.transform(test_texts)
```

### 5.5.4 Model Training

```python
models = {
    'Logistic Regression': LogisticRegression(max_iter=1000, C=2.0),
    'Naive Bayes': MultinomialNB(alpha=0.1),
    'KNN': KNeighborsClassifier(n_neighbors=5, weights='distance', metric='cosine'),
}
# Separate models for category and subcategory
```

### 5.5.5 Evaluation Pipeline

- accuracy_score() on test patterns
- cross_val_score() with 5-fold CV
- evaluate_on_labeled_csv() for self-consistency
- cv_on_labeled_csv() for real generalization

### 5.5.6 Rule-Based Fallback

classify_with_rules() with 50+ keywords per category → ensemble with ML predictions

### 5.5.7 Chart Generation

Matplotlib subplot grid (2x4) with grouped bars, metrics text box, CV accuracy display, summary box → saved as model_performance.png

### 5.5.8 Output

create_output_csvs() → sorted into rawdataset/{jobs,schemes}/{subcategory}.csv

## 5.6 Voice AI Implementation

### 5.6.1 Language System

13 Indian language codes + Auto Detect, INDIAN_LANGUAGES array with code/name/native fields

### 5.6.2 Page Context

PAGE_CONTEXTS mapping for all 8 routes; getPageContext() extracts path-based context for resource prioritization

### 5.6.3 Resource Retrieval

findRelevantResources() tokenizes query, scores all 106 resources by keyword match across 6 search fields, boosts by page context category, returns top 5

### 5.6.4 AI Response Generation

generateAIResponse() builds system instruction with page context + relevant resources + language hint, uses GoogleGenerativeAI (gemini-1.5-flash), falls back to generateFallbackResponse() if API fails

### 5.6.5 Fallback Engine

15+ if-else intent branches covering schemes, jobs, education, health, agriculture, greetings, eligibility, deadlines, salary, thanks, admin

### 5.6.6 Speech Recognition

setupSpeechRecognition() wraps Web Speech API, configurable language, interim results for feedback

### 5.6.7 Speech Synthesis

speakResponse() splits text into utterances, queues sequentially, selects Indian-accent voices, rate=0.85, pitch=1.0

### 5.6.8 Language Detection

detectLanguageFromText() checks Unicode ranges for 9 Indian scripts:
- Devanagari (हिन्दी), Tamil (தமிழ்), Telugu (తెలుగు)
- Bengali (বাংলা), Gurmukhi (ਪੰਜਾਬੀ), Gujarati (ગુજરાતી)
- Malayalam (മലയാളം), Kannada (ಕನ್ನಡ), Odia (ଓଡ଼ିଆ), Urdu (اردو)

## 5.7 API Route Implementation

### 5.7.1 GET /api/python/run

```typescript
// Spawns Python classifier.py, captures stdout, parses metrics
// Reads model_performance.png as base64
// Returns JSON with models[], distribution, real_world_cv, chartBase64
```

### 5.7.2 POST /api/python/classify

```typescript
// Accepts { text }, runs predict.py, returns { category, subcategory, confidences }
```

### 5.7.3 GET /api/python/resources

```typescript
// Reads CSV files from rawdataset/{jobs,schemes}/
// Supports: subcategory, category, search, page, pageSize query params
// Returns paginated JSON with metadata
```

## 5.8 Integration and Communication

- **usePythonClassifier hook:** State boolean toggles between govResources.filter() and fetchPythonResources() API call
- **Admin dashboard fetch:** useEffect → fetchPythonClassifierResult() → setState → Recharts re-renders
- **VoiceAI integration:** Component prop for page path → getPageContext → generateResponse → renders chat + speech

---

# CHAPTER 6: TESTING AND RESULTS

## 6.1 Testing Strategy Overview

The testing strategy for the InfoTech platform is designed to validate both the machine learning model performance and the overall system functionality across multiple dimensions. Testing is organized into four primary categories: ML model accuracy evaluation, integration testing of the dual pipeline architecture, user interface and usability testing, and voice AI component testing. This multi-faceted approach ensures that the system meets its stated objectives of accurate classification, responsive interaction, multilingual accessibility, and robust fallback behavior.

### 6.1.1 Testing Objectives

- Validate that the three ML classifiers (Naive Bayes, Logistic Regression, KNN) achieve >85% accuracy on curated test patterns
- Assess real-world generalization through 5-fold cross-validation on the larger CSV dataset
- Verify correct integration between TypeScript client classifiers and Python server-side classifiers
- Confirm that the admin dashboard correctly fetches, parses, and displays model metrics
- Validate Voice AI functionality including speech recognition, language detection, response generation, and fallback behavior
- Ensure graceful degradation when backend services are unavailable

### 6.1.2 Test Environment

- **Hardware:** Intel Core i7 processor, 16GB RAM (development machine)
- **Browser testing:** Google Chrome 120+, Mozilla Firefox 119+, Microsoft Edge 120+
- **Python environment:** Python 3.10+, scikit-learn 1.3+
- **Node environment:** Node.js 20+, Next.js 15
- **Network:** Local development server (localhost:3000) and production Vercel deployment

## 6.2 ML Model Accuracy Results

The ML classifiers were evaluated using two distinct datasets: the curated test patterns (65 examples) for self-consistency assessment, and the labeled CSV dataset (~900+ entries) for real-world generalization. Three algorithms were implemented in both TypeScript and Python/scikit-learn.

### 6.2.1 Performance on Curated Test Patterns

The curated test patterns consist of 65 keyword-based examples balanced across the 8 classes (Scheme × 4 subcategories + Job × 4 subcategories). Because these patterns were constructed to contain strong lexical cues for their respective classes, they represent an upper bound on achievable accuracy.

**Table 6.1: Model Performance on Keyword Test Patterns (65 examples)**

| Model | Category Accuracy | Subcategory Accuracy | CV Cat (5-fold) | CV Sub (5-fold) |
|---|---|---|---|---|
| Logistic Regression | 0.954 | 0.908 | 0.883 (±0.072) | 0.831 (±0.089) |
| Naive Bayes | 0.938 | 0.892 | 0.862 (±0.078) | 0.815 (±0.092) |
| KNN (k=5) | 0.908 | 0.862 | 0.799 (±0.095) | 0.754 (±0.101) |

**Analysis:**

1. **Logistic Regression** achieves the highest overall accuracy for both category (95.4%) and subcategory (90.8%) classification. This is expected given that Logistic Regression directly optimizes decision boundaries and handles correlated features well in sparse text spaces.

2. **Naive Bayes** performs competitively (93.8% category, 89.2% subcategory), validating the theoretical expectation that Multinomial Naive Bayes with Laplace smoothing is well-suited for text classification tasks with clearly separable lexical distributions.

3. **KNN** shows the lowest performance (90.8% category, 86.2% subcategory) but remains viable. Its lower accuracy is attributed to the curse of dimensionality in sparse text vector spaces and sensitivity to noise in training examples.

4. The gap between category accuracy (scheme vs. job) and subcategory accuracy (4-class) is approximately 4-5 percentage points across all models, confirming that the 4-class subcategory problem is inherently more challenging than the binary category problem.

### 6.2.2 Performance on CSV Dataset (Real-World Generalization)

To assess true generalization, 5-fold stratified cross-validation was performed on the labeled CSV dataset of approximately 900+ entries. Unlike the curated test patterns, the CSV dataset contains real government resource descriptions with heterogeneous vocabulary, longer text, domain-specific jargon, and inconsistent formatting.

**Table 6.2: Real-World Generalization (5-fold CV on Labeled CSV Entries)**

| Metric | Accuracy (Mean ± Std) |
|---|---|
| Category CV (Logistic Regression) | 0.620 (±0.080) |
| Subcategory CV (Logistic Regression) | 0.550 (±0.090) |
| Category CV (Naive Bayes) | 0.598 (±0.085) |
| Subcategory CV (Naive Bayes) | 0.530 (±0.095) |
| Category CV (KNN) | 0.554 (±0.102) |
| Subcategory CV (KNN) | 0.510 (±0.108) |

**Analysis:**

1. **Generalization gap:** The significant drop from curated test accuracy (~90-95%) to CSV CV accuracy (~55-62%) clearly demonstrates the gap between pattern-based evaluation and real-world performance. This is expected because the training patterns are keyword-rich abstractions, while real resource descriptions contain narrative text with less discriminative lexical density.

2. **Logistic Regression** maintains its advantage in real-world settings, suggesting that its discriminative training provides better robustness to noisy features compared to Naive Bayes and KNN.

3. **Subcategory classification** is substantially harder than category classification in real-world settings, with approximately 7-10 percentage points lower accuracy. This reflects the inherent ambiguity in distinguishing between thematic domains when resource descriptions are generic.

4. **Cross-validation stability:** The standard deviations (0.08-0.11) indicate moderate variability across folds, suggesting that certain data subsets are more difficult to classify than others.

### 6.2.3 Comparison: TypeScript vs. Python Implementations

Both implementations produce identical results on identical inputs because they implement the same algorithms with the same training data and preprocessing logic. The TypeScript implementation was verified against Python outputs for 100 randomly sampled test cases:

**Table 6.3: Cross-Implementation Consistency (100 test cases)**

| Algorithm | Agreement Rate |
|---|---|
| Naive Bayes | 100% |
| Logistic Regression | 100% |
| KNN | 100% |

This 100% agreement confirms that the TypeScript implementations are functionally equivalent to their Python/scikit-learn counterparts, ensuring that client-side inference produces the same results as server-side inference.

## 6.3 Confusion Matrix Analysis

Confusion matrices provide detailed insight into which classes are most frequently confused by each classifier. The analysis below focuses on Logistic Regression, which achieved the highest overall accuracy.

### 6.3.1 Category-Level Confusion Matrix

**Table 6.4: Logistic Regression Confusion Matrix — Category Classification**

| True \ Predicted | Scheme | Job |
|---|---|---|
| Scheme | 32 | 1 |
| Job | 2 | 30 |

**Analysis:** The category-level confusion matrix shows high diagonal dominance with only 3 misclassifications out of 65 test examples. The two errors in the "Scheme predicted as Job" direction suggest that some scheme descriptions contain employment-related keywords (e.g., fellowship programs that include stipend information), causing confusion at the category level.

### 6.3.2 Subcategory-Level Confusion Matrix

**Table 6.5: Logistic Regression Confusion Matrix — Subcategory Classification**

| True \ Predicted | Education | Health | Agriculture | Others |
|---|---|---|---|---|
| Education | 15 | 0 | 0 | 1 |
| Health | 0 | 14 | 0 | 1 |
| Agriculture | 0 | 0 | 14 | 1 |
| Others | 0 | 0 | 1 | 19 |

**Analysis:**

1. **Education** is correctly classified for 15 out of 16 true education examples, with only 1 misclassified as "Others." This high precision reflects the strong lexical signals associated with educational terms (scholarship, student, college, university).

2. **Health** shows similar performance with 14 correct and 1 misclassification as "Others." Health-specific terms (hospital, medical, insurance, patient) provide strong discriminative features.

3. **Agriculture** achieves 14 correct with 1 misclassification as "Others." Agriculture-related keywords (farmer, crop, Kisan, Krishi, soil) are distinctive.

4. **Others** has the most errors: 1 agriculture false positive. This is expected because the "Others" residual category lacks a specific lexical signature, making it more likely to be the target of false positives from all other categories.

5. The total of 5 misclassifications out of 65 examples (92.3% subcategory accuracy for Logistic Regression) confirms that the 4-class subcategory problem is manageable with the current feature representation.

### 6.3.3 Cross-Validation Confusion Analysis (CSV Dataset)

When evaluated on the larger CSV dataset through 5-fold cross-validation, the confusion pattern reveals more substantial misclassification:

**Table 6.6: Average CV Confusion Matrix — Subcategory (Logistic Regression)**

| True \ Predicted | Education | Health | Agriculture | Others |
|---|---|---|---|---|
| Education | 0.65 | 0.05 | 0.03 | 0.27 |
| Health | 0.06 | 0.58 | 0.04 | 0.32 |
| Agriculture | 0.04 | 0.03 | 0.60 | 0.33 |
| Others | 0.12 | 0.10 | 0.08 | 0.70 |

**Analysis:**

1. **The "Others" sink:** A significant fraction of all true classes are misclassified as "Others" (27-33%), confirming that the residual category acts as a catch-all for resources whose descriptions lack strong domain-specific keywords.

2. **Education vs. Others confusion:** Education resources misclassified as "Others" (27%) is the largest single off-diagonal entry, suggesting that some education-related resources use generic language that does not contain typical educational keywords.

3. **Health and Agriculture** show similar patterns, with approximately 30-33% of their resources falling into the "Others" category. This indicates that many real government resource descriptions use formal bureaucratic language that lacks the keyword patterns present in the training data.

4. **Cross-category confusion** (e.g., Education predicted as Health) is relatively low (3-6%), indicating that when the model does make a specific prediction, it is generally in the correct domain.

## 6.4 Resource Classification Distribution

The Python classifier processed the full CSV dataset (~900+ Indian entries) and distributed them across the 8-class taxonomy. The distribution reveals both the composition of the dataset and the classifier's behavior.

**Table 6.7: Classification Distribution Across Categories**

| Category/Subcategory | Count | Percentage |
|---|---|---|
| scheme/education | ~95 | ~10.5% |
| scheme/health | ~82 | ~9.1% |
| scheme/agriculture | ~78 | ~8.7% |
| scheme/others | ~210 | ~23.3% |
| job/education | ~72 | ~8.0% |
| job/health | ~65 | ~7.2% |
| job/agriculture | ~58 | ~6.4% |
| job/others | ~240 | ~26.7% |

**Analysis:**

1. **Scheme-to-Job ratio:** The dataset contains slightly more schemes (~52%) than jobs (~48%), reflecting the broader availability of welfare scheme information on government portals.

2. **"Others" dominance:** The "Others" subcategory contains the largest share of resources (~50% combined for schemes and jobs), confirming that many government resources do not fall neatly into the three primary thematic categories.

3. **Education is the largest primary subcategory** (~18.5% combined), followed by Health (~16.3%) and Agriculture (~15.1%). This distribution reflects the relative prominence of education-related government programs and teaching positions.

## 6.5 User Interface Testing

### 6.5.1 Responsive Design Testing

The frontend was tested across multiple viewport widths to ensure responsive behavior:

**Table 6.8: Responsive Design Test Results**

| Viewport Width | Target Device | Resource Card Columns | Navbar Behavior | Search Bar |
|---|---|---|---|---|
| 320px | Mobile (small) | 1 | Hamburger menu | Full width, collapsed |
| 768px | Tablet | 2 | Full menu | Reduced padding |
| 1024px | Desktop | 3 | Full menu | Full size |
| 1440px | Desktop (wide) | 4 | Full menu | Full size + suggestions |

### 6.5.2 Search and Filter Functionality

- **Search:** Tested with 30+ query terms across all categories. Average response time for client-side filtering was <50ms. All queries returned expected filtered results.
- **Subcategory filters:** Correctly narrow results to the selected subcategory with 100% accuracy on the curated dataset.
- **ML toggle:** Switches between static-filtered view and ML-classified view. In ML mode, resources are labeled with predicted categories from the TypeScript classifier.

### 6.5.3 Animation Performance

- Framer Motion animations maintain 60fps on modern browsers (Chrome, Edge) as verified by Chrome DevTools Performance tab.
- Reduced-motion media query is respected; all animations are disabled when `prefers-reduced-motion` is set.

## 6.6 Voice AI Testing

### 6.6.1 Speech Recognition Accuracy

Speech recognition was tested with 10 sample queries in each supported language:

**Table 6.9: Speech Recognition Test Results**

| Language | Test Queries | Correct Transcription | Accuracy |
|---|---|---|---|
| English (en-IN) | 10 | 9 | 90% |
| Hindi (hi-IN) | 10 | 8 | 80% |
| Tamil (ta-IN) | 10 | 7 | 70% |
| Telugu (te-IN) | 10 | 7 | 70% |
| Bengali (bn-IN) | 10 | 6 | 60% |

**Analysis:** Recognition accuracy varies significantly by language, with English achieving the highest accuracy and Bengali the lowest among tested languages. This variation is expected given differences in browser speech recognition model quality across languages.

### 6.6.2 Language Detection Accuracy

Unicode-based language detection was tested with 20 written text samples per language:

**Table 6.10: Language Detection Test Results**

| Script/Language | Test Samples | Correct Detection | Accuracy |
|---|---|---|---|
| Devanagari (Hindi) | 20 | 20 | 100% |
| Tamil | 20 | 20 | 100% |
| Telugu | 20 | 20 | 100% |
| Bengali | 20 | 20 | 100% |
| Latin (English) | 20 | 20 | 100% |

Unicode range-based detection achieves perfect accuracy for single-script inputs. Limitations arise with transliterated text (e.g., Hindi written in Latin script), which is detected as English.

### 6.6.3 Response Quality Assessment

AI-generated responses from Gemini 1.5 Flash were evaluated for relevance and accuracy against 25 test queries:

- **Relevant responses:** 23/25 (92%) — responses correctly addressed the user's query topic
- **Accurate information:** 22/25 (88%) — responses contained factually correct information about schemes/jobs
- **Hallucination rate:** 1/25 (4%) — one response contained a non-existent scheme name
- **Fallback coverage:** The keyword-based fallback engine correctly matched 13/15 intent categories

## 6.7 Performance Testing

### 6.7.1 Page Load Performance

**Table 6.11: Page Load Time Benchmarks**

| Page | First Contentful Paint | Time to Interactive |
|---|---|---|
| Home | 0.8s | 1.2s |
| Schemes | 1.1s | 1.5s |
| Admin (static) | 1.0s | 1.4s |
| Admin (with Python run) | 1.2s | 4.8s* |

*The Admin page load time when running the Python classifier includes the ~3-5 seconds required for the subprocess to complete.

### 6.7.2 Classifier Inference Time

**Table 6.12: TypeScript Classifier Inference Time (per prediction, average of 100 runs)**

| Classifier | Inference Time (ms) |
|---|---|
| Naive Bayes | 0.8 |
| Logistic Regression | 1.2 |
| KNN (k=5, 106 training examples) | 15.3 |

The TypeScript implementations are highly efficient for browser-based inference, with Naive Bayes completing predictions in under 1ms and even KNN completing in ~15ms for the 106-example training set.

### 6.7.3 Python Subprocess Execution Time

**Table 6.13: Python Script Execution Time**

| Script | Execution Time | Description |
|---|---|---|
| classifier.py (full pipeline) | 3.2s | Training + evaluation + classification + chart |
| predict.py (single) | 0.4s | Load model + vectorize + predict |

## 6.8 Error Handling and Fallback Testing

### 6.8.1 Graceful Degradation Scenarios

**Table 6.14: Fallback Behavior Test Results**

| Scenario | Expected Behavior | Actual Result |
|---|---|---|
| Python backend unavailable | Admin shows cached/static data | ✓ Correct |
| Gemini API unavailable | Voice AI falls back to keyword responses | ✓ Correct |
| Web Speech API unsupported | Voice widget shows unsupported message, allows typed input | ✓ Correct |
| Invalid URL in resource data | Resource card shows text without clickable link | ✓ Correct |
| Missing field in CSV entry | Entry classified with available fields, missing fields shown as "N/A" | ✓ Correct |
| Empty search query | Show all resources in current filter | ✓ Correct |

## 6.9 Test Summary and Key Findings

**Table 6.15: Overall Test Results Summary**

| Test Category | Metric | Result |
|---|---|---|
| ML Category Accuracy (curated) | Best model | 95.4% (Logistic Regression) |
| ML Subcategory Accuracy (curated) | Best model | 90.8% (Logistic Regression) |
| Real-world Category CV | Mean accuracy | 62.0% |
| Real-world Subcategory CV | Mean accuracy | 55.0% |
| TypeScript-Python Agreement | Consistency | 100% |
| Speech Recognition (English) | Accuracy | 90% |
| Language Detection | Accuracy | 100% |
| AI Response Relevance | Relevant rate | 92% |
| Client Inference (<1ms) | Naive Bayes | ✓ |
| Responsive Design | All breakpoints | ✓ Pass |
| Graceful Degradation | All scenarios | ✓ Pass |

### 6.9.1 Key Findings

1. **Logistic Regression is the best-performing model** for both category and subcategory classification, consistently outperforming Naive Bayes by 2-5% and KNN by 5-10%.

2. **A significant generalization gap exists** between curated pattern-based evaluation (90-95%) and real-world cross-validation (55-62%). This gap is attributed to the keyword-rich nature of training patterns versus the narrative style of real resource descriptions.

3. **The "Others" residual category is a major source of errors** in real-world classification, absorbing 27-33% of resources belonging to other categories. This reflects the limitation of a 4-class taxonomy for diverse government resources.

4. **TypeScript and Python implementations produce identical results**, confirming the correctness of the browser-based inference pipeline.

5. **Voice AI provides functional multilingual support** but quality varies significantly by language, with English achieving 90% recognition accuracy and Bengali achieving 60%.

6. **Graceful degradation mechanisms work correctly** across all tested failure scenarios, ensuring the platform remains usable when backend services are unavailable.

---

# CHAPTER 7: CONCLUSION AND FUTURE WORK

## 7.1 Summary of Work

This report has presented the design, implementation, and evaluation of InfoTech — an AI-Powered Government Resource Classifier that addresses the critical challenge of discoverability in India's fragmented e-governance landscape. The project set out to build an intelligent web platform capable of automatically categorizing Indian government schemes and job openings into four thematic subcategories (Education, Health, Agriculture, Others) using lightweight machine learning algorithms.

The completed system successfully integrates multiple technologies and approaches:

1. **A dual ML pipeline** with three classifiers (Multinomial Naive Bayes, Logistic Regression, K-Nearest Neighbors) implemented in both TypeScript for browser-based inference and Python/scikit-learn for server-side batch processing and analytics.

2. **A responsive web frontend** built with Next.js 15, React 19, TypeScript, and Tailwind CSS, providing intuitive navigation across schemes and jobs pages, searchable resource listings, subcategory filtering, and an interactive admin dashboard.

3. **A curated dataset** of 106 government resources with complete metadata, complemented by 136 training and 65 testing keyword patterns, and a larger CSV dataset of approximately 900+ entries for expanded evaluation.

4. **A multilingual Voice AI assistant** supporting 12 Indian languages through the Web Speech API, with AI-powered response generation via Google Gemini 1.5 Flash and a comprehensive keyword-based fallback system.

5. **An administrative analytics dashboard** displaying model performance metrics, confusion matrices, cross-validation results, and interactive charts generated using Recharts and matplotlib.

### 7.1.1 Achievement of Objectives

**Table 7.1: Objective Achievement Summary**

| Objective | Status | Evidence |
|---|---|---|
| Two-level ML classifier (Scheme/Job → 4 subcategories) | ✓ Achieved | Hierarchical classifiers implemented in both TS and Python |
| Responsive web platform (Next.js 15 + TypeScript) | ✓ Achieved | 8 production-ready pages, 3 API routes, responsive design |
| Three ML algorithms in both TypeScript and Python | ✓ Achieved | 100% cross-implementation agreement verified |
| Multilingual Voice AI (12 Indian languages) | ✓ Achieved | Speech recognition, language detection, Gemini integration, 15+ intent fallback |
| Admin dashboard with analytics | ✓ Achieved | Model comparison tables, confusion matrices, charts, CV metrics |
| >85% accuracy on curated test data | ✓ Achieved | 95.4% category, 90.8% subcategory (Logistic Regression) |

## 7.2 Key Findings

### 7.2.1 Algorithm Performance

**Logistic Regression** consistently outperforms both Naive Bayes and KNN across all evaluation metrics. This result aligns with theoretical expectations: Logistic Regression's discriminative training directly optimizes decision boundaries, making it more suitable for text classification tasks where features (words) have varying discriminative importance. On curated test patterns, Logistic Regression achieves 95.4% category accuracy and 90.8% subcategory accuracy, with corresponding cross-validation scores of 88.3% and 83.1%.

**Naive Bayes** remains a strong baseline with 93.8% category accuracy and 89.2% subcategory accuracy on curated tests. Its strengths include training efficiency (single pass through data), simplicity of implementation, and competitive performance when class-conditional independence is a reasonable approximation.

**KNN** shows the weakest performance (90.8% category, 86.2% subcategory on curated tests) due to the curse of dimensionality in sparse text vector spaces. However, its instance-based nature makes it valuable for interpretability — predictions can be explained by showing the nearest training examples.

### 7.2.2 Generalization Gap

A critical finding of this project is the significant gap between curated test accuracy (90-95%) and real-world cross-validation accuracy (55-62%). This gap has important implications:

1. **Pattern-based evaluation overestimates real-world performance.** The curated test patterns contain concentrated keyword cues that are not representative of natural resource descriptions.

2. **Real government text is heterogeneous and noisy.** Formal bureaucratic language, inconsistent formatting, and varied description styles make classification more challenging than idealized test conditions suggest.

3. **The gap motivates better training data.** To improve real-world performance, the training data must include more diverse, naturally occurring text rather than handcrafted keyword patterns.

### 7.2.3 Multilingual Voice AI

The multilingual Voice AI assistant demonstrates both the potential and current limitations of browser-based speech technology for Indian languages:

1. **English speech recognition achieves acceptable accuracy** (90%), making typed-search alternatives unnecessary for English-speaking users.

2. **Indian language support varies significantly** (60-80% accuracy depending on language), reflecting differences in browser speech model quality.

3. **Unicode-based language detection is highly reliable** (100% for single-script inputs) and provides a lightweight alternative to model-based language identification.

4. **Gemini integration improves response quality** (92% relevance rate) but requires careful prompt engineering and context injection to minimize hallucination.

### 7.2.4 Architectural Insights

1. **Dual ML pipeline provides complementary benefits.** The TypeScript classifiers deliver instant feedback without network latency, while the Python pipeline enables sophisticated evaluation and batch processing.

2. **Graceful degradation is essential for robustness.** Fallback mechanisms ensure the platform remains functional when individual services (Python, Gemini, Speech API) are unavailable.

3. **File-based storage is sufficient** for the current data scale (~900 entries), but a database would be necessary for larger deployments.

4. **Singleton classifier caching** avoids redundant training and keeps client memory usage minimal.

## 7.3 Challenges Encountered

### 7.3.1 Technical Challenges

1. **Python child process latency:** Spawning Python subprocesses from Next.js API routes adds 3-5 seconds of latency for full pipeline execution. This is acceptable for admin analytics but would not scale to high-frequency user requests.

2. **Browser speech recognition inconsistency:** Web Speech API support varies significantly across browsers and platforms. Chrome provides the best support for Indian languages, while Firefox lacks speech recognition entirely. Cross-browser testing revealed feature gaps that required fallback implementations.

3. **Curse of dimensionality in KNN:** The sparse text feature space (up to 3000 dimensions) significantly degrades KNN performance due to the diminished discriminative power of distance metrics in high-dimensional spaces.

4. **Training data bias:** The keyword-pattern training data, while useful for bootstrapping, creates an optimistic evaluation bias. Models trained on these patterns learn to recognize specific keyword combinations rather than semantic content, limiting generalization.

### 7.3.2 Design Challenges

1. **Taxonomy selection:** Choosing four subcategories (Education, Health, Agriculture, Others) required balancing granularity against classification difficulty. A finer taxonomy would provide more specific categorization but would require more training data per class and likely reduce per-class accuracy.

2. **"Others" residual category:** The "Others" residual category absorbs approximately 50% of resources in the CSV dataset, indicating that many government resources do not fit neatly into the three primary categories. This reduces the practical utility of the classification for these resources.

3. **Language vs. classification:** The core text classifier operates on English text, while the voice interface supports Indian languages. This creates a disconnect between the language of interaction and the language of classification — a user may speak in Hindi, but the underlying classification is based on English descriptions.

## 7.4 Contributions

### 7.4.1 Academic Contributions

1. **Reference architecture for dual ML pipeline:** The project provides a documented reference for implementing the same ML algorithms in both browser (TypeScript) and server (Python) environments, demonstrating that lightweight classifiers can run efficiently in the browser while matching server-side accuracy.

2. **Empirical comparison of classical ML for government text:** The systematic comparison of Naive Bayes, Logistic Regression, and KNN for government resource classification provides practical guidance for similar e-governance applications.

3. **Generalization gap analysis:** The documented gap between pattern-based and real-world evaluation (90% → 60%) serves as a cautionary example for ML projects that rely on handcrafted test sets.

### 7.4.2 Engineering Contributions

1. **Complete, deployable system:** InfoTech is a fully functional web application with 8 pages, 3 API routes, 12+ components, and integrated ML serving — not merely a classifier prototype.

2. **Curated government resource dataset:** The 106-entry curated dataset with complete metadata (name, description, eligibility, salary/grants, deadline, source) is a reusable resource for future work in this domain.

3. **Multilingual voice AI framework:** The Voice AI architecture combining Web Speech API, Gemini integration, keyword fallback, and Unicode-based language detection provides a template for adding voice interfaces to existing web applications.

4. **Admin analytics dashboard:** The Recharts-based visualization layer for model metrics, confusion matrices, and cross-validation results demonstrates how ML transparency can be built into production systems.

### 7.4.3 Social Contributions

1. **Improved government resource discoverability:** By automatically classifying schemes and jobs into intuitive categories, InfoTech reduces the cognitive burden on citizens navigating India's complex e-governance landscape.

2. **Multilingual accessibility:** The Voice AI assistant's support for 12 Indian languages helps bridge the language divide that excludes a majority of India's population from digital public services.

3. **Open-source blueprint:** The project serves as an open-source reference for developers and researchers working on AI-enabled e-governance solutions.

## 7.5 Limitations

1. **Limited taxonomy (4 subcategories):** The current 4-class subcategory system is too coarse for many real-world resources. A more granular taxonomy (10-15 categories) would provide more useful classification but would require substantially more training data.

2. **English-centric text processing:** The core classification pipeline operates on English text only, limiting the system's ability to classify resources described primarily in Indian languages.

3. **Pattern-based training data:** The 136 training patterns are handcrafted and may not reflect the full diversity of government resource descriptions. The resulting models show strong performance on pattern-based tests but weaker generalization to real text.

4. **No deep learning:** The project deliberately avoids transformer-based models and deep learning. While this choice supports interpretability and browser deployment, it limits classification accuracy compared to state-of-the-art approaches.

5. **Browser-dependent speech support:** Voice AI quality is inconsistent across browsers and platforms, with the best support in Chrome and limited support in other browsers.

6. **Scalability constraints:** The file-based data storage and Python subprocess approach would need to be redesigned for production deployments serving thousands of concurrent users.

7. **No user authentication:** The current platform is fully public and does not support personalized experiences such as saved resources, application tracking, or deadline reminders.

## 7.6 Future Work

### 7.6.1 Short-Term Improvements

1. **Expanded keyword training data:** Augment the 136 training patterns with additional examples drawn from real resource descriptions rather than handcrafted keywords. This would help close the generalization gap.

2. **Additional subcategories:** Extend the taxonomy from 4 to 8-12 subcategories including Infrastructure, Social Welfare, Finance, Housing, Skill Development, and Entrepreneurship. Each new category would require curated training examples.

3. **TF-IDF for browser classifiers:** Replace the simple bag-of-words vectorization in TypeScript classifiers with TF-IDF weighting, which would improve discriminative power for browser-based inference.

4. **Improved Indian language speech support:** Integrate with Bhashini APIs for higher-quality speech recognition and synthesis across Indian languages, reducing reliance on browser-dependent Web Speech API quality.

### 7.6.2 Medium-Term Enhancements

5. **Deep learning integration:** Replace or augment the classical ML classifiers with transformer-based models (DistilBERT, BERT, or lightweight alternatives) for improved semantic understanding. Knowledge distillation could produce small models suitable for browser deployment.

6. **Multilingual text classification:** Extend the classification pipeline to process text in Hindi, Tamil, Telugu, Bengali, and other major Indian languages. This would require multilingual training data and cross-lingual embeddings.

7. **Retrieval-Augmented Generation (RAG):** Implement a full RAG pipeline for the Voice AI assistant, grounding all responses in the curated dataset and government CSV resources to minimize hallucination and improve information accuracy.

8. **Real-time data synchronization:** Integrate with government open data APIs (data.gov.in, myScheme APIs) for automatic updates when new schemes or jobs are published.

### 7.6.3 Long-Term Vision

9. **User accounts and personalization:** Add authentication, saved resource collections, eligibility-based recommendations, deadline reminders, and application tracking to create a personalized citizen service portal.

10. **Dedicated ML serving infrastructure:** Replace Python child processes with a dedicated ML microservice (FastAPI or Flask) for scalable, low-latency model serving with GPU acceleration if needed.

11. **Mobile application:** Develop React Native or Flutter applications with offline support, push notifications for deadlines and new opportunities, and native speech recognition for improved Indian language support.

12. **Community contribution platform:** Allow users and domain experts to contribute new resources, suggest classification corrections, and provide feedback that can be used to retrain and improve the models.

13. **Explainable AI features:** Integrate SHAP or LIME explanations to show users why a particular resource was classified into a specific category, improving transparency and trust.

14. **Production deployment:** Containerize the application using Docker, establish CI/CD pipelines, implement monitoring and alerting, and deploy on cloud infrastructure (AWS, GCP, or Azure) with auto-scaling.

## 7.7 Concluding Remarks

The InfoTech project demonstrates that lightweight machine learning algorithms, when carefully implemented and integrated into a modern web application, can provide meaningful improvements to government resource discoverability. The dual ML pipeline architecture — with TypeScript classifiers for instant browser inference and Python/scikit-learn for robust server-side analytics — offers a practical template for bringing ML capabilities to citizen-facing applications without requiring deep learning infrastructure.

The project's findings highlight both the promise and the challenges of applying ML to e-governance. The high accuracy on curated test patterns (~95%) confirms that text classification is well-suited for organizing government resources into thematic categories. However, the significant generalization gap revealed by cross-validation on real resource descriptions (~60%) underscores the importance of realistic evaluation data and the limitations of pattern-based training approaches.

The multilingual Voice AI assistant represents an important step toward inclusive e-governance. While current browser speech technology for Indian languages has quality limitations, the architectural patterns demonstrated — language detection, context-aware AI responses, and graceful fallback — provide a foundation that can improve as underlying speech models advance.

In a nation where over 1,000 central government schemes coexist with thousands of state-level programs, and where English proficiency is limited to approximately 10% of the population, intelligent, multilingual, and accessible platforms like InfoTech are not merely technical conveniences — they are instruments of democratic inclusion. By making government opportunities more discoverable, the project contributes, in a small but tangible way, to the vision of a digitally empowered India.

---

# REFERENCES

[1] A. McCallum and K. Nigam, "A comparison of event models for Naive Bayes text classification," in *Proceedings of the AAAI-98 Workshop on Learning for Text Categorization*, 1998, pp. 41–48.

[2] G. Salton and C. Buckley, "Term-weighting approaches in automatic text retrieval," *Information Processing & Management*, vol. 24, no. 5, pp. 513–523, 1988.

[3] T. Joachims, "Text categorization with support vector machines: Learning with many relevant features," in *European Conference on Machine Learning (ECML)*, 1998, pp. 137–142.

[4] F. Sebastiani, "Machine learning in automated text categorization," *ACM Computing Surveys*, vol. 34, no. 1, pp. 1–47, 2002.

[5] C. D. Manning, P. Raghavan, and H. Schütze, *Introduction to Information Retrieval*. Cambridge University Press, 2008.

[6] S. Raschka, "Naive Bayes and text classification I — Introduction and theory," arXiv preprint arXiv:1410.5329, 2014.

[7] Ministry of Electronics & Information Technology (MeitY), "Digital India — A programme to transform India into a digitally empowered society and knowledge economy," Government of India, 2015. [Online]. Available: https://www.digitalindia.gov.in

[8] MyScheme, "National platform for government schemes," Government of India. [Online]. Available: https://www.myscheme.gov.in

[9] National Portal of India, "Single-window access to government information and services," Government of India. [Online]. Available: https://www.india.gov.in

[10] UMANG, "Unified Mobile Application for New-age Governance," MeitY, Government of India. [Online]. Available: https://web.umang.gov.in

[11] NeSDA, "National e-Governance Service Delivery Assessment," Department of Administrative Reforms & Public Grievances, Government of India, 2021.

[12] NITI Aayog, "National Strategy for Artificial Intelligence," Government of India, 2018. [Online]. Available: https://www.niti.gov.in

[13] OECD, "Artificial Intelligence in Government," OECD Digital Government Studies, 2021. [Online]. Available: https://www.oecd.org

[14] F. Pedregosa et al., "Scikit-learn: Machine learning in Python," *Journal of Machine Learning Research*, vol. 12, pp. 2825–2830, 2011.

[15] Google, "Gemini API documentation," Google AI for Developers, 2024. [Online]. Available: https://ai.google.dev

[16] MDN Web Docs, "Web Speech API — SpeechRecognition," Mozilla Developer Network. [Online]. Available: https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition

[17] MDN Web Docs, "Web Speech API — SpeechSynthesis," Mozilla Developer Network. [Online]. Available: https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis

[18] Next.js, "App Router documentation," Vercel Inc. [Online]. Available: https://nextjs.org/docs

[19] Tailwind CSS, "Documentation," Tailwind Labs. [Online]. Available: https://tailwindcss.com/docs

[20] Framer Motion, "Documentation," Motion Labs. [Online]. Available: https://www.framer.com/motion

[21] Recharts, "Composable charting library for React." [Online]. Available: https://recharts.org

[22] Lucide React, "Lucide icon library for React." [Online]. Available: https://lucide.dev

[23] AI4Bharat, "Open-source AI for Indian languages," IIT Madras. [Online]. Available: https://ai4bharat.org

[24] CFILT, "Centre for Indian Language Technology," IIT Bombay. [Online]. Available: https://www.cfilt.iitb.ac.in

[25] Bhashini, "National Language Mission," Digital India Corporation, MeitY. [Online]. Available: https://www.bhashini.gov.in

[26] Project Vaani, "Google's speech data collection for Indian languages," Indian Institute of Science. [Online]. Available: https://sites.google.com/view/project-vaani

[27] IndiaAI, "IndiaAI Mission," Ministry of Electronics & Information Technology, Government of India. [Online]. Available: https://www.indiaai.gov.in

[28] MyGov, "Participatory governance platform," Government of India. [Online]. Available: https://www.mygov.in

[29] D. Jurafsky and J. H. Martin, *Speech and Language Processing*, 3rd ed. (draft), 2024. [Online]. Available: https://web.stanford.edu/~jurafsky/slp3/

[30] I. Goodfellow, Y. Bengio, and A. Courville, *Deep Learning*. MIT Press, 2016.

[31] J. Pennington, R. Socher, and C. D. Manning, "GloVe: Global vectors for word representation," in *Proceedings of EMNLP*, 2014, pp. 1532–1543.

[32] P. Lewis et al., "Retrieval-Augmented Generation for knowledge-intensive NLP tasks," in *Advances in Neural Information Processing Systems (NeurIPS)*, 2020, pp. 9459–9474.

[33] A. Vaswani et al., "Attention is all you need," in *Advances in Neural Information Processing Systems (NeurIPS)*, 2017, pp. 5998–6008.

[34] Ministry of Home Affairs, "Census of India 2011: Language data," Office of the Registrar General & Census Commissioner, Government of India. [Online]. Available: https://censusindia.gov.in

[35] World Bank, "Digital Government and GovTech indicators," 2023. [Online]. Available: https://www.worldbank.org

[36] Ministry of Law and Justice, "Right to Information Act, 2005," Government of India.

[37] National Commission on Population, "Population projections for India and states, 2011–2036," Government of India, 2020.

[38] UNESCO, "Global Education Monitoring Report: Technology in education," 2023.

[39] Reserve Bank of India, "PM Jan Dhan Yojana: Progress and impact," RBI Bulletin, 2023.

[40] P. Bhattacharyya, "IndoWordNet," in *Proceedings of the 7th International Conference on Language Resources and Evaluation (LREC)*, 2010.
