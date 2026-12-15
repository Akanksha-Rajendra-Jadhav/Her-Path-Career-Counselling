const d = (n) => { const x = new Date(); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
export const SEED_EVENTS = [
  { id: 1, title: 'Resume Writing Workshop', date: d(10), place: 'Pune (and online)', blurb: 'Build a one-page resume that gets past screening. Bring your draft for live feedback.' },
  { id: 2, title: 'Interview Skills Seminar', date: d(24), place: 'Online', blurb: 'Common questions, strong answers and how to handle nerves. Includes mock interviews.' },
  { id: 3, title: 'Returning to Work: Career Break Clinic', date: d(38), place: 'Pune', blurb: 'Plan a confident return after a career break, from refreshing skills to explaining the gap.' },
  { id: 4, title: 'Women in Tech Meet-up', date: d(52), place: 'Mumbai', blurb: 'Meet developers, designers and data professionals. Short talks followed by networking.' },
];
