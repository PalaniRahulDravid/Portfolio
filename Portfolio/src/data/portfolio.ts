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
export const availability = 'Open to full-time roles and internships'
export const bio =
  'I’m Palani Rahul Dravid, a full-stack developer in Kakinada, India. I build tools that help students plan their studies and prepare for placements. At K-HUB, I worked on InfoVerse across the React frontend and Node.js APIs. During my IIIT Hyderabad internship, I fixed bugs in a Python and React application. I’m studying AI and Data Science at KIET.'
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
    name: 'KIET AI',
    title: 'RAG-based college assistant',
    summary:
      'I built a chatbot that answers student questions using documents uploaded by college staff.',
    stack: 'React, Python, FastAPI, ChromaDB, Gemini, MongoDB',
    image: '/projects/kiet-ai.png',
    alt: 'KIET AI homepage with links to try the assistant and explore its architecture',
    role: 'Full-stack developer · KIET AI',
    story: {
      headline: 'What time does college start?',
      intro:
        'A student might have to search through a whole rulebook to find one line about college timings. I built KIET AI so they can ask the question directly and check where the answer came from.',
      contribution:
        'I built the React interface and the Python API that handles document uploads and student questions.',
      sections: [
        {
          heading: 'Finding the right passage',
          text: 'When staff upload a handbook, the app breaks it into passages and stores their embeddings in ChromaDB. A student can ask when classes start even if the handbook calls it “college timings”. The search matches meaning as well as wording.',
        },
        {
          heading: 'What if the handbook doesn’t say?',
          text: 'I used retrieval-augmented generation (RAG) to give Gemini the relevant passages and show students a citation with the answer. If the search finds no close match, the app skips the call to Gemini and tells the student it couldn’t find an answer in the documents.',
        },
      ],
    },
    source: 'https://github.com/PalaniRahulDravid/COLLEGE-AI-ASSISTANT',
    demo: 'https://college-ai-assistant-lac.vercel.app/',
  },
  {
    name: 'C4GT KIET Hub',
    title: 'Team workspace for our coding club',
    summary:
      'I led the team that built our club’s workspace for assigning tasks and tracking progress.',
    stack: 'React, Tailwind CSS, Node.js, Express, MongoDB',
    image: '/projects/c4gt-kiet-hub.png',
    alt: 'C4GT KIET Hub homepage showing team workspaces, milestone submissions and learning resources',
    role: 'Team lead · Full-stack developer',
    story: {
      headline: 'Who’s working on what?',
      intro:
        'Between classes and learning new skills, our C4GT club members also work on projects together. We needed a way to see who was working on each task and what had changed since the last update.',
      contribution:
        'I led the project and worked on both the frontend and backend. I also made the layouts responsive and debugged issues across the app.',
      sections: [
        {
          heading: 'From an assignment to a pull request',
          text: 'A team lead can assign work to a member and track it against a milestone. The student can share a GitHub pull request, documentation or a live demo so the team can see the work behind the update.',
        },
        {
          heading: 'Keeping the team up to date',
          text: 'We built separate dashboards for students, team leads and administrators. Students can find their tasks and study materials together. As a lead, I can check the team’s progress and review each submission.',
        },
      ],
    },
    source: 'https://github.com/PalaniRahulDravid/C4GT-KIET-HUB',
    demo: 'https://c4gt-team6.vercel.app/',
  },
  {
    name: 'InfoVerse',
    title: 'Placement & Training Management Platform',
    summary:
      'I built calendar notifications, added pagination and made the college portal responsive.',
    stack: 'React, Tailwind CSS, Node.js, Express, MongoDB, REST APIs',
    image: '/projects/infoverse.png',
    alt: 'InfoVerse homepage with KIET placement updates and a login menu',
    role: 'Full-stack contributor · K-HUB Innovation Club',
    story: {
      headline: 'From a trainer’s calendar to the student portal',
      intro:
        'At my college, we call our placement training program for final-year students CRT. Our team built InfoVerse so staff could manage student records by batch, both for students in the program and for those outside it.',
      contribution:
        'I built parts of the interface and made screens responsive for students, trainers, coordinators and administrators.',
      sections: [
        {
          heading: 'How students hear about an event',
          text: 'I built the notification system so students don’t have to keep checking the calendar. When a trainer adds an event, students get a notification in their portal.',
        },
        {
          heading: 'Loading 10 records at a time',
          text: 'I added pagination across InfoVerse to keep the first page light. For a batch of 100 students, the portal loads just the first 10 records. When a staff member clicks Next, it loads records 11 through 20.',
        },
      ],
    },
    source: 'https://github.com/KadariPavani/2025YearlyProject-Team7',
    demo: 'https://infoverse-team7-khub.vercel.app/',
  },
  {
    name: 'Trackwise Academy',
    title: 'AI Skill Mentor',
    summary:
      'Students can plan what to learn, find courses, ask a chatbot for help and play a quick game.',
    stack: 'React, Tailwind CSS, Express, Node.js, MongoDB, JWT, OAuth 2.0',
    image: '/projects/trackwise.png',
    alt: 'AI Skill Mentor homepage showing the learning tools around the Get Started action',
    role: 'Full-stack developer · AI Skill Mentor',
    story: {
      headline: 'One place to study and take a break',
      intro:
        'I noticed students jumping from topic to topic without a clear plan. When they got stuck, they’d switch to another platform for help. Even a quick game meant opening another app. I built Trackwise Academy to cut down on that back and forth.',
      contribution:
        'I worked across the React frontend and Node.js backend. I also built the sign-in flow with JWT and OAuth 2.0.',
      sections: [
        {
          heading: 'What should I learn next?',
          text: 'Students start with a field or course they’re interested in. They can generate a roadmap, search for a course that fits the plan and ask the chatbot about anything they find confusing.',
        },
        {
          heading: 'Why I added a timer',
          text: 'I wanted students to have a way to relax between topics. I added games with a time limit so a short break has a natural stopping point.',
        },
      ],
    },
    demo: 'https://track-wise-academy.vercel.app/',
    source: 'https://github.com/PalaniRahulDravid/Trackwise-Academy',
  },
]
export type Project = (typeof projects)[number]

const s3 = {
  title: 'Amazon S3',
  hex: '76ba61',
  path: 'M12 1 3 4v16l9 3 9-3V4zm0 2 6 2-6 2-6-2zM5 7l6 2v11l-6-2zm14 0v11l-6 2V9z',
}
const rag = {
  title: 'RAG (Basics)',
  hex: '2dd4bf',
  path: 'M4 1h9v6h6v4.5l-1.3-3a1.8 1.8 0 0 0-3.4 0L12 14l-5 2a1.7 1.7 0 0 0 0 3.2L12 21l.4 1H4a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1 4v2h6V5Zm0 5v2h7v-2Zm10-9 4 4h-4Zm1 10c.9 4.4 2 5.5 7 6.5-5 1-6.1 2.1-7 6.5-.9-4.4-2-5.5-7-6.5 5-1 6.1-2.1 7-6.5Z',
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
    rag,
  ],
  [{ ...siVercel, hex: 'ffffff' }, siGit, { ...siGithub, hex: 'c2a4ff' }, siPostman],
]
