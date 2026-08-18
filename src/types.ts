export type QuestionType = 'mcq' | 'short' | 'coding' | 'conceptual';

export interface Question {
  id: string;
  goalId: string;
  type: QuestionType;
  difficulty: number; // 1..5
  prompt: string;
  answer: string;
  explanation: string;
  tags: string[];
  createdAt: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string | null;
  createdAt: string;
}
