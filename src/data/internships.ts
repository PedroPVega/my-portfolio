import type { Internship } from '../types/internship'

export const internship_list: readonly Internship[] = [
  {
    company: 'Atos, France',
    team: 'Data & IA',
    short_description:
      'My end-of-studies internship as junior AI engineer. I developed an **agentic orchestrating system** with specialized agent with tools such as **RAGs and API calling functions**. I implemented a **Human-In-The-Loop type architecture** and **MLFLow** as an LLM-inference monitoring tool. I deployed the solution as a Python FastAPI application, in **in a Kubernetes server**.',
    long_description:
      "I developed **an agentic orchestrating system** with 3 specialized agents. This solution was destined to be deployed for an internal platform. The tools I developed vary between **API endpoints**, and ressource-fetching from GitHub. An agent was specialized with a **RAG** tool. The RAG architecture was built with **Milvus as a vectorDB** and **SeaweedFS as S3**. I designed and ran a **benchmark** (following Hugging Face's RAG Cookbook), which allowed me to **measure the RAG's accuracy** with LLM-as-a-judge. The **guardrail** solution I decided to implement was a **Human-In-The-Loop architecture** around the orchestrator's harness, to let users interrupt the workflows whenever critical tools were being called by the agent (**langgraph's framework** allowed for fine-grained control). For monitoring purposes, I used **MLFlow for inference tracking**. The **deployment strategy** involved runnig **GitActions CI/CD workflows**, which allowed image building. A **kubernetes cluster** fetched these images to deploy the solution in production. Lastly, I used **Lens for cluster managing and monitoring**.",
    dates: '2026 (April - September)',
    city: 'Pessac site',
    url: '',
    skills: [
      'Python',
      'Docker',
      'Kubernetes',
      'Pytest',
      'FastAPI',
      'Langgraph',
      'Milvus',
      'PostgreSQL',
      'GitActions',
      'Argo workflows',
      'MLFlow',
      'Grafana',
    ],
  },
  {
    company: 'ENSC (Ecole Nationale Supérieure de Cognitique)',
    team: 'Educational team',
    short_description:
      'Second year engineering school internship. Used **User-centered design cycle** principles to define the specifications required for a new website destined for students of **Bordeaux INP**, and **determined the critical use-cases** for user acceptability.',
    long_description:
      "During my second year internship, I used **user-centered design** principles to create a specifications guide for a portfolio creating platform destined for students of Bordeaux INP.  During this project, I collaborated with many of the concerned parties: University teachers, the Universities IT security department, students and alumni. The tasks conducted were a **requirements analysis**, and formalization of the **statement of work/specification's guide** to **ensure acceptability** from the students and teachers (the target audience). Among the strategies I used to analyse the user's needs were **interviews and large-scale surveys**. I also analysed the **state of the art** solutions already on the market. In order to determine the **critical use-cases** and **main concerns** of the platform, I used python to normalize, analyse and summarize the interview's and survey's responses: **pandas** to modelize, **scikit** to analyse, **seaborn** to visualize.",
    dates: '2025 (June - August)',
    city: 'Talence',
    url: '',
    skills: ['Python', 'Scikit', 'User-centered design', 'DaVinci Resolve'],
  },
  {
    company: 'LIG (Laboratoire Informatique de Grenoble)',
    team: 'IIHM',
    short_description:
      'Entry level field internship in a computer science research lab. Used many electronic components such as : **Arduino cards, Raspberry chips, servomotors and capacity sensors**.',
    long_description:
      'During my second year of preparatory school (prepa), I had my first entry-level internship in a **computer science laboratory**. I got to use many electronic components, such as an **Arduino UNO card** and a **raspberry chip**. With those, and knowing how to **code in Arduino language**, I got to program **finger-slide sensors** by measuring voltage over time on a copper film: as my finger moved up the copper film, voltage changed, and using this measure, I could infer where in the film the finger was. I ended up making a **prototype for a research thesis** being done on the laboratory.',
    dates: '2023 (June - July)',
    city: 'Grenoble',
    url: '',
    skills: ['Arduino', 'LaTeX'],
  },
]
