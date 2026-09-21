import type { Experience } from '@/types';

const img = (slug: string) => `/images/experiences/${slug}.jpg`;

export const experiences: Experience[] = [
  {
    slug: 'wildlife',
    title: 'Wildlife',
    tagline: 'Walk into the wild',
    description:
      'Leopards, elephants, blue whales and hundreds of bird species. Sri Lanka packs remarkable wildlife into a small island - from dawn safaris in the dry south-east to whale-watching off the southern coast.',
    image: img('wildlife'),
    gradient: 'linear-gradient(160deg,#2a1d0a 0%,#8a6a2a 55%,#D4A856 100%)',
    destinations: ['yala', 'sigiriya', 'mirissa'],
    interest: 'wildlife',
  },
  {
    slug: 'beaches',
    title: 'Beaches',
    tagline: 'Golden sand, warm sea',
    description:
      'From surf breaks to calm coves, the south and west coasts are made for long days by the water. Pick a bay to match your mood - lively, quiet or somewhere in between.',
    image: img('beaches'),
    gradient: 'linear-gradient(160deg,#0B3040 0%,#1f7a8a 55%,#f0d9a8 100%)',
    destinations: ['mirissa', 'galle', 'colombo'],
    interest: 'beaches',
  },
  {
    slug: 'heritage',
    title: 'Heritage',
    tagline: 'Stories carved in stone',
    description:
      'Ancient rock fortresses, cave temples, colonial forts and living temples. Trace more than two thousand years of history across the island.',
    image: img('heritage'),
    gradient: 'linear-gradient(160deg,#12372A 0%,#5a5a2a 55%,#D4A856 100%)',
    destinations: ['sigiriya', 'kandy', 'galle', 'jaffna'],
    interest: 'heritage',
  },
  {
    slug: 'adventure',
    title: 'Adventure',
    tagline: 'Climb higher, go further',
    description:
      'Sunrise summits, waterfall trails, jungle jeeps and surf lessons. Adventure here comes in every size, from a gentle ridge walk to a full-day trek.',
    image: img('adventure'),
    gradient: 'linear-gradient(160deg,#0B241A 0%,#2f6b4a 55%,#c9d6a0 100%)',
    destinations: ['ella', 'sigiriya', 'mirissa'],
    interest: 'hiking',
  },
  {
    slug: 'food',
    title: 'Food',
    tagline: 'Spice in every bite',
    description:
      'Rice and curry, hoppers, kottu, fresh seafood and street snacks. Every region has its own flavours - go hungry and be curious.',
    image: img('food'),
    gradient: 'linear-gradient(160deg,#3A1A0A 0%,#a8501f 55%,#f0b96a 100%)',
    destinations: ['colombo', 'jaffna', 'galle'],
    interest: 'food',
  },
  {
    slug: 'wellness',
    title: 'Wellness',
    tagline: 'Slow down and reset',
    description:
      'Ayurvedic treatments, sunrise yoga, forest walks and quiet garden stays. Build in a few unhurried days to balance the sightseeing.',
    image: img('wellness'),
    gradient: 'linear-gradient(160deg,#1f3a2f 0%,#4a7a5a 55%,#e6efd8 100%)',
    destinations: ['kandy', 'ella', 'mirissa'],
    interest: 'wellness',
  },
  {
    slug: 'tea-country',
    title: 'Tea Country',
    tagline: 'Life among the terraces',
    description:
      'Cool, misty hills lined with tea bushes, old railway lines and factory tours. Sip a fresh cup while the clouds drift below you.',
    image: img('tea-country'),
    gradient: 'linear-gradient(160deg,#12372A 0%,#3A5A40 55%,#b7c98a 100%)',
    destinations: ['ella', 'kandy'],
  },
  {
    slug: 'local-culture',
    title: 'Local Culture',
    tagline: 'Meet the island’s people',
    description:
      'Temple ceremonies, village cooking, craft workshops and festivals. Slow travel with local hosts is the best way to understand daily life.',
    image: img('local-culture'),
    gradient: 'linear-gradient(160deg,#3A2A12 0%,#8a5a1f 55%,#D4A856 100%)',
    destinations: ['kandy', 'jaffna', 'sigiriya'],
  },
];

export function getExperience(slug: string) {
  return experiences.find((e) => e.slug === slug);
}
