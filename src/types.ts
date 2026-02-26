export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  attachments?: Attachment[];
  model?: string;
  showDashboard?: boolean;
}

export interface Attachment {
  id: string;
  type: 'image' | 'document';
  name: string;
  url: string;
  mimeType: string;
}

export interface KnowledgeItem {
  id: number;
  title: string;
  content: string;
  category: string;
}

export type ModelType = 
  | 'sider-fusion' 
  | 'gpt-5-mini' 
  | 'claude-haiku-4.5' 
  | 'gemini-3.0-flash' 
  | 'glm-5' 
  | 'qwen3-max'
  | 'gpt-5.2' 
  | 'gemini-3-pro' 
  | 'claude-sonnet-4.6' 
  | 'grok-4' 
  | 'deepseek-v3.2'
  | 'reasoning';

export type ImageModelType = 
  | 'dall-e-3' 
  | 'midjourney-v6' 
  | 'stable-diffusion-xl' 
  | 'imagen-3' 
  | 'flux-1';

export type ModeType = 'text' | 'image';

export type ThemeType = 'light' | 'dark';
