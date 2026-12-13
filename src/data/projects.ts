export interface Project {
  title: string;
  year: string;
  category: 'physics' | 'systems' | 'tooling';
  summary: string;
  tags: string[];
  repo?: string;
  writeup?: string;
  featured?: boolean;
}

export const projects: Project[] = [];
