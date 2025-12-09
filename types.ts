export enum Dimension {
  System = 'System',       // Compliance vs Reform
  Delegation = 'Delegation', // Instruction vs Sacrifice
  Energy = 'Energy',       // Passion vs Saving
  Speech = 'Speech',       // Indirect vs Direct
  Sensitivity = 'Sensitivity', // Sensitive vs Calm
  Relation = 'Relation',   // Business vs Affectionate
  Expression = 'Expression', // Patience vs Grumbling
  Motivation = 'Motivation' // Value vs Survival
}

export interface QuestionOption {
  text: string;
  value: 0 | 1; // 0 for Left trait, 1 for Right trait
}

export interface Question {
  id: number;
  dimension: Dimension;
  text: string;
  options: [QuestionOption, QuestionOption];
}

export interface MatchInfo {
  code: string;
  adjective: string;
  noun: string;
  reason: string;
  tags: string[]; // e.g. ["개혁형", "희생형", "무심형"]
}

export interface PersonalityType {
  code: string; // Binary string representation (e.g. "12-3")
  adjective: string; // From Group A
  noun: string; // From Group B
  description: string;
  advice: string;
  scores: Record<Dimension, number>; // 0 to 1 normalized score per dimension
  strengths: string[];
  weaknesses: string[];
  bestMatch: MatchInfo;
  worstMatch: MatchInfo;
}

export type ScreenState = 'START' | 'TEST' | 'RESULT' | 'COLLECTION';