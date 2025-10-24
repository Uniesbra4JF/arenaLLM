export interface LLMResult {
  id: string;
  name: string;
  score: string; // Using string to easily bind to input value
  match: string; // Description of the match/test
}

export interface Day {
  id: string;
  title: string;
  date: string;
  llms: LLMResult[];
  isExpanded: boolean;
}

export interface ManagedLLM {
  id: string;
  name: string;
  logo: string; // base64 encoded image
}
