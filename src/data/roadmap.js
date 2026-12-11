// The "Road to becoming a propulsion engineer" tracker. Edit this file as you make progress.
// status: 'done', 'in-progress' or 'planned'
// post:   optional slug of a journal post about the item (the file name in content/posts, without .md)
//
// IMPORTANT: these statuses are a starting point. Update each one to match where you really are.
export const roadmap = {
  title: 'Road to becoming a propulsion engineer',
  intro: 'The skills and experience I am building, and how far along each one is. I update this as I go and write about it in the journal.',
  phases: [
    {
      title: 'Foundations',
      summary: 'The physics and mathematics everything else rests on.',
      items: [
        { title: 'Thermodynamics and cycle analysis', status: 'planned', note: '', post: '' },
        { title: 'Fluid mechanics', status: 'planned', note: '', post: '' },
        { title: 'Compressible flow and gas dynamics', status: 'planned', note: '', post: '' },
        { title: 'Heat transfer', status: 'planned', note: '', post: '' },
        { title: 'Materials and structures basics', status: 'planned', note: '', post: '' },
      ],
    },
    {
      title: 'Propulsion fundamentals',
      summary: 'How engines, rockets, propellers and electric systems produce thrust.',
      items: [
        { title: 'Gas turbine engine cycles', status: 'planned', note: '', post: '' },
        { title: 'Rocket propulsion: nozzles, specific impulse and staging', status: 'planned', note: '', post: '' },
        { title: 'Propeller and rotor aerodynamics', status: 'planned', note: '', post: '' },
        { title: 'Electric propulsion: motors, controllers and batteries', status: 'planned', note: '', post: '' },
      ],
    },
    {
      title: 'Computation and data',
      summary: 'Modelling and analysis tools used every day in propulsion work.',
      items: [
        { title: 'Scientific computing in Python', status: 'planned', note: '', post: '' },
        { title: 'CFD fundamentals', status: 'planned', note: '', post: '' },
        { title: 'System modelling and digital twins', status: 'in-progress', note: 'Part of my MPhil research.', post: '' },
        { title: 'Machine learning for fault detection', status: 'in-progress', note: 'Part of my MPhil research.', post: '' },
      ],
    },
    {
      title: 'Experience',
      summary: 'Applying it to real systems.',
      items: [
        { title: 'MPhil thesis: propeller-fault detection for electric aircraft', status: 'in-progress', note: '', post: '' },
        { title: 'A hands-on propulsion project (simulation or test stand)', status: 'planned', note: '', post: '' },
        { title: 'Internship, placement or research visit', status: 'planned', note: '', post: '' },
      ],
    },
    {
      title: 'Career',
      summary: 'Turning the preparation into a role.',
      items: [
        { title: 'Choose target roles and organisations', status: 'planned', note: '', post: '' },
        { title: 'Present or publish my research', status: 'planned', note: '', post: '' },
        { title: 'Find mentors and join professional communities', status: 'planned', note: '', post: '' },
      ],
    },
  ],
};
