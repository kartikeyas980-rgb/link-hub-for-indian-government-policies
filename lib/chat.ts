export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export function getChatResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('scheme') || lower.includes('yojana')) {
    return 'You can explore government schemes in the Schemes section. We have schemes related to education, health, agriculture, and more. Use the navigation buttons on the home page to browse.';
  }
  if (lower.includes('job') || lower.includes('recruitment') || lower.includes('vacancy')) {
    return 'Check out the Jobs section for the latest government job listings. We have positions across education, health, agriculture, and other sectors.';
  }
  if (lower.includes('education') || lower.includes('scholarship') || lower.includes('student') || lower.includes('college')) {
    return 'The Education section includes scholarships, fellowships, and teaching job opportunities from various government departments.';
  }
  if (lower.includes('health') || lower.includes('hospital') || lower.includes('medical') || lower.includes('doctor') || lower.includes('disease')) {
    return 'The Health section covers health schemes like Ayushman Bharat, NHM programs, and health job vacancies across AIIMS, ICMR, and more.';
  }
  if (lower.includes('agriculture') || lower.includes('farm') || lower.includes('kisan') || lower.includes('crop') || lower.includes('soil')) {
    return 'The Agriculture section has schemes like PM-KISAN, PMFBY, Soil Health Card, and agriculture job openings through ICAR, NABARD, and state departments.';
  }
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    return 'Hello! I am your Government Resources Assistant. I can help you find relevant government schemes and jobs. What are you looking for today?';
  }
  if (lower.includes('eligibility') || lower.includes('eligible')) {
    return 'Each scheme and job has specific eligibility criteria. You can find detailed eligibility information by clicking on any resource card in the listings.';
  }
  if (lower.includes('deadline') || lower.includes('last date') || lower.includes('apply')) {
    return 'Application deadlines are listed on each resource card. Make sure to check the deadline dates and apply well in advance.';
  }
  if (lower.includes('salary') || lower.includes('grant') || lower.includes('stipend') || lower.includes('pension')) {
    return 'Salary and grant details are mentioned on each resource card. Schemes typically provide financial assistance or subsidies, while jobs list the pay scale.';
  }
  if (lower.includes('admin') || lower.includes('accuracy') || lower.includes('model')) {
    return 'The Admin page shows model analytics, classification accuracy, and training statistics. Navigate there to see how our AI classifier performs.';
  }
  if (lower.includes('thank')) {
    return 'You\'re welcome! If you need further assistance, feel free to ask. Happy exploring!';
  }
  return 'I can help you find government schemes and jobs. Try asking about specific categories like education, health, agriculture, or mention a scheme or job name. You can also ask about eligibility, deadlines, or salary details.';
}

export function speakText(text: string): Promise<void> {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) {
      resolve();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    utterance.rate = 0.9;
    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();
    speechSynthesis.speak(utterance);
  });
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition: new () => SpeechRecognitionInstance;
  }
}

export interface SpeechRecognitionInstance extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: { results: SpeechRecognitionResultList }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}
