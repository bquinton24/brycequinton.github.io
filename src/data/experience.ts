// Professional experience. Employer content is limited to publicly shareable,
// non-proprietary descriptions: no internal data, test results or controlled information.
import type { ImageMetadata } from 'astro';
import colTeam from '../assets/images/collins/IMG_2339.JPG';
import colSign from '../assets/images/collins/IMG_2382.JPG';
import colChuck from '../assets/images/collins/IMG_3632.jpg';

export interface Role {
  title: string;
  dates: string;
  summary: string;
  highlights: string[];
  skills: string[];
}
export interface Company {
  id: string;
  name: string;
  mark: string; // short text monogram (no trademarked logos)
  markColor: string;
  location?: string;
  dates: string;
  tagline: string;
  current?: boolean;
  roles: Role[];
  focus?: { icon: 'activity' | 'gauge' | 'plane' | 'chart' | 'wrench' | 'cpu'; label: string }[];
  photos?: { src: ImageMetadata; alt: string; caption: string }[];
  project?: string;
  note?: string;
}

export const companies: Company[] = [
  {
    id: 'boeing',
    name: 'Boeing',
    mark: 'B',
    markColor: '#0d3a8c',
    dates: 'July 2026 – Present',
    tagline: 'Flight test analysis on commercial aircraft, including work associated with the 777X flight test program.',
    current: true,
    roles: [
      {
        title: 'Flight Test Analysis Engineer',
        dates: 'July 2026 – Present',
        summary:
          'I work where aircraft design meets measured reality: making sure the right data is captured in flight, then turning it into engineering answers. The job rewards systems-level thinking. Every measurement ties back to an aircraft system, a test objective and a decision someone has to make.',
        highlights: [
          'Supporting flight test instrumentation and the measurements that capture aircraft system behavior in flight.',
          'Analyzing flight test data to evaluate aircraft systems against test objectives.',
          'Developing measurements and engineering tools that make test data faster and more reliable to use.',
          'Contributing to work associated with the Boeing 777X flight test program.',
        ],
        skills: ['Flight test', 'Instrumentation', 'Data analysis', 'Aircraft systems', 'Engineering tools'],
      },
    ],
    focus: [
      { icon: 'gauge', label: 'Flight test instrumentation' },
      { icon: 'chart', label: 'Test data analysis' },
      { icon: 'plane', label: 'Aircraft systems' },
      { icon: 'activity', label: 'Measurement development' },
      { icon: 'wrench', label: 'Engineering tools' },
    ],
    note: 'Descriptions are intentionally high-level. No proprietary data, unpublished results or controlled technical information is shared here.',
  },
  {
    id: 'collins',
    name: 'Collins Aerospace',
    mark: 'C',
    markColor: '#1b4f72',
    location: 'Rockford, IL',
    dates: 'Jan 2024 – Dec 2025',
    tagline: 'Two seven-month co-ops in Mechanical Power Conversion: pumps, gearboxes and air turbine starters for military and commercial jet engines.',
    roles: [
      {
        title: 'Structural Dynamics Engineer, Co-op',
        dates: 'June 2025 – December 2025',
        summary: 'New Product Introduction structural dynamics team for jet engine accessories.',
        highlights: [
          'Led dynamic testing and analysis for turbomachinery stability characterization on a next-generation military engine program.',
          'Analyzed the dynamic response of hydrodynamic and hydrostatic fluid bearings using CFD in STAR-CCM+ to assess design feasibility.',
          'Modernized analysis tools from Fortran to MATLAB and applied genetic and derivative-based optimization to gearbox design requirements.',
        ],
        skills: ['Structural dynamics', 'Rotordynamics', 'STAR-CCM+', 'MATLAB', 'Optimization'],
      },
      {
        title: 'Sustainability Project Engineer, Co-op',
        dates: 'January 2024 – August 2024',
        summary: 'Production support for jet engine accessories in the sustainability department.',
        highlights: [
          'Wrote an original MATLAB script for final-assembly test data processing on the F135 dual vane pump, eliminating about 95% of manual processing time.',
          'Analyzed and compiled data that uncovered the root cause of a 10-year investigation, overlaying CMM inspection data with thermal/CFD results.',
          'Completed more than 20 engineering change requests improving reliability and producibility across pumps, gearboxes and air turbine starters.',
        ],
        skills: ['MATLAB automation', 'Root-cause analysis', 'CMM data', 'Engineering changes'],
      },
    ],
    photos: [
      { src: colSign, alt: 'Co-op engineers standing beside the Collins Aerospace sign', caption: 'Rockford, IL' },
      { src: colTeam, alt: 'Co-op team in business attire', caption: 'Mechanical Power Conversion co-op team' },
      { src: colChuck, alt: 'Bryce with a Collins technical fellow on the Wisconsin Union Terrace', caption: 'With Chuck, technical fellow from the root-cause investigation' },
    ],
    project: 'collins-aerospace',
  },
  {
    id: 'uw-ta',
    name: 'UW–Madison, Mechanical Engineering',
    mark: 'W',
    markColor: '#c5050c',
    location: 'Madison, WI',
    dates: 'Jan 2026 – May 2026',
    tagline: 'Teaching assistant in the Department of Mechanical Engineering.',
    roles: [
      {
        title: 'Teaching Assistant',
        dates: 'January 2026 – May 2026',
        summary: 'Supported engineering design students working under real-world project constraints.',
        highlights: [
          'Evaluated complex engineering analyses and design trade studies.',
          'Translated design requirements into actionable engineering feedback for student teams.',
        ],
        skills: ['Technical communication', 'Design review', 'Mentoring'],
      },
    ],
  },
];

