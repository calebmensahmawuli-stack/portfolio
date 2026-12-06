// Content for the About, Projects, Experience and Contact sections.
// Site-wide details (name, email, social links) stay in content.js.
// Replace everything marked TODO or in [brackets] with your own details.

export const about = {
  // TODO: replace /public/images/profile.jpg with your photo (e.g. profile.webp), then update src, width and height.
  photo: { src: '/images/profile.jpg', alt: 'Portrait of Caleb Mawuli Mensah', width: 800, height: 1000 },
  paragraphs: [
    "I'm a mathematical physicist and computer scientist based in Ghana. I like problems where a clear idea and a careful argument make something hard feel simple.",
    'I build software with the same habits I use in mathematics: define the problem precisely, reason about the edge cases, and test claims instead of assuming them. My recent work is full-stack web development with a focus on security and accessibility.',
    // TODO: replace this with what you study or research, what you are looking for, and something personal.
    'I am currently an Mphil Computer Science in my second year working on "Digital-Twin assisted propeller-fault detection for electric aircraft using motor signals and genearative based model supervised learning.',
  ],
};

// TODO: edit the groups and items to match what you actually use.
export const skills = [
  { group: 'Mathematics', items: ['Cosmology', 'Special Relativity', 'Tensor calculus', 'Theoretical mechanics','Quantum mechanics','Differential Geometry'] },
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
    summary: 'A full-stack authentication system with role-based access and a products and pricing dashboard.',
    year: '2026',
    role: 'Developer',
    image: { src: '/images/caleb.jpeg', alt: 'Portrait of Caleb Mawuli Mensah', width: 3000, height: 4000 }, // TODO: add a real screenshot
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
    image: { src: '/images/project-placeholder.svg', alt: 'Screenshot of this portfolio website', width: 1200, height: 750 },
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

// TODO: replace the bracketed placeholders with your real history, newest first.
export const experience = [
  { role: 'Teaching Assistant', org: 'Kwame Nkrumah University of Science and Technology', period: 'October 2024 – November 2025', summary: 'As a Teaching Assistant in the Department of Mathematics under the supervision of Dr. Ishmael Takyi, I supported students in exploring key concepts in Cosmology (the expansion of the universe, general relativity, and cosmic evolution), Theoretical Mechanics (Newtonian and Lagrangian mechanics, equations of motion, and conservation laws), Differential Geometry (curves, surfaces, manifolds, curvature, and tensor analysis), and Quantum Mechanics (wave functions, Schrödinger equations, operators, and quantum states). I facilitated tutorials, mathematical derivations, and problem-solving sessions to strengthen students’ theoretical understanding and application of advanced mathematical and physical principles' },
];

export const education = [
  { degree: 'BSc. Mathematics', school: 'Kwame Nkrumah University of Science and Technology', period: '2021 – 2024', summary: 'Kink and anti-kink interaction of the phi-4 model.' },
];

// Put your résumé in /public and keep this filename, or change href to match.
export const resume = { href: '/Caleb-Mawuli-Mensah-Resume.pdf', label: 'Download résumé (PDF)' };
