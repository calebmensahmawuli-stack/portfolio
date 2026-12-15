// Content for the Research section. Edit this file to update it. Nothing else needs to change.
// Empty lists are hidden automatically, so the section only shows what you fill in.

export const research = {
  // TODO: check that this describes your work, and adjust the wording.
  intro: 'I work between mathematical physics and computer science: modelling physical systems mathematically, and using data-driven methods to understand and diagnose how they behave.',

  interests: [
    'Mathematical physics',
    'Solitons and nonlinear field models',
    'Digital twins',
    'Fault detection and diagnostics',
    'Generative models',
    ' Semi-supervised learning',
  ],

  // Current and past research projects.
  // status: 'In progress', 'Completed', 'Under review' ... (shown as a label)
  projects: [
    {
      title: 'Digital-twin-assisted propeller-fault detection for electric aircraft',
      level: 'MPhil thesis, Computer Science',
      institution: 'Kwame Nkrumah University of Science and Technology',
      status: 'In progress',
      summary: 'Building a digital twin of an electric-aircraft propulsion system and using motor signals with generative-model-based supervised learning to detect propeller faults.',
      keywords: ['Digital twin', 'Fault detection', 'Generative models', 'Semi-supervised learning'],
      links: [], // e.g. { label: 'Poster (PDF)', href: 'https://...' }
    },
    {
      title: 'Kink and anti-kink interaction in the φ⁴ model',
      level: 'BSc thesis, Mathematics',
      institution: 'Kwame Nkrumah University of Science and Technology',
      status: 'Completed',
      summary: 'An undergraduate thesis on how kink and anti-kink solutions of the φ⁴ (phi-four) field model interact.',
      keywords: ['Solitons', 'Nonlinear field theory', 'Mathematical physics'],
      links: [],
    },
  ],

  // Papers, preprints, posters and talks. Leave empty until you have some.
  // Example entry (copy it inside the brackets, remove the // marks, and fill it in):
  // {
  //   title: 'Title of the paper',
  //   authors: ['C. M. Mensah', 'A. Coauthor'],   // any name containing "Mensah" is shown in bold
  //   venue: 'Journal or conference name',
  //   year: '2026',
  //   type: 'Journal article',                     // Journal article, Conference paper, Preprint, Poster, Talk, Thesis
  //   status: 'Published',                         // Published, Accepted, Under review, In preparation
  //   links: [{ label: 'DOI', href: 'https://doi.org/...' }, { label: 'PDF', href: 'https://...' }],
  // },
  publications: [],
};
