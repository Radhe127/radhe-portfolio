import { config } from './config.js';

export const profilePrompts = [
  'Who is Radheshyam Verma?',
  'What technologies does he use?',
  'How can I contact him?'
];

const projectTopics = {
  'research-assistant': /\b(rag|research assistant|chatbot|nvidia nim|chat history)\b/,
  'ai-interview': /\b(interview|interviews|scorecard)\b/,
  'land-registry': /\b(land registry|ownership|property transfer)\b/,
  'sentiment-analysis': /\b(sentiment|tf-idf|logistic regression)\b/,
  'sorting-visualizer': /\b(sorting|visualizer)\b/,
  'job-app': /\b(job app|job posts|job postings)\b/
};

const topics = [
  {
    pattern: /\b(contact|email|e-mail|reach|linkedin|connect|hire|available|availability|collaborate)\b/,
    reply: () => ({
      answer: `${config.developer.availability} You can email ${config.contact.email} or reach him on LinkedIn.`,
      links: [
        { label: 'Email Radheshyam', href: `mailto:${config.contact.email}` },
        { label: 'LinkedIn', href: config.contact.linkedin }
      ]
    })
  },
  {
    pattern: /\b(resume|cv)\b/,
    reply: () => ({
      answer: 'You can request a copy of the software engineering résumé by email.',
      links: [{ label: 'Request résumé by email', href: config.contact.resumeRequest }]
    })
  },
  {
    pattern: /\b(education|college|degree|study|studying|student|university|graduate)\b/,
    reply: () => ({
      answer: `Radheshyam is pursuing a ${config.developer.education.replace(' • ', ' at ')}.`,
      links: [{ label: 'Experience & education', href: '#experience' }]
    })
  },
  {
    pattern: /\b(experience|intern|internship|codveda)\b/,
    reply: () => ({
      answer: config.experiences.slice(0, 2)
        .map(({ position, company, description }) => `${position} · ${company}\n${description}`)
        .join('\n\n'),
      links: [{ label: 'Experience & education', href: '#experience' }]
    })
  },
  {
    pattern: /\b(technologies|technology|skills|stack|languages|frameworks|java|spring boot|react|python|database|sql)\b/,
    reply: () => ({
      answer: `His work centers on ${config.about.focusAreas.join(', ')}. The portfolio includes REST APIs, React interfaces, and AI features backed by NVIDIA models.`,
      links: [{ label: 'Skills & technologies', href: '#skills' }]
    })
  },
  {
    pattern: /\b(projects|built|builds|github|repositories|portfolio)\b/,
    reply: () => ({
      answer: `Selected projects include ${config.projects.slice(0, 3).map(({ title }) => title).join(', ')}.`,
      links: [{ label: 'Selected projects', href: '#projects' }, { label: 'GitHub profile', href: config.contact.github }]
    })
  },
  {
    pattern: /\b(radheshyam|verma|bio|background|profile|location|based)\b|\bwho is (he|this|the developer)\b/,
    reply: () => ({
      answer: `${config.developer.fullName} is a full-stack Java and applied AI developer based in ${config.developer.location}. He builds Spring Boot APIs, React applications, and AI features for research and interview practice.`,
      links: [{ label: 'About Radheshyam', href: '#about' }]
    })
  }
];

function findProjects(question) {
  return config.projects.filter(({ id }) => projectTopics[id]?.test(question));
}

export function answerFromPortfolio(question, previousQuestion) {
  const query = question.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const projects = findProjects(query);
  if (projects.length === 0 && previousQuestion && /\b(it|that project|this project)\b/.test(query)) {
    projects.push(...findProjects(previousQuestion.toLowerCase()));
  }

  if (projects.length > 0) {
    return {
      answer: projects.map(({ title, implementation }) => `${title}\n${implementation}`).join('\n\n'),
      links: projects.map(({ title, github }) => ({ label: title, href: github }))
    };
  }

  const topic = topics.find(({ pattern }) => pattern.test(query));
  return topic ? topic.reply() : {
    answer: 'I can look up Radheshyam’s background, skills, experience, résumé, contact details, and listed projects. Try asking about one of those topics.',
    links: [{ label: 'About Radheshyam', href: '#about' }, { label: 'Selected projects', href: '#projects' }]
  };
}
