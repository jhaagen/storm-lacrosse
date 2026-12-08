// Single source of truth for season facts. Pages read from here so fees,
// dates and links can't drift between pages.

const shortDate = (date) => date.replace(/\/(\d{2})(\d{2})$/, '/$2');

export const fees = {
  early: 375,
  earlyDeadline: 'Dec 31, 2026',
  earlyDeadlineLong: 'December 31, 2026',
  regular: 400,
  regularStart: 'Jan 1, 2027',
  regularStartLong: 'January 1, 2027',
  usaLacrosse: 35,
};

export const feeCovers = [
  'Winter training, January to March',
  'Outdoor practices, March to May',
  'About 10 spring games and a tournament',
];

export const links = {
  registration: 'https://forms.gle/54TY9wYb4fy1861YA',
  medical: 'https://forms.gle/FLANqquahxuuLZNHA',
  usaLacrosse: 'https://www.usalacrosse.com/membership',
};

export const steps = [
  { label: 'Registration form', sublabel: 'Google Form', href: links.registration },
  { label: 'Medical release form', sublabel: 'Google Form', href: links.medical },
  {
    label: 'USA Lacrosse membership',
    labelWithFee: `USA Lacrosse membership ($${fees.usaLacrosse})`,
    sublabel: `$${fees.usaLacrosse}, required for every player`,
    href: links.usaLacrosse,
    logo: true,
  },
];

export const teams = [
  { name: '10U', start: '9/1/2016', end: '8/31/2018' },
  { name: '12U', start: '9/1/2014', end: '8/31/2016' },
  { name: '14U', start: '9/1/2012', end: '8/31/2014', note: 'Through 8th grade' },
].map((team) => ({ ...team, range: `${shortDate(team.start)} – ${shortDate(team.end)}` }));

export const practices = {
  winter: {
    when: 'Sunday mornings',
    time: '8:00–10:00 AM',
    dates: 'Jan 10 – end of March',
    datesLong: 'January 10 through the end of March',
    where: 'PSM Empowered',
    mapUrl: 'https://maps.app.goo.gl/fTatdYHzMGEiv4Az7',
  },
  spring: {
    when: 'Tuesdays & Thursdays',
    time: '6:00–7:30 PM',
    dates: 'Early March – end of May',
    datesLong: 'Beginning of March through the end of May',
    where: 'Perry Hill Elementary',
    mapUrl: 'https://maps.app.goo.gl/NpiDyWCZtUv2iYRZ6',
  },
};

// Call-out night. Set to null once it has passed and the Home section disappears.
export const callOut = {
  date: 'Monday, November 30',
  shortDate: 'Nov 30',
  time: '6:00–7:30 PM',
  where: 'PSM Empowered',
  street: 'Lima Road, Fort Wayne',
  mapUrl: practices.winter.mapUrl,
};

export const areaTeams = {
  highSchool: [
    { name: 'Homestead', url: 'https://homesteadlax.com/' },
    { name: 'Leo', url: 'https://www.leolionslacrosse.org/' },
    { name: 'Carroll', url: 'https://www.facebook.com/carrolllacrosseclub/' },
    { name: 'Snider', url: 'https://sniderathletics.com/teams/4395897/lacrosse/varsity' },
    { name: 'Bishop Dwenger', url: 'https://athletics.bishopdwenger.com/lacrosse' },
    { name: 'Concordia Lutheran', url: 'https://www.clhscadets.com/apps/pages/lacrosse' },
  ],
  college: [
    { name: 'Trine University', url: 'https://trinethunder.com/sports/mens-lacrosse' },
    { name: 'Indiana Tech', url: 'https://indianatechwarriors.com/sports/mens-lacrosse' },
  ],
};

export const vendors = [
  { name: 'Lacrosse Monkey', url: 'https://www.lacrossemonkey.com/' },
  { name: 'Empire Lacrosse', url: 'https://empirelax.com/' },
];

export const contact = {
  email: 'fwstormlacrosse@outlook.com',
  facebook: 'https://www.facebook.com/fortwaynestormlacrosse',
};

// Home photo strip. The section renders only when all three exist, each with alt text:
// { src: '/assets/...', alt: '...' } for practice drill, team huddle, goal celebration.
export const photos = [];

// Uniform size chart. Measurements in inches, from FW Storm Size Chart Basics (Google Sheets).
// The PDF in public/assets is the download; these tables are the accessible on-page version.
export const sizeChartPdf = { href: '/assets/storm-size-chart.pdf', size: '27 KB' };

export const sizeCharts = [
  {
    id: 'reversible',
    name: 'Reversible jersey',
    sizes: ['YS/M', 'YL/XL', 'S/M', 'L/XL', 'XXL'],
    rows: [
      { label: 'Length', values: ['21', '22', '24', '25', '27'] },
      { label: 'Chest', values: ['18.5', '20', '21.5', '22.5', '23.5'] },
    ],
  },
  {
    id: 'shorts',
    name: 'Shorts',
    sizes: ['YXS', 'YS', 'YM', 'YL', 'YXL', 'S', 'M', 'L', 'XL', 'XXL'],
    rows: [
      { label: 'Length (outseam)', values: ['13.5', '14.25', '15', '15.75', '16.5', '17', '18', '19', '20', '20.5'] },
      { label: 'Fits waist size', values: ['22–23', '23–25', '25–27', '27–28', '28–30', '30–32', '32–34', '34–36', '36–38', '40–42'] },
      { label: 'Half waist, relaxed', values: ['10', '10.5', '11', '11.5', '12', '12.5', '13', '13.5', '14', '14.5'] },
    ],
  },
  {
    id: 'shooter',
    name: 'Shooter shirt',
    sizes: ['YS', 'YM', 'YL', 'YXL', 'S', 'M', 'L', 'XL', 'XXL'],
    rows: [
      { label: 'Length', values: ['22', '24', '25.5', '27', '28', '29', '30', '31', '32'] },
      { label: 'Chest', values: ['15', '16', '17', '18', '19', '20', '21.5', '23', '24.5'] },
    ],
  },
];
