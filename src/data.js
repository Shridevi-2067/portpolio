// ═══════════════════════════════════════════════════════════
// PORTFOLIO DATA — Edit this file to update all content
// ═══════════════════════════════════════════════════════════

export const personal = {
  name: 'Shridevi Krishna Badiger',
  firstName: 'Shridevi Krishna',
  lastName: 'Badiger',
  role: 'Computer Science Engineering Student',
  tagline: 'Aspiring Software Developer',
  email: 'shridevibadiger725@gmail.com',
  github: 'https://github.com/Shridevi-2067',
  linkedin: '#', // Replace with your LinkedIn URL when ready
  location: 'Belagavi, Karnataka, India',
  languages: ['English', 'Kannada', 'Hindi'],
  about: [
    'Hi! I\'m Shridevi Krishna Badiger, a Computer Science and Engineering undergraduate at P.E.S. Institute of Technology and Management, Shivamogga. I am driven by a genuine enthusiasm for technology and a passion for building software that creates meaningful impact.',
    'With a strong academic record — CGPA of 9.11/10 — I combine classroom learning with hands-on project work. I believe excellent software is born from deeply understanding the problem, writing clean and readable code, and working collaboratively with a team.',
    'I actively explore software development, data structures and algorithms, and web technologies. Hackathons excite me because they challenge me to think creatively, work under pressure, and collaborate with talented peers. I am committed to continuous learning and growing with every challenge I take on.',
  ],
  heroIntro: 'A Computer Science Engineering student passionate about programming, software development, technology and problem-solving — building real-world solutions through innovation and clean code.',
  resumeFile: '/Shridevi_Krishna_Badiger_Resume.pdf',
  profilePhoto: '/profile.jpg', // Replace with your actual photo in /public folder
}

export const education = [
  {
    id: 1,
    degree: 'Bachelor of Engineering – Computer Science & Engineering',
    institution: 'P.E.S. Institute of Technology and Management',
    location: 'Shivamogga, Karnataka, India',
    period: '2025 – 2029',
    status: 'Ongoing',
    cgpa: '9.11 / 10',
    year: '2nd Year',
  },
  {
    id: 2,
    degree: 'Pre-University Course (PUC) – Science Stream',
    institution: '[Your PUC College Name]', // Update this
    location: 'Karnataka, India',
    period: '2023 – 2025',
    status: 'Completed',
    percentage: '85%',
  },
  {
    id: 3,
    degree: 'SSLC – 10th Standard',
    institution: '[Your School Name]', // Update this
    location: 'Karnataka, India',
    period: '2022 – 2023',
    status: 'Completed',
    percentage: '97.12%',
  },
]

export const skills = [
  {
    id: 1,
    category: 'Programming Languages',
    icon: 'Code2',
    items: [
      { name: 'C', level: 'Intermediate' },
      { name: 'C++', level: 'Intermediate' },
      { name: 'Python', level: 'Intermediate' },
      { name: 'Java', level: 'Beginner' },
      // Add more languages here
    ],
  },
  {
    id: 2,
    category: 'Frontend Development',
    icon: 'Layout',
    items: [
      { name: 'HTML5', level: 'Intermediate' },
      { name: 'CSS3', level: 'Intermediate' },
      { name: 'JavaScript', level: 'Beginner' },
      // Add: React, Tailwind CSS, etc. as you learn them
    ],
  },
  {
    id: 3,
    category: 'Backend Development',
    icon: 'Server',
    items: [
      // Add: Node.js, Express, Django, etc. as you learn them
      { name: '[Add Backend Skills]', level: 'Placeholder' },
    ],
  },
  {
    id: 4,
    category: 'Database',
    icon: 'Database',
    items: [
      { name: 'MySQL', level: 'Beginner' },
      // Add more databases here
    ],
  },
  {
    id: 5,
    category: 'Developer Tools',
    icon: 'Wrench',
    items: [
      { name: 'Git', level: 'Intermediate' },
      { name: 'GitHub', level: 'Intermediate' },
      { name: 'VS Code', level: 'Intermediate' },
      // Add more tools here
    ],
  },
]

export const projects = [
  // ── TEMPLATE: Copy this block to add a real project ──────
  // {
  //   id: 1,
  //   title: 'Your Project Name',
  //   description: 'A concise description of what this project does, the problem it solves, and what you learned building it.',
  //   tech: ['Technology 1', 'Technology 2', 'Technology 3'],
  //   github: 'https://github.com/Shridevi-2067/repo-name',
  //   live: 'https://your-live-demo.com',
  //   status: 'completed', // 'completed' | 'in-progress'
  // },
  {
    id: 'p1',
    title: 'Project Title – Coming Soon',
    description: 'I am currently working on projects to showcase here. Each card will include the project name, description, technologies used, and links to the GitHub repository and live demo.',
    tech: ['Technology 1', 'Technology 2'],
    github: 'https://github.com/Shridevi-2067',
    live: '#',
    status: 'placeholder',
  },
  {
    id: 'p2',
    title: 'More Projects – In Progress',
    description: 'As I complete coursework, hackathons and personal experiments, more projects will appear here. Visit my GitHub to follow my latest work.',
    tech: ['Stay Tuned'],
    github: 'https://github.com/Shridevi-2067',
    live: '#',
    status: 'placeholder',
  },
]

export const achievements = {
  hackathons: [
    {
      id: 'h1',
      title: 'Smart India Hackathon (SIH)',
      level: 'National Level',
      description: 'Participated in the national-level Smart India Hackathon — one of India\'s largest innovation competitions. Collaborated with a team to propose and prototype a software solution for a real government problem statement.',
      color: 'purple',
    },
    {
      id: 'h2',
      title: 'College-Level Hackathon',
      level: 'College Level',
      description: 'Competed in a college-level hackathon at PESITM, working in a team to build a functional prototype within a time-constrained environment, strengthening teamwork and rapid problem-solving skills.',
      color: 'blue',
    },
  ],
  academic: [
    {
      id: 'a1',
      title: 'Outstanding Academic Performance',
      badge: 'CGPA 9.11',
      description: 'Maintaining a CGPA of 9.11/10 in B.E. Computer Science & Engineering, demonstrating consistent academic excellence and dedication.',
      color: 'yellow',
    },
    {
      id: 'a2',
      title: 'SSLC Distinction',
      badge: '97.12%',
      description: 'Scored 97.12% in SSLC examinations, reflecting strong foundational knowledge and academic discipline from an early stage.',
      color: 'yellow',
    },
  ],
  certificates: [
    // Add your certificates/workshops here:
    // {
    //   id: 'c1',
    //   title: 'Certificate Name',
    //   issuer: 'Platform / Organisation',
    //   date: 'Month Year',
    //   link: 'https://certificate-link.com',
    // },
  ],
}
