// Global site facts. Edit here and every page updates.

export const site = {
  name: 'Bryce Quinton',
  initials: 'BQ',
  title: 'Bryce Quinton | Aerospace Engineer',
  description:
    'Bryce Quinton is an aerospace engineer in flight test analysis at Boeing and an incoming Georgia Tech M.S. student in Guidance, Navigation & Control. Rocketry, controls, spacecraft design and the work behind them.',
  url: 'https://www.brycequinton.com',
  email: 'brycequinton24@gmail.com',
  github: 'https://github.com/bquinton24',
  linkedin: 'https://www.linkedin.com/in/bryce-quinton-5b4b1627b',
  resume: '/assets/pdf/Bryce_Quinton_Resume.pdf',
  // Existing Formspree endpoint carried over from the original site.
  formspree: 'https://formspree.io/f/mqakyvrz',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Fitness', href: '/fitness/' },
  { label: 'Education', href: '/education/' },
  { label: 'Contact', href: '/contact/' },
] as const;
