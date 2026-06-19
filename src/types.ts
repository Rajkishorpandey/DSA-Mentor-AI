export interface SchemaColumn {
  name: string;
  type: string;
  constraint?: string;
  description: string;
}

export interface SchemaIndex {
  name: string;
  columns: string[];
  type: string;
}

export interface SchemaRelation {
  fromColumn: string;
  toTable: string;
  toColumn: string;
  relationshipType: '1-to-1' | '1-to-N' | 'N-to-1' | 'M-to-N';
}

export interface DatabaseTable {
  name: string;
  description: string;
  columns: SchemaColumn[];
  indexes?: SchemaIndex[];
  relations?: SchemaRelation[];
}

export interface FolderNode {
  name: string;
  type: 'dir' | 'file';
  description?: string;
  children?: FolderNode[];
}

export interface ApiEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  path: string;
  summary: string;
  description: string;
  headers?: { key: string; value: string; required: boolean; desc: string }[];
  queryParams?: { name: string; type: string; required: boolean; desc: string }[];
  requestBody?: string; // Pretty formatted JSON or none
  responseBody: string; // Pretty formatted JSON
}

export interface ApiGroup {
  name: string;
  description: string;
  endpoints: ApiEndpoint[];
}

export interface ArchitecturalComponent {
  id: string;
  name: string;
  category: 'client' | 'gateway' | 'app' | 'security' | 'storage' | 'ai';
  technologies: string[];
  description: string;
  responsibilities: string[];
  connections: { targets: string[]; description: string }[];
}

export interface ModuleDetail {
  id: string;
  title: string;
  iconName: string;
  summary: string;
  keyFeatures: string[];
  securityControls: string[];
  javaImplementationDetails: string[];
  reactImplementationDetails: string[];
}

export interface FlowStep {
  stepNumber: number;
  actor: string;
  title: string;
  description: string;
  apiTriggered?: string;
  backendAction: string;
  uiStateTransition: string;
}

export interface Problem {
  id: string;
  title: string;
  category: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  description: string;
  starterBoilerplate: Record<string, string>; // language-specific starters
  exampleInputs: { input: string; output: string; explanation?: string }[];
  timeComplexity: string;
  spaceComplexity: string;
  unlockedAtPercent?: number; // path unlock metric
}

export interface ProblemSubmission {
  problemId: string;
  language: string;
  code: string;
  status: 'ACCEPTED' | 'WRONG_ANSWER' | 'COMPILE_ERROR';
  accuracy: number;
  submittedAt: string;
}

