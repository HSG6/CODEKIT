export type Locale = 'en' | 'ar';
export type ToolCategory =
  'code' | 'github' | 'packages' | 'apis' | 'security' | 'design' | 'ai' | 'extensions' | 'workspace' | 'opensource';

export interface ToolDefinition {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  category: ToolCategory;
  icon: string;
  route: string;
  tags: string[];
  local?: boolean;
  featured?: boolean;
  updated?: string;
}

export interface ApiSource {
  provider: string;
  documentation: string;
  endpoint: string;
  authentication: string;
  rateLimits: string;
  freshness: string;
  attribution: string;
}

export interface ApiResult<T> {
  data: T;
  source: string;
  updatedAt: string;
}
