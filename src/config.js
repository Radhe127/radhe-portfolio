const githubBase = 'https://github.com/Radhe127';
const contactEmail = 'radheverma569@outlook.com';
const ogImage = (repo) => `https://opengraph.githubassets.com/1/Radhe127/${repo}`;

export const config = {
  developer: {
    name: 'Radheshyam',
    fullName: 'Radheshyam Verma',
    title: 'Full-stack Java & Applied AI Developer',
    description:
      'I build Spring Boot APIs, React applications, and LLM features that solve practical problems, from research chat to technical interview practice.',
    location: 'Kushinagar, India',
    availability: 'Open to software engineering internships and project collaborations.',
    education: 'B.Tech in Computer Science Engineering • United Institute of Technology, Prayagraj'
  },

  social: {
    github: 'Radhe127',
    githubUrl: githubBase,
    email: contactEmail,
    linkedin: 'radheshyam-verma',
    linkedinUrl: 'https://www.linkedin.com/in/radheshyam-verma',
    location: 'Kushinagar, India'
  },

  about: {
    title: 'About Me',
    description: `I’m a Computer Science Engineering student at United Institute of Technology, Prayagraj. I build applications that connect Java and Spring Boot backends with React interfaces.

I’m most interested in the decisions that make these apps work end to end: how to model data, how to protect an API, and where an LLM can help users complete a task.`,
    highlights: [
      'Java and Spring Boot APIs with Spring Security and JPA',
      'Conversational AI and interview feedback using NVIDIA-hosted models',
      'React interfaces for chat, interviews, and interactive visualizations',
      'Python classification workflows evaluated on held-out data'
    ],
    focusAreas: ['Java & Spring Boot', 'React', 'Applied AI', 'SQL & APIs']
  },

  skills: {
    languages: ['Java', 'JavaScript', 'Python', 'C', 'HTML', 'CSS'],
    frameworks: ['Spring Boot', 'React', 'Hibernate', 'Express.js'],
    databases: ['MySQL', 'PostgreSQL', 'MongoDB'],
    tools: ['Git', 'GitHub', 'Postman', 'AWS EC2'],
    mlTools: ['Spring AI', 'NVIDIA NIM', 'Scikit-learn', 'Pandas', 'NLP'],
    currentlyLearning: ['Retrieval-augmented generation', 'System design', 'API design']
  },

  experiences: [
    {
      position: 'Data Science Intern',
      company: 'Codveda Technologies',
      description: 'Built a sentiment classifier for tweet-style text as part of my data science internship.',
      achievements: [
        'Mapped sentiment labels into positive, neutral, and negative classes.',
        'Evaluated a logistic regression model on 147 held-out records using a classification report and confusion matrix.'
      ],
      technologies: ['Python', 'Pandas', 'Scikit-learn', 'TF-IDF']
    },
    {
      position: 'Full-stack Java & Applied AI',
      company: 'Independent projects',
      description: 'Built web applications that connect React interfaces to Java and Spring Boot APIs.',
      achievements: [
        'Integrated NVIDIA NIM with Spring AI and persisted chat history in PostgreSQL.',
        'Used Spring Security and JWT to enforce access rules in the Land Registry project.'
      ],
      technologies: ['Java', 'Spring Boot', 'Spring AI', 'React', 'PostgreSQL']
    },
    {
      position: 'B.Tech in Computer Science Engineering',
      company: 'United Institute of Technology, Prayagraj',
      period: 'Ongoing',
      description: 'Studying data structures, algorithms, databases, and software engineering.',
      achievements: [],
      technologies: []
    }
  ],

  projects: [
    {
      id: 'research-assistant',
      title: 'Agentic RAG Research Assistant',
      category: 'Applied AI',
      description: 'A conversational research assistant with a React interface and a Spring Boot backend deployed on AWS EC2.',
      implementation: 'Spring AI calls NVIDIA NIM for inference. JWT protects user chat sessions, and Supabase Postgres stores conversation history.',
      technologies: ['Java', 'Spring Boot', 'Spring AI', 'NVIDIA NIM', 'PostgreSQL', 'AWS EC2'],
      github: `${githubBase}/Agentic-RAG-Research-Assistant`,
      demo: 'https://chat-bot-tawny-rho.vercel.app',
      leading: true,
      question: 'How is the Research Assistant built?'
    },
    {
      id: 'ai-interview',
      title: 'AI Interview Evaluation Platform',
      category: 'Applied AI',
      description: 'An interview practice platform that turns a candidate’s resume into a personalized technical interview and final scorecard.',
      implementation: 'Express extracts resume text and stores sessions in MongoDB. NVIDIA models generate questions, score answers, and produce feedback.',
      technologies: ['React', 'Express', 'MongoDB', 'JWT', 'NVIDIA Build API'],
      github: `${githubBase}/AI-Based-Intelligent-Interview-Evaluation`,
      demo: 'https://ai-based-intelligent-interview-eval.vercel.app',
      image: ogImage('AI-Based-Intelligent-Interview-Evaluation'),
      question: 'How does the interview platform evaluate answers?'
    },
    {
      id: 'land-registry',
      title: 'Land Registry',
      category: 'Backend Engineering',
      description: 'A registry for recording properties, verifying ownership, and preserving a history of transfers.',
      implementation: 'Spring Boot REST APIs use PostgreSQL and JPA for the ownership model. Spring Security and JWT enforce role-based access.',
      technologies: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'JPA'],
      github: `${githubBase}/Land-Registry`,
      image: ogImage('Land-Registry'),
      question: 'How does Land Registry handle ownership transfers?'
    },
    {
      id: 'sentiment-analysis',
      title: 'Social Media Sentiment Analysis',
      category: 'Machine Learning',
      description: 'A Codveda data science internship project that classifies social media posts as positive, neutral, or negative.',
      implementation: 'A TF-IDF and logistic regression pipeline reached 79% accuracy on a held-out set of 147 records.',
      technologies: ['Python', 'Scikit-learn', 'TF-IDF', 'Logistic Regression'],
      github: `${githubBase}/Sentiment-Analysis-on-Social-Media-Text-NLP-`,
      image: ogImage('Sentiment-Analysis-on-Social-Media-Text-NLP-'),
      question: 'How was the sentiment model evaluated?'
    },
    {
      id: 'sorting-visualizer',
      title: 'Sorting Visualizer',
      category: 'Backend Engineering',
      description: 'An interactive tool for exploring how sorting algorithms rearrange data.',
      implementation: 'A React frontend visualizes sorting behavior with a Java and Spring Boot backend.',
      technologies: ['React', 'Spring Boot', 'Java'],
      github: `${githubBase}/Sorting-Visualizer`,
      demo: 'https://sorting-visualizer-vert-five.vercel.app/',
      image: ogImage('Sorting-Visualizer')
    },
    {
      id: 'job-app',
      title: 'Job App',
      category: 'Backend Engineering',
      description: 'A Spring Boot application for browsing and managing job posts.',
      technologies: ['Java', 'Spring Boot', 'REST APIs'],
      github: `${githubBase}/Job-App`,
      demo: 'https://radhe127.github.io/Job-App/',
      image: ogImage('Job-App')
    }
  ],

  contact: {
    email: contactEmail,
    resumeRequest: `mailto:${contactEmail}?subject=Resume%20request`,
    github: githubBase,
    linkedin: 'https://www.linkedin.com/in/radheshyam-verma',
    message:
      'I’d like to hear about software engineering internships and collaborations involving Java backends, React, or applied AI.'
  }
};
