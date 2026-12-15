// Fitness page data. Lifts are historical / approximate personal records, not current maxes.
import type { ImageMetadata } from 'astro';
import portugal from '../assets/images/personal/IMG_1809.jpg';
import malta from '../assets/images/personal/IMG_0123.JPG';
import flex from '../assets/images/avatar.jpg';
import squat from '../assets/images/personal/IMG_2562.jpg';
import singleLeg from '../assets/images/personal/single_leg.PNG';
import hit from '../assets/images/personal/hit.png';
import team from '../assets/images/personal/team.jpg';
import line from '../assets/images/personal/rugby_line.jpg';
import offload from '../assets/images/personal/offload.JPG';

export interface Lift { name: string; lb: number; approx?: boolean; group: 'Strength' | 'Olympic' }
export const lifts: Lift[] = [
  { name: 'Back Squat', lb: 425, group: 'Strength' },
  { name: 'Deadlift', lb: 425, group: 'Strength' },
  { name: 'Bench Press', lb: 365, group: 'Strength' },
  { name: 'Front Squat', lb: 365, group: 'Strength' },
  { name: 'Clean', lb: 285, group: 'Olympic' },
  { name: 'Jerk', lb: 250, group: 'Olympic' },
  { name: 'Snatch', lb: 175, approx: true, group: 'Olympic' },
];

export const trainingFrequency = { min: 5, max: 6 }; // days per week

export const disciplines = [
  { icon: 'dumbbell', name: 'Strength training', text: 'Squat, bench and deadlift as the foundation.' },
  { icon: 'zap', name: 'Olympic weightlifting', text: 'Snatch and clean & jerk for speed, power and precision.' },
  { icon: 'heart', name: 'Cardiovascular fitness', text: 'Conditioning that carried over from years of rugby.' },
  { icon: 'activity', name: 'Mobility', text: 'Range of motion that keeps the heavy lifting sustainable.' },
  { icon: 'mountain', name: 'Hiking & outdoors', text: 'Summits, trails and new places whenever I can get there.' },
  { icon: 'chart', name: 'Performance tracking', text: 'Recovery, sleep and strain data, treated like flight test data.' },
] as const;

export const hikePhotos: Record<string, { src: ImageMetadata; alt: string }> = {
  portugal: { src: portugal, alt: 'Two people sitting on a sea cliff above the Atlantic in Portugal' },
  malta: { src: malta, alt: 'Narrow limestone street in Malta' },
};

export const gallery: { src: ImageMetadata; alt: string; caption: string; tall?: boolean }[] = [
  { src: hit, alt: 'A hard tackle during a Wisconsin rugby match', caption: 'Wisconsin Rugby, D1A' },
  { src: squat, alt: 'Heavy barbell back squat in a university weight room', caption: 'Squat day' },
  { src: portugal, alt: 'Sea cliff above the Atlantic in Portugal', caption: 'Portugal coast', tall: true },
  { src: team, alt: 'University of Wisconsin men’s rugby team photo in front of autumn trees', caption: 'UW Men’s Rugby' },
  { src: singleLeg, alt: 'Single-leg box squat with a weighted vest', caption: 'Single-leg strength work' },
  { src: flex, alt: 'Bryce flexing outdoors in a rugby t-shirt', caption: 'Off the pitch', tall: true },
  { src: line, alt: 'Rugby team lined up on a field under stadium lights', caption: 'Lineup under the lights' },
  { src: offload, alt: 'Rugby player offloading the ball in contact', caption: 'Offload in contact' },
  { src: malta, alt: 'Narrow limestone street in Malta', caption: 'Malta', tall: true },
];

export const futureModules = [
  { icon: 'flag', title: 'Race results', text: 'Running and endurance events, as they happen.' },
  { icon: 'mountain', title: 'Hiking challenges', text: 'Multi-summit goals and trail logs from GPX files.' },
  { icon: 'chart', title: 'Training progress', text: 'Strength progression over time, PR by PR.' },
  { icon: 'activity', title: 'Cycling & running stats', text: 'Distance, pace and elevation summaries.' },
] as const;
