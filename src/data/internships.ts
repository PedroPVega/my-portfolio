import type { Internship } from '../types/internship'

// import { skill_list } from './skills';

// TODO : add rest of internships
export const internship_list: readonly Internship[] = [
  {
    company: 'Atos',
    team: 'Data & IA service',
    short_description:
      'My end-of-studies internship as junior AI engineer. I developed an **agentic orchestrating system** with specialized agent with tools such as **RAGs and API calling functions**. I implemented a **Human-In-The-Loop type architecture** and **MLFLow** as an LLM-inference monitoring tool. I deployed the solution as a Python FastAPI application, in **in a Kubernetes server**.',
    long_description: 'long description',
    dates: '2026 (April - September)',
    city: 'Pessac 33600',
    url: '',
    skills: [],
  },
  {
    company: 'ENSC (Ecole Nationale Supérieure de Cognitique)',
    team: 'Educational team',
    short_description:
      'Second year engineering school internship. Used **User-centered design cycle** principles to define the specifications required for a new website destined for students of **Bordeaux INP**, and **determined the critical use-cases** for user acceptability.',
    long_description: 'long description',
    dates: '2025 (June - August)',
    city: 'Talence 33400',
    url: '',
    skills: [],
  },
  {
    company: 'LIG (Laboratoire Informatique de Grenoble)',
    team: 'IIHM',
    short_description:
      'Entry level field internship in a computer science research lab. Used many electronic components such as : **Arduino cards, Raspberry chips, servomotors and capacity sensors**.',
    long_description: 'long description',
    dates: '2023 (June - July)',
    city: 'Talence 33400',
    url: '',
    skills: [],
  },
]
