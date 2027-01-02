// Content for the About, Projects, Experience and Contact sections.
// Site-wide details (name, email, social links) stay in content.js.
// Replace everything marked TODO or in [brackets] with your own details.

export const about = {
  // TODO: replace /public/images/profile.jpg with your photo (e.g. profile.webp), then update src, width and height.
  photo: { src: '/images/mensah.jpeg', alt: 'Portrait of Caleb Mawuli Mensah', width: 800, height: 1000 },
  paragraphs: [
    "Caleb Mawuli Mensah is a Mathematical Physics graduate and a second-year MPhil Computer Science student with a strong interdisciplinary interest in aerospace and propulsion engineering. His academic background in Mathematics, specializing in Mathematical Physics, provides him with a solid foundation in applied mathematics, physical modelling, computational analysis, and the fundamental principles governing physical systems.",  
    'Currently, his MPhil research focuses on “Digital-Twin-Assisted Propeller Fault Detection for Electric Aircraft Using Motor Signals and Generative Semi-Supervised Learning,” where he explores the integration of physics-based modelling, digital twin technology, artificial intelligence, and machine learning to detect propeller faults and enhance the reliability of electric aircraft propulsion systems.',
    'Driven by a passion for aerospace technology, Caleb aspires to integrate mathematical physics and computational intelligence into propulsion engineering, particularly in the modelling, simulation, analysis, optimisation, and intelligent monitoring of advanced propulsion systems.',
    // TODO: replace this with what you study or research, what you are looking for, and something personal.
    ' His long-term goal is to contribute to the development of next-generation aerospace propulsion technologies, including electric aircraft propulsion and rocket and space propulsion systems, by bridging the gap between physical engineering principles and intelligent computational solutions.',
  ],
};

// TODO: edit the groups and items to match what you actually use.
export const skills = [
  { group: 'Programming', items: ['JavaScript', 'Python', 'SQL', 'R', 'Matlab'] },
  { group: 'Web', items: ['React', 'Node.js and Express', 'PostgreSQL', 'Accessibility'] },
  { group: 'Tools', items: ['Git and GitHub', 'Linux', 'Vite'] },
];

// Each project gets a card on the home page and its own case-study page at /projects/<slug>.
// Leave live or repo empty ('') to hide that link.
export const projects = [
  {
    slug: 'login-dashboard',
    title: 'Secure login dashboard',
    summary: 'A full-stack authentication system with role-based access of products and pricing dashboard.',
    year: '2026',
    role: 'Developer',
    image: { src: '/images/mawuli.jpeg', alt: 'Portrait of Caleb Mawuli Mensah', width: 3000, height: 4000 }, // TODO: add a real screenshot
    tags: ['React', 'Express', 'PostgreSQL', 'Chart.js', 'bcrypt', 'JWT'],
    live: '',
    repo: '', // TODO
    problem: 'Most practice login pages stop at "it works". I wanted to build one that follows real security practice end to end: safe password storage, protection against guessing attacks, controlled access by role, and a recovery flow that cannot be abused.',
    roleDetail: 'I designed and built the whole stack: the React interface, the Express API, the PostgreSQL schema and the security layer, and tested each part by hand.',
    tech: ['React 18 and Vite', 'Express', 'PostgreSQL', 'bcrypt', 'JSON Web Tokens in HTTP-only cookies', 'Chart.js', 'Nodemailer'],
    challenges: [
      'Locking accounts after repeated failures without revealing which email addresses exist, so every failure returns the same message.',
      'Making password resets safe: single-use tokens that expire, stored only as hashes, with the same response for every email address.',
      'Ending existing sessions after a password change, even though login tokens are stateless, by recording a cutoff time per user.',
    ],
    result: 'A working application with registration, login, an admin-only user management page, rate limiting, account lockout, email-based password reset and idle logout, each checked with a manual test plan.',
  },
  {
    slug: 'this-portfolio',
    title: 'This portfolio',
    summary: 'A fast, accessible personal site with light and dark themes, built to be updated from one content file.',
    year: '2026',
    role: 'Designer and developer',
    image: { src: '/images/caleb.jpeg', alt: 'Screenshot of this portfolio website', width: 1200, height: 750 },
    tags: ['React', 'Vite', 'CSS', 'Accessibility'],
    live: '', // TODO: your deployed URL
    repo: '', // TODO
    problem: 'I needed a home for my work that loads quickly on slow connections, works for people using keyboards and screen readers, and is easy for me to keep current.',
    roleDetail: 'I designed the visual system and built every page, including the theme handling, navigation and content structure.',
    tech: ['React 18', 'Vite', 'React Router', 'Plain CSS with design tokens', 'Vercel'],
    challenges: [
      'Keeping the page free of a flash of the wrong theme while still respecting the visitor’s system setting and a saved choice.',
      'Keeping the JavaScript bundle small with no UI library.',
      'Making in-page navigation work with keyboard focus and reduced-motion preferences.',
    ],
    result: 'A lightweight site that is easy to update: editing one data file changes the text, projects and links.',
  },
];

// Newest first. Optional extras per entry:
//   tags: ['Topic', ...]            small pills under the entry
//   highlights: ['Short win', ...]  a bullet list of achievements
// Copy the object, change the words, and it appears on the timeline.
export const experience = [
  { role: 'Teaching Assistant', org: 'Kwame Nkrumah University of Science and Technology', period: 'October 2024 – November 2025', tags: ['Cosmology', 'Theoretical Mechanics', 'Differential Geometry', 'Quantum Mechanics'], summary: 'As a Teaching Assistant in the Department of Mathematics under the supervision of Dr. Ishmael Takyi, I supported students in exploring key concepts in Cosmology (the expansion of the universe, general relativity, and cosmic evolution), Theoretical Mechanics (Newtonian and Lagrangian mechanics, equations of motion, and conservation laws), Differential Geometry (curves, surfaces, manifolds, curvature, and tensor analysis), and Quantum Mechanics (wave functions, Schrödinger equations, operators, and quantum states). I facilitated tutorials, mathematical derivations, and problem-solving sessions to strengthen students’ theoretical understanding and application of advanced mathematical and physical principles' },
];

export const education = [
  { degree: 'BSc. Mathematics', school: 'Kwame Nkrumah University of Science and Technology', period: '2021 – 2024', summary: 'Kink and anti-kink interaction of the phi-4 model.' },
];

// Put your résumé in /public and keep this filename, or change href to match.
export const resume = { href: '', label: 'Download résumé (PDF)' };
