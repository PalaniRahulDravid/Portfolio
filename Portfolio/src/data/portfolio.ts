import {
  siJavascript,
  siTypescript,
  siPython,
  siHtml5,
  siCss,
  siReact,
  siRedux,
  siTailwindcss,
  siNodedotjs,
  siExpress,
  siMongodb,
  siPostgresql,
  siJsonwebtokens,
  siVercel,
  siGit,
  siGithub,
  siPostman,
  siLeetcode,
} from 'simple-icons'

export const name = 'Palani Rahul Dravid'
export const email = 'rahuldravidpalani2005@gmail.com'
export const mail = 'mailto:' + email
export const locationName = 'Kakinada, Andhra Pradesh, India'
export const resume = '/Palani-Rahul-Dravid-Resume.pdf'
export const roles = [
  ['Full-Stack', 'Developer'],
  ['Software', 'Engineer'],
]
export const bio =
  'I’m Palani Rahul Dravid, a full-stack software engineer based in Kakinada, India. I build tools that help students plan their learning and prepare for placements. I study AI and Data Science, and I work with React, Node.js and Python.'
export const socials = [
  { label: 'GitHub', url: 'https://github.com/PalaniRahulDravid', path: siGithub.path },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/palani-rahul-dravid-a89916292',
    path: 'M2 2h20v20H2z M5 9v10h3V9zM5 6.1a1.55 1.55 0 1 0 3.1 0 1.55 1.55 0 0 0-3.1 0M10 9v10h3v-5.4c0-2.5 3.1-2.5 3.1 0V19H19v-6c0-4.8-4.6-4.8-6-2.8V9z',
  },
  { label: 'LeetCode', url: 'https://leetcode.com/u/palani_rahul_dravid', path: siLeetcode.path },
]
export const services = [
  [
    'Frontend',
    'I build responsive React interfaces with Redux and Tailwind CSS. On InfoVerse, I contributed to four interfaces for students, coordinators, trainers and administrators.',
  ],
  [
    'Backend',
    'I build REST APIs with Node.js, Express and MongoDB. For Trackwise Academy, I implemented authentication with JWT and OAuth 2.0.',
  ],
]
export const career = [
  {
    year: 'Now',
    role: 'B.Tech in Artificial Intelligence and Data Science',
    place: 'Kakinada Institute of Engineering and Technology',
    dates: '2023–present',
    text: 'Alongside my degree, I’ve solved 50+ problems on LeetCode.',
  },
  {
    year: '2026',
    role: 'Junior Developer',
    place: 'K-HUB Innovation Club',
    dates: 'Aug 2025–Apr 2026',
    text: 'I collaborated on the InfoVerse frontend and backend in an Agile team using GitHub.',
  },
  {
    year: '2025',
    role: 'Software Developer Intern',
    place: 'IIIT Hyderabad',
    dates: 'Dec 2025',
    text: 'I diagnosed bugs, added features and improved usability in a Python and React project.',
  },
]
export const projects = [
  {
    name: 'InfoVerse',
    title: 'Placement & Training Management Platform',
    summary:
      'I contributed responsive modules for students, coordinators, trainers and administrators.',
    stack: 'React, Tailwind CSS, Node.js, Express, MongoDB, REST APIs',
    demo: 'https://infoverse-team7-khub.vercel.app/',
    source: 'https://github.com/KadariPavani/2025YearlyProject-Team7',
    offline: true,
  },
  {
    name: 'AI Skill Mentor',
    title: 'Trackwise Academy',
    summary:
      'I built learning roadmaps, an AI doubt solver, placement training and timed practice games.',
    stack: 'React, Tailwind CSS, Express, Node.js, MongoDB, JWT, OAuth 2.0',
    demo: 'https://track-wise-academy.vercel.app/',
    source: 'https://github.com/PalaniRahulDravid/Trackwise-Academy',
  },
]
// Local sample data for the four role views while the team deployment is offline.
export const preview = {
  session: 'Interview practice',
  roles: ['Student', 'Coordinator', 'Trainer', 'Administrator'],
  actions: ['Register', 'Confirm session', 'Mark training complete', 'Publish results'],
  states: [
    'Registration open',
    'Registered',
    'Session confirmed',
    'Training complete',
    'Results published',
  ],
}
const s3 = {
  title: 'Amazon S3',
  hex: '76ba61',
  path: 'M12 1 3 4v16l9 3 9-3V4zm0 2 6 2-6 2-6-2zM5 7l6 2v11l-6-2zm14 0v11l-6 2V9z',
}
export const skills = [
  [
    siJavascript,
    siTypescript,
    siPython,
    siHtml5,
    { ...siCss, title: 'CSS3' },
    siReact,
    siRedux,
    siTailwindcss,
  ],
  [
    siNodedotjs,
    { ...siExpress, hex: 'c2a4ff' },
    siMongodb,
    { ...siPostgresql, title: 'PostgreSQL basics', hex: '6fbee6' },
    { ...siJsonwebtokens, title: 'JWT', hex: 'f857b8' },
    s3,
  ],
  [{ ...siVercel, hex: 'ffffff' }, siGit, { ...siGithub, hex: 'c2a4ff' }, siPostman],
]
