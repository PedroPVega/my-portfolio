import type { Project } from '../types/project'

export const project_list: readonly Project[] = [
  {
    kind: 'Portfolio',
    skills: ['Netlify', 'GitActions', 'React', 'Typescript', 'ESLint'],
    live_url: 'https://ppvf-portfolio.netlify.app',
    source_code: 'https://github.com/PedroPVega/my-portfolio',
    name: 'My web portfolio',
    short_description:
      "My portfolio contains all of the details of my personal projects that couldn't fit in my CV. Made with **React** framework and **Typescript**, deployed with **Netlify**.",
    long_description:
      "My portfolio web is a **Node.js project** I started around November 2026 in order for me to display my education, professional experiences and projects. I chose **Typescript** as programming language because in university I had the pleasure to learn how unreliable Javascript can be, and React seemed to be the most appropriate framework to work in. I setup a **CI workflow with GitHub Actions** that runs vitests, lint and format checks **on every commit to main**. I deployed my portfolio using Netlify's free hosting service.",
    members: '1',
  },
  {
    kind: 'Uni project',
    skills: ['Unity', 'C# (.NET)'],
    live_url: 'https://pedro-pablo-vega.itch.io/neuron2',
    source_code: 'https://github.com/PedroPVega/Neuron2',
    name: 'Neuron2',
    short_description:
      'A game developped in Unity: an interface that allows users to define **multi-layered perceptrons** and **KMeans models**, and to **train them** to **classify handwritten digits** using the MNIST dataset.',
    long_description:
      "**Neuron squared** is a game I developped using the Unity game engine. I made an interface with engine's native canva object, which allows user to choose between **supervised and unsupervised** machine learning algorithms. It lets them **toggle and change hyperparameters**, start training the model, and in the case of the multi-layered perceptron, see the value of cross entropy change in real time. I integrated **Encog**, a C# compatible **machine learning framework** into the Unity project.",
    members: '1',
  },
]
