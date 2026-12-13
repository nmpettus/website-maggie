import { assetUrl } from '@/lib/assetUrl';
import { Compass, Wand2, Crown, Waypoints, Sprout } from 'lucide-react';
import maggie from '@/assets/storybook-maggie.webp.asset.json';
import matteo from '@/assets/storybook-matteo.webp.asset.json';
import riley from '@/assets/storybook-riley.webp.asset.json';
import artie from '@/assets/storybook-artie.webp.asset.json';
export const characters = [
  { name: 'Maggie', image: assetUrl(maggie.url), to: '/characters#maggie', role: 'A little pup. A big heart.', description: "Our curious storyteller shares Bible stories and the wonder of God's love." },
  { name: 'Matteo', image: assetUrl(matteo.url), to: '/matteo', role: 'Every day, a new adventure.', description: "Maggie's little companion discovers faith, friendship and a world of adventures." },
  { name: 'Riley', image: assetUrl(riley.url), to: '/riley', role: 'Big questions. Bright ideas.', description: 'The tech-curious kid exploring how computers learn alongside Maggie.' },
  { name: 'Artie', image: assetUrl(artie.url), to: '/artie', role: 'A very clever robot friend.', description: 'The AI robot who joins Maggie and Riley in their talking and thinking adventures.' },
];
export const gameLinks = [
  { name: "Pilgrim's Progress", href: 'https://booksbymaggie.com/pilgrim', screenshot: './images/pilgrim/Image_3.webp', Icon: Compass, description: 'Journey with Maggie and Matteo toward the Celestial City.', limited: true, image: assetUrl(matteo.url) },
  { name: 'Wonderland', href: 'https://booksbymaggie.com/wonderland', screenshot: './images/games/wonderland.webp', Icon: Wand2, description: 'Step through the looking glass with Maggie and Matteo.', image: assetUrl(maggie.url) },
  { name: 'Princess and the Goblin', href: 'https://booksbymaggie.com/princess', screenshot: './images/games/princess.webp', Icon: Crown, description: "Join Maggie's brave new adventure.", image: assetUrl(maggie.url) },
  { name: "Maggie's Sacred Labyrinth", href: 'https://maggie-s-sacred-labyrinth.ai.studio', screenshot: './images/games/labyrinth.webp', Icon: Waypoints, description: 'Explore Biblical mazes, treasures and hidden secrets with 3D Maggie.', image: assetUrl(maggie.url) },
  { name: 'Word Meadow', href: 'https://booksbymaggie.com/word', screenshot: './images/games/word.webp', Icon: Sprout, description: 'A new word adventure in the meadow.', image: assetUrl(riley.url) },
];
export const bookRoutes: Record<string, string> = {
  creation:'/books/creation', noah:'/books/noahs-ark', jonah:'/books/jonah', 'gods-love':'/books/gods-love',
  'why-am-i-here':'/books/why-am-i-here', gllh:'/books/gods-love-little-hearts', gnlh:'/books/good-news-little-hearts',
  'ai-adventures-book2':'/books/ai-adventures-book-2', 'ai-adventures':'/books/ai-adventures',
  thanksgiving:'/books/thanksgiving', christmas:'/books/christmas', easter:'/books/easter', 'independence-day':'/books/independence-day',
};
// Landing-page shelf order and the short spine titles shown under each cover.
export const shelfOrder = ['gnlh', 'gllh', 'why-am-i-here', 'creation', 'noah', 'jonah', 'gods-love', 'ai-adventures-book2', 'ai-adventures', 'thanksgiving', 'christmas', 'independence-day', 'easter', 'bible-heroes'];
export const shelfTitles: Record<string, string> = {
  gnlh: 'Good News for Little Hearts',
  gllh: "God's Love for Little Hearts",
  'why-am-i-here': 'Why Am I Here? Who Am I?',
  creation: 'Creation',
  noah: "Noah's Ark",
  jonah: 'Jonah',
  'gods-love': "God's Love",
  'ai-adventures-book2': "Maggie's AI Adventure — Book 2",
  'ai-adventures': 'AI Adventures with Maggie',
  thanksgiving: 'The First Thanksgiving',
  christmas: 'Christmas as told by Maggie',
  'independence-day': 'Independence Day',
  easter: 'The Easter Story',
  'bible-heroes': 'Bible Heroes and Heroines',
};
