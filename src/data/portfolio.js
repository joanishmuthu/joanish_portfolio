// ─────────────────────────────────────────────────────────────
// Edit this file to make the site yours. Nothing else in /src
// needs to change for basic customization.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Joanish Muthu',
  roles: [
    'developing firmware for enterprise servers',
    'validating hardware at scale',
    'automating what used to be manual',
    'debugging at the hardware/software boundary',
  ],
  tagline:
    'Firmware & Software Engineer with 2.5+ years building automation, validation tooling, and reliable firmware for enterprise server platforms.',
  location: 'Bengaluru, Karnataka',
  email: 'mjoanish@gmail.com',
  phone: '+91 8610711054',
  resumeUrl: '/resume.pdf', // drop your resume PDF into /public, named resume.pdf
  socials: [
    // TODO: paste your real LinkedIn URL here (resume links to a profile named "Joanish Muthu")
    { label: 'LinkedIn', url: 'https://linkedin.com/in/joanish-muthu' },
    // TODO: the resume has a second link (GitHub or personal site) — add its real URL here
    { label: 'GitHub', url: 'https://github.com/yourhandle' },
  ],
  currentlyExploring: 'firmware automation tooling + LLM-assisted validation',
}

export const about = {
  paragraphs: [
    'I\u2019m a Firmware & Software Engineer with 2.5+ years of experience in enterprise server firmware development, automation, and validation. I\u2019m proficient in Python, Java, and Shell scripting, with hands-on experience across firmware validation, hardware bring-up, memory qualification, and system debugging on Linux.',
    'Most of my work sits at the intersection of firmware and tooling \u2014 building automation frameworks and internal web-based tools that make enterprise server qualification faster and more reliable.',
  ],
  facts: [
    { label: 'Based in', value: 'Bengaluru, Karnataka' },
    { label: 'Experience', value: '2.5+ years' },
    { label: 'Focus', value: 'Firmware & automation tooling' },
    { label: 'LeetCode', value: '200+ problems solved' },
  ],
}

// Each skill group gets an accent color, cycling through the palette.
export const skills = [
  {
    category: 'Languages',
    accent: 'raspberry',
    items: ['Python', 'Java', 'Shell', 'Perl'],
  },
  {
    category: 'Firmware',
    accent: 'volt',
    items: ['Firmware Development', 'Firmware Validation', 'Hardware Bring-up', 'Memory Qualification', 'RAS'],
  },
  {
    category: 'Operating Systems',
    accent: 'mint',
    items: ['Linux (RHEL, Ubuntu)', 'Windows Hardware Enterprise Servers', 'OS Installation', 'Hardware Debugging', 'System Diagnostics'],
  },
  {
    category: 'Tools',
    accent: 'gold',
    items: ['Git', 'Bitbucket', 'MongoDB', 'Apache', 'Streamlit', 'tmux'],
  },
]

// Internal tools and frameworks built on the job.
// Each project gets an accent color, cycling through the palette automatically.
export const workProjects = [
  {
    title: 'Qual Toolkit UI',
    description:
      'Led end-to-end development of the qualification toolkit UI at IBM ISDL \u2014 gathering requirements, designing scalable features, and delivering 50+ bug fixes and enhancements that automated qualification workflows and cut manual effort.',
    tags: ['Python', 'Automation', 'Internal tool'],
    repoUrl: '',
    demoUrl: '',
  },
  {
    title: 'Qual Elysium Toolkit',
    description:
      'Owned roughly 70% of this qualification toolkit\u2019s implementation, coordinating code reviews and writing unit tests to keep delivery modular, maintainable, and on schedule.',
    tags: ['Python', 'Streamlit', 'Testing'],
    repoUrl: '',
    demoUrl: '',
  },
  {
    title: 'Firmware Validation Automation Framework',
    description:
      'Designed automation frameworks for firmware validation and memory qualification, streamlining repetitive validation tasks and improving efficiency across enterprise server qualification processes.',
    tags: ['Python', 'Shell', 'Linux (RHEL)'],
    repoUrl: '',
    demoUrl: '',
  },
  {
    title: 'Host Firmware Refactor',
    description:
      'Refactored host firmware by eliminating legacy components and redundant code, improving maintainability, build stability, and long-term sustainability while validating functional correctness through comprehensive regression testing.',
    tags: ['Firmware', 'Regression Testing'],
    repoUrl: '',
    demoUrl: '',
  },
]