export const leadership = [
  { title: 'Propulsion Team Lead', org: 'Wisconsin Space Program', dates: '2023 – 2026', href: '/projects/wisconsin-space-program/',
    text: 'LOX servo valves, cryogenic testing and the hot fire of Wisconsin’s first collegiate bipropellant engine.' },
  { title: 'D1A Rugby Athlete', org: 'University of Wisconsin Men’s Rugby', dates: '2022 – 2025', href: '/fitness/',
    text: 'About 30 hours a week of training and competition at the top collegiate level.' },
  { title: 'Private Pilot', org: 'FAA Private Pilot License', dates: 'Licensed', href: undefined,
    text: 'Flight dynamics, performance margins and weather analysis applied to real operational decisions.' },
];

export const earlier = [
  { title: 'Building Manager', org: 'Wisconsin Union, Madison, WI', dates: 'From 2023' },
  { title: 'Lead Chef', org: 'Garden Pub & Grille, Pepin, WI', dates: '2017 – 2022' },
];

export const capabilities = [
  { icon: 'chart', title: 'Test & analysis', items: ['Flight test data analysis', 'Dynamic testing', 'Root-cause investigation', 'CMM & inspection data'] },
  { icon: 'target', title: 'Dynamics & control', items: ['6-DoF simulation', 'Quaternion attitude control', 'PID design & tuning', 'Digital filtering'] },
  { icon: 'layers', title: 'Structures & fluids', items: ['Structural dynamics', 'FEA', 'CFD (STAR-CCM+)', 'Aerodynamic analysis'] },
  { icon: 'code', title: 'Software', items: ['MATLAB / Simulink', 'C++ (embedded)', 'Python', 'Fortran → MATLAB migration'] },
  { icon: 'wrench', title: 'Design & build', items: ['SolidWorks', 'Siemens NX', 'Composites fabrication', 'Rapid prototyping'] },
  { icon: 'rocket', title: 'Aerospace systems', items: ['Liquid propulsion', 'High-power rocketry', 'Spacecraft concept design', 'Jet engine accessories'] },
] as const;
