import type { Project } from '../types/project'

export const project_list: readonly Project[] = [
  {
    kind: 'portfolio',
    skills: ['Netlify', 'GitActions', 'React', 'Typescript', 'ESLint'],
    live_url: 'https://ppvf-portfolio.netlify.app',
    source_code: 'https://github.com/PedroPVega/my-portfolio',
    name: 'My web portfolio',
    short_description:
      "My portfolio contains all of the details of my personal projects that couldn't fit in my CV. Made with **React** framework and **Typescript**, deployed with **Netlify**.",
    long_description: 'string',
    members: 1,
  },
  {
    kind: 'uni project',
    skills: ['Unity', 'C#'],
    live_url: 'https://pedro-pablo-vega.itch.io/neuron2',
    source_code: 'https://github.com/PedroPVega/Neuron2',
    name: 'Neuron2',
    short_description:
      'A game developped in Unity: an interface that allows users to create multi-layered perceptrons and KMeans models, and to train them to classify handwritten digits using the MNIST dataset.',
    long_description: '',
    members: 1,
  },
]
