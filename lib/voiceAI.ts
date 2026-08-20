import { GoogleGenerativeAI } from '@google/generative-ai';
import { govResources, GovResource } from '@/data/govResources';
import type { SpeechRecognitionInstance } from '@/lib/chat';

export type IndianLangCode =
  | 'hi-IN' | 'en-IN' | 'ta-IN' | 'te-IN' | 'bn-IN'
  | 'mr-IN' | 'gu-IN' | 'kn-IN' | 'ml-IN' | 'pa-IN'
  | 'ur-IN' | 'or-IN';

export interface LanguageOption {
  code: IndianLangCode | 'auto';
  name: string;
  native: string;
}

export const INDIAN_LANGUAGES: LanguageOption[] = [
  { code: 'auto', name: 'Auto Detect', native: 'Auto' },
  { code: 'hi-IN', name: 'Hindi', native: 'हिन्दी' },
  { code: 'en-IN', name: 'English', native: 'English' },
  { code: 'ta-IN', name: 'Tamil', native: 'தமிழ்' },
  { code: 'te-IN', name: 'Telugu', native: 'తెలుగు' },
  { code: 'bn-IN', name: 'Bengali', native: 'বাংলা' },
  { code: 'mr-IN', name: 'Marathi', native: 'मराठी' },
  { code: 'gu-IN', name: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'kn-IN', name: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml-IN', name: 'Malayalam', native: 'മലയാളം' },
  { code: 'pa-IN', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'ur-IN', name: 'Urdu', native: 'اردو' },
  { code: 'or-IN', name: 'Odia', native: 'ଓଡ଼ିଆ' },
];

export interface VoiceAIConfig {
  apiKey: string;
  language: IndianLangCode | 'auto';
}

export interface PageContext {
  path: string;
  title: string;
  description: string;
  category: string;
  availableFilters?: string[];
}

export interface AIResponse {
  text: string;
  suggestions?: string[];
  recommendedResources?: GovResource[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  language?: IndianLangCode;
  resources?: GovResource[];
}

const PAGE_CONTEXTS: Record<string, PageContext> = {
  '/': {
    path: '/', title: 'Home', description: 'InfoTech main page - AI-powered government resource classifier',
    category: 'home', availableFilters: ['schemes', 'jobs', 'education', 'health', 'agriculture', 'others']
  },
  '/schemes': {
    path: '/schemes', title: 'Government Schemes', description: 'Browse all government schemes across categories',
    category: 'schemes', availableFilters: ['education', 'health', 'agriculture', 'others']
  },
  '/jobs': {
    path: '/jobs', title: 'Government Jobs', description: 'Browse all government job listings across categories',
    category: 'jobs', availableFilters: ['education', 'health', 'agriculture', 'others']
  },
  '/education': {
    path: '/education', title: 'Education Resources', description: 'Education schemes and teaching job opportunities',
    category: 'education'
  },
  '/health': {
    path: '/health', title: 'Health Resources', description: 'Health schemes and medical job opportunities',
    category: 'health'
  },
  '/agriculture': {
    path: '/agriculture', title: 'Agriculture Resources', description: 'Agriculture schemes and farming job opportunities',
    category: 'agriculture'
  },
  '/others': {
    path: '/others', title: 'Other Resources', description: 'Miscellaneous government schemes and jobs',
    category: 'others'
  },
  '/admin': {
    path: '/admin', title: 'Admin Dashboard', description: 'ML model analytics, accuracy metrics, and training statistics',
    category: 'admin'
  },
};

let genAIInstance: GoogleGenerativeAI | null = null;
let modelInstance: ReturnType<GoogleGenerativeAI['getGenerativeModel']> | null = null;

function getAIInstance(apiKey: string) {
  if (!genAIInstance || !modelInstance) {
    genAIInstance = new GoogleGenerativeAI(apiKey);
    modelInstance = genAIInstance.getGenerativeModel({ model: 'gemini-1.5-flash' });
  }
  return modelInstance;
}

export function getPageContext(pathname: string): PageContext {
  return PAGE_CONTEXTS[pathname] || {
    path: pathname,
    title: 'InfoTech',
    description: 'AI-powered government resource platform',
    category: 'unknown'
  };
}

export function findRelevantResources(
  query: string,
  pageContext: PageContext,
  maxResults: number = 5
): GovResource[] {
  const lowerQuery = query.toLowerCase();
  const words = lowerQuery.split(/\s+/);

  const scored = govResources.map(resource => {
    let score = 0;
    const searchFields = [
      resource.name.toLowerCase(),
      resource.description.toLowerCase(),
      resource.eligibility.toLowerCase(),
      resource.category.toLowerCase(),
      resource.subcategory.toLowerCase(),
      resource.source.toLowerCase(),
    ];

    for (const word of words) {
      if (word.length < 2) continue;
      for (const field of searchFields) {
        if (field.includes(word)) score += 1;
        if (field.startsWith(word)) score += 0.5;
      }
    }

    if (pageContext.category !== 'home' && pageContext.category !== 'admin') {
      if (
        resource.subcategory === pageContext.category ||
        resource.category === pageContext.category
      ) {
        score *= 1.5;
      }
    }

    return { resource, score };
  });

  return scored
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults)
    .map(item => item.resource);
}

function formatResourcesForPrompt(resources: GovResource[]): string {
  return resources.map(r =>
    `- ${r.name} (${r.category} / ${r.subcategory}): ${r.description} | Eligibility: ${r.eligibility} | ${r.category === 'scheme' ? 'Grant' : 'Salary'}: ${r.salaryOrGrants} | Deadline: ${r.deadline} | Source: ${r.source} | URL: ${r.url}`
  ).join('\n');
}

export async function generateAIResponse(
  userMessage: string,
  pageContext: PageContext,
  conversationHistory: ChatMessage[],
  config: VoiceAIConfig,
  detectedLanguage?: IndianLangCode
): Promise<AIResponse> {
  const langHint = detectedLanguage && detectedLanguage !== 'en-IN'
    ? `The user is speaking in ${detectedLanguage}. Respond in their language naturally.`
    : '';

  const relevantResources = findRelevantResources(userMessage, pageContext);
  const resourcesContext = relevantResources.length > 0
    ? `\n\nRelevant government resources for this query:\n${formatResourcesForPrompt(relevantResources)}`
    : '';

  const recentHistory = conversationHistory.slice(-6).map(m =>
    `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`
  ).join('\n');

  let responseText: string;
  let suggestions: string[] = [];

  if (config.apiKey && config.apiKey.length > 10) {
    try {
      const model = getAIInstance(config.apiKey);

      const systemInstruction = `You are an AI assistant for InfoTech, a government resource classification platform in India. Your role:
1. Help users find relevant government schemes and jobs in India
2. Respond in the user's preferred Indian language (Hindi, Tamil, Telugu, Bengali, Marathi, etc.)
3. Be conversational and friendly - use natural speech patterns
4. Recommend specific resources with their details when relevant
5. Guide users through the website navigation
6. Only suggest relevant resources based on the user's needs - don't list everything
7. Keep responses concise and spoken-friendly (easy to read aloud)
8. If the user asks about a specific category, explain what's available in simple terms
9. For eligibility questions, summarize criteria clearly
10. For deadlines, mention upcoming dates prominently

${langHint}

Current page: ${pageContext.title} (${pageContext.path})
Page description: ${pageContext.description}
${resourcesContext}`;

      const historyParts = recentHistory
        ? recentHistory.split('\n').filter(Boolean).map(line => ({ text: line }))
        : [];

      const chat = model.startChat({
        systemInstruction: { role: 'user', parts: [{ text: systemInstruction }] },
        history: historyParts.length > 0 ? historyParts.map(p => ({
          role: p.text.startsWith('User:') ? 'user' as const : 'model' as const,
          parts: [{ text: p.text.replace(/^(User|Assistant): /, '') }],
        })) : [],
      });

      const result = await chat.sendMessage(userMessage);
      responseText = result.response.text();
    } catch {
      responseText = generateFallbackResponse(userMessage, pageContext, relevantResources);
    }
  } else {
    responseText = generateFallbackResponse(userMessage, pageContext, relevantResources);
  }

  if (relevantResources.length > 0 && responseText.length < 100) {
    const top = relevantResources[0];
    responseText += `\n\nI'd recommend checking out "${top.name}" — ${top.description.substring(0, 120)}`;
  }

  relevantResources.slice(0, 3).forEach(r => {
    if (r.name && !suggestions.includes(r.name)) {
      suggestions.push(`Tell me about ${r.name}`);
    }
  });
  if (suggestions.length === 0) {
    suggestions = [
      'Show me education schemes',
      'What jobs are available?',
      'Tell me about agriculture schemes',
      'How do I apply?',
    ];
  }

  return {
    text: responseText,
    suggestions: suggestions.slice(0, 4),
    recommendedResources: relevantResources.slice(0, 3),
  };
}

function generateFallbackResponse(
  userMessage: string,
  pageContext: PageContext,
  resources: GovResource[]
): string {
  const lower = userMessage.toLowerCase();

  if (resources.length > 0) {
    const top = resources[0];
    const categoryLabel = top.subcategory.charAt(0).toUpperCase() + top.subcategory.slice(1);
    const more = resources.length > 1 ? ` There ${resources.length - 1} more matching resources I can tell you about.` : '';
    return `I found "${top.name}" from ${top.source}. It's a ${top.category} in the ${categoryLabel} category. ${top.description.substring(0, 150)}${top.eligibility ? ` Eligibility: ${top.eligibility.substring(0, 100)}` : ''}${more}`;
  }

  if (lower.includes('scheme') || lower.includes('yojana'))
    return `You're on the ${pageContext.title} page. Browse schemes in Education, Health, Agriculture, or Others. Ask me about a specific category!`;

  if (lower.includes('job') || lower.includes('recruitment') || lower.includes('vacancy') || lower.includes('naukari'))
    return `You're on the ${pageContext.title} page. We list government jobs across all sectors. Which field interests you — education, health, agriculture, or others?`;

  if (lower.includes('education') || lower.includes('padhai') || lower.includes('scholarship') || lower.includes('vidya'))
    return `Education section has scholarships like National Scholarship Portal (up to ₹20,000/yr), PM Research Fellowship (₹70,000/mo), and teaching jobs at KVS, NVS, and IITs.`;

  if (lower.includes('health') || lower.includes('hospital') || lower.includes('medical') || lower.includes('swasthya') || lower.includes('sehat'))
    return `Health section covers schemes like Ayushman Bharat (₹5 lakh coverage), Janani Suraksha Yojana, and jobs at AIIMS, ICMR, and ESIC hospitals.`;

  if (lower.includes('agriculture') || lower.includes('farm') || lower.includes('kisan') || lower.includes('crop') || lower.includes('kheti'))
    return `Agriculture section offers PM-KISAN (₹6,000/yr), PMFBY crop insurance, Soil Health Cards, and jobs through ICAR, NABARD, and state agriculture departments.`;

  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey') || lower.includes('namaste') || lower.includes('namaskar'))
    return `Namaste! I'm your voice assistant for InfoTech. I can help you find government schemes and jobs. Just tell me what you're looking for — in Hindi, English, Tamil, Telugu, or any Indian language!`;

  if (lower.includes('eligibility') || lower.includes('patra') || lower.includes('eligible'))
    return `Each scheme and job has specific eligibility criteria. Ask me about a specific resource and I'll tell you who can apply. For example, "Tell me about PM-KISAN eligibility".`;

  if (lower.includes('deadline') || lower.includes('last date') || lower.includes('apply') || lower.includes('akhir tarikh'))
    return `Deadlines vary by resource. For time-sensitive ones, check the resource cards. Upcoming deadlines this year include NSP (31 Oct), AICTE scholarships (31 Dec), and UPSC CSE (15 Aug). Ask me about a specific one!`;

  if (lower.includes('salary') || lower.includes('grant') || lower.includes('stipend') || lower.includes('pension') || lower.includes('veteran'))
    return `Financial details are listed on each resource card. Schemes provide grants from ₹500/month to ₹5 lakh, while jobs offer salaries from Level 1 (₹18,000) to Level 14 (₹2,09,200).`;

  if (lower.includes('thank') || lower.includes('dhanyavad') || lower.includes('shukriya'))
    return `You're welcome! If you need anything else, just ask. I'm here to help you find the right government resources!`;

  if (lower.includes('admin') || lower.includes('dashboard') || lower.includes('accuracy') || lower.includes('model'))
    return `The Admin dashboard shows our ML classifier's accuracy metrics, confusion matrix, and training statistics. You can see how well our AI categorizes resources.`;

  return `I'm your InfoTech voice assistant. You're currently on the ${pageContext.title} page. Ask me about schemes, jobs, eligibility, deadlines, or anything related to government resources — I'll respond in your language!`;
}

export function setupSpeechRecognition(
  language: IndianLangCode,
  onResult: (text: string) => void,
  onError: (error: string) => void,
  onEnd: () => void
): { start: () => void; stop: () => void; isSupported: boolean } {
  const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
  const isSupported = !!SpeechRecognitionAPI;

  let recognition: SpeechRecognitionInstance | null = null;

  const start = () => {
    if (!SpeechRecognitionAPI) return;
    recognition = new SpeechRecognitionAPI() as SpeechRecognitionInstance;
    recognition.lang = language;
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onresult = (event: { results: SpeechRecognitionResultList }) => {
      const transcript = event.results[0][0].transcript;
      if (event.results[0].isFinal) {
        onResult(transcript);
      }
    };

    recognition.onerror = (event: { error: string }) => {
      onError(event.error || 'unknown');
    };

    recognition.onend = () => {
      onEnd();
    };

    try {
      recognition.start();
    } catch {
      onError('recognition_start_failed');
    }
  };

  const stop = () => {
    if (recognition) {
      try { recognition.stop(); } catch {}
      recognition = null;
    }
  };

  return { start, stop, isSupported };
}

export function speakResponse(
  text: string,
  language: IndianLangCode = 'en-IN',
  onStart?: () => void,
  onEnd?: () => void
): { cancel: () => void; speaking: boolean } {
  let cancelled = false;

  if (!('speechSynthesis' in window)) {
    onEnd?.();
    return { cancel: () => {}, speaking: false };
  }

  speechSynthesis.cancel();

  const cleanText = text
    .replace(/[•●▪]\s*/g, '')
    .replace(/\n{2,}/g, '\n')
    .replace(/\*\*/g, '')
    .trim();

  const utterances = cleanText.split('\n').filter(Boolean);
  let index = 0;

  const speakNext = () => {
    if (cancelled || index >= utterances.length) {
      onEnd?.();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(utterances[index]);
    utterance.lang = language;
    utterance.rate = 0.85;
    utterance.pitch = 1.0;

    const voices = speechSynthesis.getVoices();
    const langVoice = voices.find(v => v.lang.startsWith(language.split('-')[0]) && v.lang.includes('IN'));
    if (langVoice) utterance.voice = langVoice;

    utterance.onstart = () => {
      if (index === 0) onStart?.();
    };

    utterance.onend = () => {
      index++;
      speakNext();
    };

    utterance.onerror = () => {
      index++;
      speakNext();
    };

    speechSynthesis.speak(utterance);
  };

  onStart?.();
  speakNext();

  return {
    cancel: () => {
      cancelled = true;
      speechSynthesis.cancel();
      onEnd?.();
    },
    get speaking() { return speechSynthesis.speaking; }
  };
}

export function detectLanguageFromText(text: string): IndianLangCode | null {
  const devanagari = /[\u0900-\u097F]/;
  const tamil = /[\u0B80-\u0BFF]/;
  const telugu = /[\u0C00-\u0C7F]/;
  const bengali = /[\u0980-\u09FF]/;
  const gurmukhi = /[\u0A00-\u0A7F]/;
  const gujarati = /[\u0A80-\u0AFF]/;
  const malayalam = /[\u0D00-\u0D7F]/;
  const kannada = /[\u0C80-\u0CFF]/;
  const odia = /[\u0B00-\u0B7F]/;
  const urdu = /[\u0600-\u06FF]/;

  if (devanagari.test(text)) return 'hi-IN';
  if (tamil.test(text)) return 'ta-IN';
  if (telugu.test(text)) return 'te-IN';
  if (bengali.test(text)) return 'bn-IN';
  if (gurmukhi.test(text)) return 'pa-IN';
  if (gujarati.test(text)) return 'gu-IN';
  if (malayalam.test(text)) return 'ml-IN';
  if (kannada.test(text)) return 'kn-IN';
  if (odia.test(text)) return 'or-IN';
  if (urdu.test(text)) return 'ur-IN';

  return null;
}

export function getLanguageName(code: IndianLangCode): string {
  const lang = INDIAN_LANGUAGES.find(l => l.code === code);
  return lang ? lang.native : 'English';
}


