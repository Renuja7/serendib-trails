import type { Story } from '@/types';

const img = (slug: string) => `/images/stories/${slug}.jpg`;

export const STORY_CATEGORIES = [
  'Adventure',
  'Culture',
  'Food',
  'Hidden Places',
  'Travel Tips',
  'Local Stories',
] as const;

/** Sample editorial content written for this project. Replace with your own articles (or the admin dashboard). */
export const stories: Story[] = [
  {
    slug: 'quiet-corners-beyond-the-usual-route',
    title: 'Seven Quiet Corners Beyond the Usual Route',
    category: 'Hidden Places',
    excerpt: 'Hill towns, lagoons and northern coves that reward travellers with a few extra days.',
    readTime: 8,
    date: '2026-08-12',
    author: 'Serendib Editorial',
    image: img('quiet-corners'),
    gradient: 'linear-gradient(160deg,#0B241A 0%,#3A5A40 55%,#D4A856 100%)',
    body: [
      'Sri Lanka rewards curiosity. The classic circuit is popular for good reason, but a short detour often leads to a quieter version of the island.',
      'Haputale, a short hop from Ella, sits on a ridge with sweeping tea views and the trail to Lipton’s Seat. Kalpitiya, on the north-west coast, is known for kitesurfing and dolphin trips. On the east coast, Trincomalee’s beaches and the marine reserve at Pigeon Island National Park make a strong case for a slower coastal week.',
      'Farther south, Arugam Bay is a surfer’s favourite in the dry season, while the islands off the Jaffna peninsula offer a very different rhythm again. Whatever you choose, leave a day or two unplanned - it is usually the best day of the trip.',
    ],
  },
  {
    slug: 'the-slow-train-to-ella',
    title: 'The Slow Train to Ella: What to Expect',
    category: 'Travel Tips',
    excerpt: 'How to book, where to sit and what to pack for one of the island’s most scenic rail journeys.',
    readTime: 6,
    date: '2026-07-28',
    author: 'Serendib Editorial',
    image: img('slow-train'),
    gradient: 'linear-gradient(160deg,#0B241A 0%,#2f6b4a 55%,#c9d6a0 100%)',
    body: [
      'The line between Kandy and Ella climbs through tea country in long, slow curves. The journey takes most of a day, so treat it as the sightseeing rather than the transfer.',
      'Reserved seats sell out early in high season, so book ahead if you can. Windows that open are the point - bring a light layer for the cool mountain air and keep your bag close when doors are open.',
      'Pack snacks and water, download an offline map and let the train set the pace. Arrive in Ella with a little daylight left and the evening opens up.',
    ],
  },
  {
    slug: 'rice-curry-and-everything-in-between',
    title: 'Rice, Curry and Everything in Between',
    category: 'Food',
    excerpt: 'A beginner’s guide to hoppers, kottu, lamprais and the sambols that go with everything.',
    readTime: 7,
    date: '2026-07-10',
    author: 'Serendib Editorial',
    image: img('rice-curry'),
    gradient: 'linear-gradient(160deg,#3A1A0A 0%,#a8501f 55%,#f0b96a 100%)',
    body: [
      'A Sri Lankan lunch is a spread: rice at the centre, surrounded by small curries of vegetables, lentils, fish or meat, plus sambols and pickles. Mix a little of everything in each bite.',
      'For breakfast, look for hoppers (bowl-shaped pancakes, often served with an egg) and string hoppers with coconut sambol. In the evening, kottu roti - chopped flatbread stir-fried with vegetables and spices - is the sound of the street.',
      'Lamprais, rice and curry baked in a banana leaf, has its roots in the island’s Dutch Burgher community. If you see it on a menu, order it.',
    ],
  },
  {
    slug: 'sunrise-over-the-rock',
    title: 'Sunrise Over the Rock',
    category: 'Culture',
    excerpt: 'A practical guide to climbing Sigiriya - and seeing it from a different angle at Pidurangala.',
    readTime: 5,
    date: '2026-06-22',
    author: 'Serendib Editorial',
    image: img('sunrise-rock'),
    gradient: 'linear-gradient(160deg,#0B241A 0%,#3A5A40 45%,#D4A856 100%)',
    body: [
      'Sigiriya is at its best when the air is cool and the light is soft. Arrive when the gates open, carry water and wear shoes with good grip.',
      'For the classic view of Sigiriya itself, climb neighbouring Pidurangala for sunrise. The last stretch is a scramble over boulders, but the reward is the fortress rising out of the forest.',
      'Whichever you choose, dress modestly at any temple sites along the way and give yourself time to walk the water gardens below.',
    ],
  },
  {
    slug: 'whales-waves-and-the-southern-coast',
    title: 'Whales, Waves and the Southern Coast',
    category: 'Adventure',
    excerpt: 'How to plan a responsible whale-watching morning and what else to do around Mirissa.',
    readTime: 6,
    date: '2026-05-30',
    author: 'Serendib Editorial',
    image: img('whales-waves'),
    gradient: 'linear-gradient(160deg,#0B3040 0%,#1f7a8a 55%,#f0d9a8 100%)',
    body: [
      'Blue whales are seen off the southern coast in the calmer months, typically from around November to April. Trips leave early, so plan a quiet evening before.',
      'Choose an operator that keeps a respectful distance, avoids chasing animals and limits the number of boats near a sighting. If a captain crowds a whale, ask them to back off.',
      'Back on shore, spend the afternoon at Coconut Tree Hill, try a surf lesson at nearby Weligama or simply order grilled fish by the sea.',
    ],
  },
  {
    slug: 'tea-country-notes',
    title: 'Tea Country Notes',
    category: 'Local Stories',
    excerpt: 'What the hill country teaches you about patience, weather and a good cup.',
    readTime: 8,
    date: '2026-05-04',
    author: 'Serendib Editorial',
    image: img('tea-country-notes'),
    gradient: 'linear-gradient(160deg,#12372A 0%,#3A5A40 55%,#b7c98a 100%)',
    body: [
      'Tea has shaped the hill country since the 19th century, and it still sets the rhythm of daily life. Pluckers start early, and factories run on the quality of the morning leaf.',
      'A factory visit is the best introduction: watch the leaf wither, roll and dry, then taste the difference between grades. Ask about the elevation - it changes the flavour.',
      'Stay a night in a plantation bungalow if you can. The evenings are cool, the views are wide and the tea, unsurprisingly, is excellent.',
    ],
  },
];

export function getStory(slug: string) {
  return stories.find((s) => s.slug === slug);
}
