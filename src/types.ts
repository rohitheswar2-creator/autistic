export interface Answer {
  questionId: number;
  value: number;
  label: string;
  color: string;
}

export interface Question {
  id: number;
  title: string;
  description: string;
  options: {
    id: string;
    label: string;
    value: number;
    color: 'accent' | 'primary' | 'secondary';
  }[];
}

export interface AssessmentData {
  answers: Answer[];
  questions: Question[];
  totalScore: number;
  riskLevel: 'low' | 'moderate' | 'high';
}

export interface RiskInsights {
  level: 'low' | 'moderate' | 'high';
  title: string;
  description: string;
  recommendations: string[];
  color: string;
}