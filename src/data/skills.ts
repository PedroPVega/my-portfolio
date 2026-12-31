import type { Skill } from '../types/skill'

export const skill_list: readonly Skill[] = [
  // Programming languages
  {
    name: 'Python',
    kind: 'language',
    brand_color: '#3776AB',
  },
  {
    name: 'C# (.NET)',
    kind: 'language',
    brand_color: '#512BD4',
  },
  {
    name: 'Java (Maven)',
    kind: 'language',
    brand_color: '#C71A36',
  },
  {
    name: 'Typescript',
    kind: 'language',
    brand_color: '#3178C6',
  },
  // Infrastructure skills
  {
    name: 'Docker',
    kind: 'infrastructure',
    brand_color: '#6172FF',
  },
  {
    name: 'Kubernetes',
    kind: 'infrastructure',
    brand_color: '#326CE5',
  },
  {
    name: 'Netlify',
    kind: 'infrastructure',
    brand_color: '#000000',
  },
  // Python frameworks
  {
    name: 'Pytest',
    kind: 'framework',
    brand_color: '#0A9EDC',
  },
  {
    name: 'FastAPI',
    kind: 'framework',
    brand_color: '#009688',
  },
  {
    name: 'Langgraph',
    kind: 'framework',
    brand_color: '#7FC8FF',
  },
  {
    name: 'Pytorch',
    kind: 'framework',
    brand_color: '#EE4C2C',
  },
  {
    name: 'Scikit',
    kind: 'framework',
    brand_color: '#F7931E',
  },
  // Databases
  {
    name: 'Milvus',
    kind: 'database',
    brand_color: '#00A1EA',
  },
  {
    name: 'PostgreSQL',
    kind: 'database',
    brand_color: '#4169E1',
  },
  // Automation tools
  {
    name: 'GitActions',
    kind: 'tool',
    brand_color: '#2088FF',
  },
  {
    name: 'Argo workflows',
    kind: 'tool',
    brand_color: '#EF7B4D',
  },
  // Observability and monitoring tools
  {
    name: 'MLFlow',
    kind: 'observability',
    brand_color: '#0194E2',
  },
  {
    name: 'Grafana',
    kind: 'observability',
    brand_color: '#F46800',
  },
  // Other skills
  {
    name: 'React',
    kind: 'front-end',
    brand_color: '#61DAFB',
  },
  {
    name: 'ESLint',
    kind: 'other',
    brand_color: '#4B32C3',
  },
  {
    name: 'MatLab',
    kind: 'signal-processing',
    brand_color: '#F46800',
  },
  {
    name: 'Unity',
    kind: 'other',
    brand_color: '#000000',
  },
  {
    name: 'Arduino',
    kind: 'other',
    brand_color: '#00878F',
  },
  {
    name: 'LaTeX',
    kind: 'other',
    brand_color: '#008080',
  },
  {
    name: 'User-centered design',
    kind: 'other',
    brand_color: '#540505',
  },
  {
    name: 'DaVinci Resolve',
    kind: 'other',
    brand_color: '#233A51',
  },
] as const satisfies readonly Skill[]
