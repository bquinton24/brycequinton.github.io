// The career path shown on the homepage timeline. `state` drives styling:
// past = done, now = current, next = planned/upcoming, goal = long-term ambition.
export type JourneyState = 'past' | 'now' | 'next' | 'goal';

export interface Milestone {
  when: string;
  title: string;
  org: string;
  detail: string;
  icon: 'flag' | 'cap' | 'briefcase' | 'plane' | 'target' | 'rocket';
  state: JourneyState;
  href?: string;
}

export const journey: Milestone[] = [
  {
    when: 'Roots',
    title: 'Pepin, Wisconsin',
    org: 'Where it started',
    detail: 'Raised in a small river town. Athletics, academics, and an early pull toward building things and figuring out how they work.',
    icon: 'flag',
    state: 'past',
  },
  {
    when: '2022 – 2026',
    title: 'B.S. Aerospace Engineering',
    org: 'University of Wisconsin–Madison',
    detail: 'Graduated May 2026. Hands-on rocketry, spacecraft senior design, advanced dynamics, and D1A collegiate rugby.',
    icon: 'cap',
    state: 'past',
    href: '/education/',
  },
  {
    when: '2024 – 2025',
    title: 'Engineering Co-op',
    org: 'Collins Aerospace · Rockford, IL',
    detail: 'Two rotations on jet engine accessories: test-data automation, root-cause investigation, structural dynamics.',
    icon: 'briefcase',
    state: 'past',
    href: '/experience/#collins',
  },
  {
    when: 'July 2026 – Present',
    title: 'Flight Test Analysis Engineer',
    org: 'Boeing',
    detail: 'Aircraft flight testing and engineering analysis, including work associated with the 777X flight test program.',
    icon: 'plane',
    state: 'now',
    href: '/experience/#boeing',
  },
  {
    when: 'Spring 2027 – Fall 2028',
    title: 'M.S. Aerospace Engineering',
    org: 'Georgia Institute of Technology',
    detail: 'Guidance, Navigation & Control concentration (online). Begins Spring 2027.',
    icon: 'target',
    state: 'next',
    href: '/education/#georgia-tech',
  },
  {
    when: 'Long-term',
    title: 'Human Spaceflight',
    org: 'The goal',
    detail: 'Developing guidance and control systems for crewed spacecraft, with the ambition of one day flying as an astronaut.',
    icon: 'rocket',
    state: 'goal',
  },
];