// Personal projects — public repos on GitHub.
export const personalProjects = [
  {
    title: 'Multimodal Depression Detection',
    description:
      'A machine learning project exploring depression detection by combining multiple data modalities into a single model pipeline.',
    tags: ['Python', 'Machine Learning'],
    repoUrl: 'https://github.com/joanishmuthu/Multimodal-Depression-Detection',
    demoUrl: '',
  },
  {
    title: 'Bone Fracture Detection App',
    description:
      'An application that uses a machine learning model to detect bone fractures from X-ray images.',
    tags: ['Python', 'Machine Learning'],
    repoUrl: 'https://github.com/joanishmuthu/bone_fracture_detection_app',
    demoUrl: '',
  },
  {
    title: 'Jo Booking',
    description: 'A booking application built as a personal project.',
    tags: ['Web App'],
    repoUrl: 'https://github.com/joanishmuthu/Jo_Booking',
    demoUrl: '',
  },
  {
    title: 'Number Guessing',
    description: 'A simple number guessing game.',
    tags: ['Python'],
    repoUrl: 'https://github.com/joanishmuthu/NumberGuessing',
    demoUrl: '',
  },
]

// Listed most recent first. Order carries meaning here, so numbering is used in the UI.
export const experience = [
  {
    role: 'Firmware Developer',
    org: 'IBM India Systems Development Lab (ISDL)',
    period: 'Jan 2024 — Ongoing',
    bullets: [
      'Led end-to-end development of the Qual Toolkit UI, delivering 50+ bug fixes and enhancements that automated qualification workflows and reduced manual effort.',
      'Owned ~70% of the Qual Elysium Toolkit\u2019s implementation, coordinating code reviews and unit tests for modular, maintainable delivery.',
      'Designed automation frameworks for firmware validation and memory qualification, improving efficiency across enterprise server qualification.',
      'Performed hands-on firmware validation and hardware bring-up, including Linux (RHEL) installation, memory (DIMM) qualification, hardware diagnostics, and pre-release platform validation.',
      'Refactored host firmware, eliminating legacy components and redundant code to improve maintainability, build stability, and long-term sustainability.',
      'Collaborated with firmware, hardware, and validation teams to investigate system-level issues, perform root cause analysis, and deliver reliable firmware within project timelines.',
      'Built internal automation and web-based tools using Python, Java, Shell scripting, and Streamlit to improve developer productivity and validation visibility.',
    ],
  },
  {
    role: 'Product Developer',
    org: 'Temenos India Pvt Ltd',
    period: 'Oct 2021 — Aug 2022',
    bullets: [
      'Developed banking product enhancements and resolved production defects for global banking clients.',
      'Implemented security fixes and new browser functionalities.',
    ],
  },
]

export const education = [
  {
    school: 'PSG College of Technology',
    degree: 'M.E., Computer Science and Engineering',
    period: '2022 — 2024',
    detail: '8.5 CGPA',
  },
  {
    school: 'PSG Institute of Technology and Applied Research',
    degree: 'B.E., Electronics and Communication Engineering',
    period: '2017 — 2021',
    detail: '7.5 CGPA',
  },
]

export const achievements = [
  'IBM Accelerator Award 2025',
  'Solved 200+ LeetCode problems',
  'Published 2 research papers',
  'Delivered 50+ production enhancements with minimal rework',
  'First in National Level Research Conclave 2024',
  'Best Project Award @ M.E. CSE',
]

export const publications = [
  'Type 2 Diabetes Prediction using K Nearest Neighbour Algorithm',
  'A review on sustainable biodiversity challenges and opportunities',
]

export const nav = [
  { id: 'about', label: 'about', accent: 'raspberry' },
  { id: 'skills', label: 'skills', accent: 'volt' },
  { id: 'experience', label: 'experience', accent: 'mint' },
  { id: 'projects', label: 'projects', accent: 'gold' },
  { id: 'education', label: 'education', accent: 'raspberry' },
  { id: 'contact', label: 'contact', accent: 'volt' },
]
