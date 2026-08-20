// types/plant-health.ts
export interface DiseaseInfo {
    name: string;
    type: 'fungal' | 'bacterial' | 'viral' | 'pest' | 'nutrient' | 'environmental';
    description: string;
    symptoms: string[];
    spread: string;
  }
  
  export interface TreatmentOption {
    product: string;
    dosage: string;
    application: string;
    frequency: string;
    safety: string;
  }
  
  export interface PlantAnalysis {
    diagnosis: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    confidence: string;
    possibleDiseases: DiseaseInfo[];
    possibleCauses: string[];
    immediateTreatment: {
      chemicalOptions: TreatmentOption[];
      organicOptions: TreatmentOption[];
    };
    stepByStepTreatment: string[];
    recoveryTimeline: string;
    preventiveMeasures: string[];
    emergencyActions: string[];
    whenToConsultExpert: string;
    costEstimate: string;
    successRate: string;
    additionalNotes: string;
  }
  
  export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
    error?: boolean;
    structuredData?: PlantAnalysis;
  }
  
  export interface ProblemContext {
    cropType: string;
    problemType: string;
    severity: string;
    location: string;
  }