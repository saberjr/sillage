import { SQLiteDatabase } from 'expo-sqlite';
import { FragranceRepository } from './repositories/FragranceRepository';
import { NoteRepository } from './repositories/NoteRepository';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getPriceTier(brand: string): 'budget' | 'mid' | 'premium' | 'niche' {
  const b = brand.toLowerCase();
  const niche = [
    'xerjoff', 'creed', 'maison-francis-kurkdjian', 'byredo', 'tom-ford',
    'le-labo', 'roja-dove', 'frederic-malle', 'tiziana-terenzi',
    'juliette-has-a-gun', 'by-kilian', 'franck-boclet', 'maison-martin-margiela',
  ];
  const premium = [
    'dior', 'chanel', 'guerlain', 'hermes', 'yves-saint-laurent', 'givenchy',
    'lancome', 'armani', 'versace', 'prada', 'gucci', 'burberry', 'paco-rabanne',
    'dolce-gabbana', 'givenchy', 'carolina-herrera', 'marc-jacobs', 'chloe',
    'tiffany', 'hugo-boss', 'ralph-lauren', 'calvin-klein', 'mugler',
    'azzaro', 'donna-karan', 'agent-provocateur', 'cacharel', 'lanvin',
  ];
  const budget = [
    'zara', 'h&m', 'primark', 'avon', 'axe', 'revlon', 'elizabeth-arden',
    'yves-rocher', 'o-boticario', 'moschino', 'joop', 'kenzo', 'davidoff',
    'clinique', 'beyonce', 'jennifer-lopez', 'paris-hilton', 'mont-blanc',
    'anna-sui', 'adidas', 'oriflame', 'escada', 'bruno-banani', 'jean-paul-gaultier',
  ];
  if (niche.includes(b)) return 'niche';
  if (premium.includes(b)) return 'premium';
  if (budget.includes(b)) return 'budget';
  return 'mid';
}

function mapGender(gender: string): 'masculine' | 'feminine' | 'unisex' {
  if (gender === 'men') return 'masculine';
  if (gender === 'women') return 'feminine';
  return 'unisex';
}

function getSeason(accords: string[]): string {
  const joined = accords.join(' ').toLowerCase();
  const hasWarm = /warm|oriental|vanilla|amber|oud|tobacco|spicy|sweet|woody|smoky|caramel|patchouli/.test(joined);
  const hasFresh = /fresh|aquatic|citrus|marine|ozonic|green|clean/.test(joined);
  if (hasWarm && !hasFresh) return 'autumn,winter';
  if (hasFresh && !hasWarm) return 'spring,summer';
  return 'all';
}

function getLongevity(accords: string[]): number {
  const joined = accords.join(' ').toLowerCase();
  if (/oud|resinous|amber|tobacco|leather|woody/.test(joined)) return 8;
  if (/oriental|vanilla|patchouli|musk|smoky/.test(joined)) return 7;
  if (/floral|fruity|sweet/.test(joined)) return 5;
  if (/fresh|citrus|aquatic|green/.test(joined)) return 4;
  return 5;
}

function getSillageRating(ratingValue: number): number {
  // Scale 1-5 Fragrantica rating → 1-10 sillage rating
  return Math.round(ratingValue * 2 * 10) / 10;
}

// ---------------------------------------------------------------------------
// Seed data — 52 real fragrances parsed from fra_cleaned.csv
// ---------------------------------------------------------------------------

interface SeedFragrance {
  name: string;
  brand: string;
  country: string;
  gender: string;
  rating: number;
  count: number;
  year: number | null;
  top: string;
  middle: string;
  base: string;
  accord1: string;
  accord2: string;
  accord3: string;
  accord4: string;
  accord5: string;
  url: string;
}

const SEED_FRAGRANCES: SeedFragrance[] = [
  // --- UNISEX ---
  {
    name: 'cocaine', brand: 'franck-boclet', country: 'France', gender: 'unisex',
    rating: 3.21, count: 2800, year: 2017,
    top: 'caramel, tobacco, bitter orange, red berries',
    middle: 'tuberose, lily, orchid',
    base: 'monoi oil, vanilla, patchouli',
    accord1: 'white floral', accord2: 'tuberose', accord3: 'sweet', accord4: 'caramel', accord5: 'tropical',
    url: 'https://www.fragrantica.com/perfume/franck-boclet/cocaine-44128.html',
  },
  {
    name: 'kirke', brand: 'tiziana-terenzi', country: 'Italy', gender: 'unisex',
    rating: 3.39, count: 6518, year: 2015,
    top: 'passionfruit, peach, pear, raspberry, cassis, sand',
    middle: 'lily-of-the-valley',
    base: 'musk, sandalwood, vanilla, patchouli, heliotrope',
    accord1: 'fruity', accord2: 'sweet', accord3: 'musky', accord4: 'powdery', accord5: 'fresh',
    url: 'https://www.fragrantica.com/perfume/tiziana-terenzi/kirke-32172.html',
  },
  {
    name: 'autumn-vibes', brand: 'maison-martin-margiela', country: 'France', gender: 'unisex',
    rating: 3.45, count: 2619, year: 2021,
    top: 'cardamom, pink pepper',
    middle: 'nutmeg, maple, carrot seeds',
    base: 'cedar, moss',
    accord1: 'woody', accord2: 'powdery', accord3: 'fresh spicy', accord4: 'warm spicy', accord5: 'mossy',
    url: 'https://www.fragrantica.com/perfume/maison-martin-margiela/autumn-vibes-67789.html',
  },
  {
    name: 'vanilla-vibes', brand: 'juliette-has-a-gun', country: 'France', gender: 'unisex',
    rating: 3.64, count: 4473, year: 2019,
    top: 'salt',
    middle: 'vanilla absolute, orchid',
    base: 'tonka bean, sandalwood, musk, benzoin',
    accord1: 'vanilla', accord2: 'salty', accord3: 'powdery', accord4: 'sweet', accord5: 'amber',
    url: 'https://www.fragrantica.com/perfume/juliette-has-a-gun/vanilla-vibes-54878.html',
  },
  {
    name: 'dkny-be-delicious', brand: 'donna-karan', country: 'USA', gender: 'unisex',
    rating: 3.60, count: 14952, year: 2004,
    top: 'cucumber, grapefruit, magnolia',
    middle: 'green apple, lily-of-the-valley, tuberose, violet, rose',
    base: 'woodsy notes, sandalwood, amber',
    accord1: 'green', accord2: 'fruity', accord3: 'aquatic', accord4: 'ozonic', accord5: 'fresh',
    url: 'https://www.fragrantica.com/perfume/donna-karan/dkny-be-delicious-498.html',
  },
  // --- WOMEN ---
  {
    name: 'kenzo-world', brand: 'kenzo', country: 'France', gender: 'women',
    rating: 3.29, count: 2981, year: 2016,
    top: 'red fruits',
    middle: 'peony, floral notes, egyptian jasmine',
    base: 'ambroxan',
    accord1: 'floral', accord2: 'fruity', accord3: 'fresh', accord4: 'amber', accord5: 'musky',
    url: 'https://www.fragrantica.com/perfume/kenzo/kenzo-world-40278.html',
  },
  {
    name: 'red-door', brand: 'elizabeth-arden', country: 'USA', gender: 'women',
    rating: 3.30, count: 3908, year: 1989,
    top: 'rose, orange blossom, plum, violet, peach, anise',
    middle: 'honey, carnation, rose, tuberose, ylang-ylang, jasmine, lily, lily-of-the-valley, freesia, orchid',
    base: 'sandalwood, amber, benzoin, musk, heliotrope, vetiver, cedar',
    accord1: 'floral', accord2: 'white floral', accord3: 'sweet', accord4: 'powdery', accord5: 'woody',
    url: 'https://www.fragrantica.com/perfume/elizabeth-arden/red-door-86.html',
  },
  {
    name: 'joy-by-dior', brand: 'dior', country: 'France', gender: 'women',
    rating: 3.38, count: 4346, year: 2018,
    top: 'bergamot, mandarin orange',
    middle: 'jasmine, grasse rose, peach, cassis',
    base: 'white musk, sandalwood, cedar, patchouli, benzoin',
    accord1: 'citrus', accord2: 'woody', accord3: 'powdery', accord4: 'white floral', accord5: 'musky',
    url: 'https://www.fragrantica.com/perfume/dior/joy-by-dior-51285.html',
  },
  {
    name: 'sunflowers', brand: 'elizabeth-arden', country: 'USA', gender: 'women',
    rating: 3.44, count: 5197, year: 1993,
    top: 'melon, peach, orange blossom, lemon, mandarin orange, bergamot, brazilian rosewood',
    middle: 'cyclamen, osmanthus, rose, jasmine, orris root',
    base: 'sandalwood, musk, amber, oakmoss, cedar',
    accord1: 'fruity', accord2: 'citrus', accord3: 'floral', accord4: 'fresh', accord5: 'woody',
    url: 'https://www.fragrantica.com/perfume/elizabeth-arden/sunflowers-1701.html',
  },
  {
    name: 'lola', brand: 'marc-jacobs', country: 'USA', gender: 'women',
    rating: 3.49, count: 3613, year: 2009,
    top: 'pink pepper, pear, grapefruit',
    middle: 'rose, peony, geranium',
    base: 'vanilla, musk, tonka bean',
    accord1: 'rose', accord2: 'floral', accord3: 'sweet', accord4: 'vanilla', accord5: 'fresh',
    url: 'https://www.fragrantica.com/perfume/marc-jacobs/lola-6166.html',
  },
  {
    name: 'comme-une-evidence', brand: 'yves-rocher', country: 'France', gender: 'women',
    rating: 3.50, count: 5085, year: 2003,
    top: 'rhubarb, violet leaf',
    middle: 'lily-of-the-valley, rose',
    base: 'oakmoss, patchouli, musk',
    accord1: 'white floral', accord2: 'green', accord3: 'rose', accord4: 'mossy', accord5: 'earthy',
    url: 'https://www.fragrantica.com/perfume/yves-rocher/comme-une-evidence-2167.html',
  },
  {
    name: 'anais-anais', brand: 'cacharel', country: 'France', gender: 'women',
    rating: 3.51, count: 8756, year: 1978,
    top: 'white lily, hyacinth, honeysuckle, galbanum, orange blossom, lavender, bergamot, black currant, lemon',
    middle: 'lily, lily-of-the-valley, moroccan jasmine, carnation, honeysuckle, tuberose, ylang-ylang, iris, rose, orris root',
    base: 'oakmoss, incense, musk, leather, sandalwood, vetiver, cedar, patchouli, amber',
    accord1: 'white floral', accord2: 'floral', accord3: 'green', accord4: 'woody', accord5: 'earthy',
    url: 'https://www.fragrantica.com/perfume/cacharel/anais-anais-236.html',
  },
  {
    name: 'dolce', brand: 'dolce-gabbana', country: 'Italy', gender: 'women',
    rating: 3.54, count: 4801, year: 2014,
    top: 'neroli, papaya flower',
    middle: 'water lily, narcissus, amaryllis',
    base: 'musk, cashmeran',
    accord1: 'floral', accord2: 'musky', accord3: 'fresh', accord4: 'powdery', accord5: 'aquatic',
    url: 'https://www.fragrantica.com/perfume/dolce-gabbana/dolce-22955.html',
  },
  {
    name: 'heat', brand: 'beyonce', country: 'USA', gender: 'women',
    rating: 3.55, count: 3584, year: 2010,
    top: 'peach, orchid, magnolia, neroli',
    middle: 'almond, macarons, musk, honeysuckle',
    base: 'amber, tonka bean, sequoia',
    accord1: 'sweet', accord2: 'fruity', accord3: 'amber', accord4: 'almond', accord5: 'floral',
    url: 'https://www.fragrantica.com/perfume/beyonce/heat-7745.html',
  },
  {
    name: 'far-away', brand: 'avon', country: 'USA', gender: 'women',
    rating: 3.56, count: 5832, year: 1994,
    top: 'coconut, ylang-ylang, peach, karo karounde, orange',
    middle: 'jasmine, gardenia, violet, freesia, osmanthus, rose',
    base: 'vanilla, sandalwood, amber, musk',
    accord1: 'vanilla', accord2: 'powdery', accord3: 'sweet', accord4: 'white floral', accord5: 'woody',
    url: 'https://www.fragrantica.com/perfume/avon/far-away-4908.html',
  },
  {
    name: 'angel', brand: 'mugler', country: 'France', gender: 'women',
    rating: 3.57, count: 29722, year: 1992,
    top: 'cotton candy, coconut, cassis, melon, jasmine, bergamot, pineapple, mandarin orange',
    middle: 'honey, red berries, blackberry, plum, apricot, peach, jasmine, nutmeg, orchid, caraway, rose',
    base: 'patchouli, chocolate, caramel, vanilla, tonka bean, amber, musk, sandalwood',
    accord1: 'sweet', accord2: 'patchouli', accord3: 'fruity', accord4: 'warm spicy', accord5: 'caramel',
    url: 'https://www.fragrantica.com/perfume/mugler/angel-704.html',
  },
  {
    name: 'clinique-happy', brand: 'clinique', country: 'USA', gender: 'women',
    rating: 3.57, count: 7206, year: 1998,
    top: 'orange, blood grapefruit, indian mandarin, bergamot, apple, plum',
    middle: 'lily-of-the-valley, freesia, orchid, rose',
    base: 'mimosa, lily, magnolia, musk, amber',
    accord1: 'citrus', accord2: 'floral', accord3: 'white floral', accord4: 'sweet', accord5: 'fresh spicy',
    url: 'https://www.fragrantica.com/perfume/clinique/clinique-happy-372.html',
  },
  {
    name: 'cool-water-women', brand: 'davidoff', country: 'Switzerland', gender: 'women',
    rating: 3.59, count: 8803, year: 1996,
    top: 'melon, lotus, lemon, pineapple, quince, calone, lily, black currant',
    middle: 'lotus, water lily, lily-of-the-valley, jasmine, honey, hawthorn, rose',
    base: 'musk, vetiver, violet root, raspberry, blackberry, peach, sandalwood, vanilla',
    accord1: 'fresh', accord2: 'floral', accord3: 'fruity', accord4: 'aquatic', accord5: 'ozonic',
    url: 'https://www.fragrantica.com/perfume/davidoff/cool-water-508.html',
  },
  {
    name: 'gucci-bamboo', brand: 'gucci', country: 'Italy', gender: 'women',
    rating: 3.59, count: 4271, year: 2015,
    top: 'bergamot',
    middle: 'casablanca lily, ylang-ylang, orange blossom',
    base: 'sandalwood, tahitian vanilla, amber',
    accord1: 'white floral', accord2: 'citrus', accord3: 'woody', accord4: 'yellow floral', accord5: 'sweet',
    url: 'https://www.fragrantica.com/perfume/gucci/gucci-bamboo-30815.html',
  },
  {
    name: 'agent-provocateur', brand: 'agent-provocateur', country: 'UK', gender: 'women',
    rating: 3.59, count: 6357, year: 2000,
    top: 'indian saffron, magnolia',
    middle: 'moroccan rose, vetiver, egyptian jasmine, gardenia',
    base: 'musk, cedar, amber',
    accord1: 'rose', accord2: 'musky', accord3: 'woody', accord4: 'warm spicy', accord5: 'floral',
    url: 'https://www.fragrantica.com/perfume/agent-provocateur/agent-provocateur-205.html',
  },
  {
    name: 'flower-by-kenzo', brand: 'kenzo', country: 'France', gender: 'women',
    rating: 3.62, count: 13967, year: 2000,
    top: 'bulgarian rose, hawthorn, black currant, mandarin orange',
    middle: 'parma violet, rose, opoponax, jasmine',
    base: 'vanilla, white musk, incense',
    accord1: 'powdery', accord2: 'floral', accord3: 'violet', accord4: 'rose', accord5: 'amber',
    url: 'https://www.fragrantica.com/perfume/kenzo/flower-by-kenzo-72.html',
  },
  {
    name: 'lady-million', brand: 'paco-rabanne', country: 'Spain', gender: 'women',
    rating: 3.62, count: 12921, year: 2010,
    top: 'raspberry, neroli, amalfi lemon',
    middle: 'jasmine, african orange flower, gardenia',
    base: 'white honey, patchouli, amber',
    accord1: 'white floral', accord2: 'sweet', accord3: 'honey', accord4: 'citrus', accord5: 'fruity',
    url: 'https://www.fragrantica.com/perfume/paco-rabanne/lady-million-9045.html',
  },
  {
    name: 'la-vie-est-belle', brand: 'lancome', country: 'France', gender: 'women',
    rating: 3.64, count: 28982, year: 2012,
    top: 'black currant, pear',
    middle: 'iris, jasmine, orange blossom',
    base: 'praline, vanilla, patchouli, tonka bean',
    accord1: 'sweet', accord2: 'vanilla', accord3: 'fruity', accord4: 'patchouli', accord5: 'woody',
    url: 'https://www.fragrantica.com/perfume/lancome/la-vie-est-belle-14982.html',
  },
  {
    name: 'tresor', brand: 'lancome', country: 'France', gender: 'women',
    rating: 3.64, count: 12043, year: 1990,
    top: 'peach, rose, apricot blossom, lilac, pineapple, lily-of-the-valley, bergamot',
    middle: 'rose, iris, heliotrope, jasmine',
    base: 'peach, apricot, vanilla, sandalwood, amber, musk',
    accord1: 'fruity', accord2: 'powdery', accord3: 'floral', accord4: 'sweet', accord5: 'rose',
    url: 'https://www.fragrantica.com/perfume/lancome/tresor-172.html',
  },
  {
    name: 'eternity', brand: 'calvin-klein', country: 'USA', gender: 'women',
    rating: 3.63, count: 8158, year: 1988,
    top: 'green notes, freesia, sage, citruses, mandarin orange',
    middle: 'carnation, lily, lily-of-the-valley, narcissus, marigold, violet, rose, jasmine',
    base: 'musk, heliotrope, sandalwood, amber, patchouli',
    accord1: 'floral', accord2: 'white floral', accord3: 'green', accord4: 'aromatic', accord5: 'warm spicy',
    url: 'https://www.fragrantica.com/perfume/calvin-klein/eternity-257.html',
  },
  {
    name: 'glow', brand: 'jennifer-lopez', country: 'USA', gender: 'women',
    rating: 3.63, count: 5283, year: 2002,
    top: 'neroli, orange blossom, grapefruit',
    middle: 'jasmine, rose, tuberose',
    base: 'musk, sandalwood, orris root, amber, vanilla',
    accord1: 'white floral', accord2: 'citrus', accord3: 'musky', accord4: 'powdery', accord5: 'rose',
    url: 'https://www.fragrantica.com/perfume/jennifer-lopez/glow-869.html',
  },
  {
    name: 'eden', brand: 'cacharel', country: 'France', gender: 'women',
    rating: 3.63, count: 7766, year: 1994,
    top: 'peach, bergamot, mandarin orange, lemon',
    middle: 'water lily, mimosa, tuberose, melon, lotus, pineapple, jasmine, lily-of-the-valley, rose',
    base: 'patchouli, black locust, sandalwood, cedar, tonka bean',
    accord1: 'white floral', accord2: 'floral', accord3: 'woody', accord4: 'sweet', accord5: 'aquatic',
    url: 'https://www.fragrantica.com/perfume/cacharel/eden-244.html',
  },
  {
    name: 'white-diamonds', brand: 'elizabeth-taylor', country: 'USA', gender: 'women',
    rating: 3.43, count: 3050, year: 1991,
    top: 'aldehydes, lily, neroli, orange, bergamot',
    middle: 'egyptian tuberose, jasmine, ylang-ylang, narcissus, carnation, italian orris root, turkish rose, cinnamon',
    base: 'amber, musk, sandalwood, oakmoss, patchouli',
    accord1: 'white floral', accord2: 'aldehydic', accord3: 'woody', accord4: 'yellow floral', accord5: 'fresh',
    url: 'https://www.fragrantica.com/perfume/elizabeth-taylor/white-diamonds-887.html',
  },
  {
    name: 'red-jeans', brand: 'versace', country: 'Italy', gender: 'women',
    rating: 3.53, count: 3145, year: 1994,
    top: 'peach, apricot, freesia, black currant',
    middle: 'rose, violet, lily-of-the-valley, water lily, ylang-ylang',
    base: 'musk, vanilla, sandalwood',
    accord1: 'floral', accord2: 'fruity', accord3: 'powdery', accord4: 'rose', accord5: 'sweet',
    url: 'https://www.fragrantica.com/perfume/versace/red-jeans-638.html',
  },
  {
    name: 'moment-de-bonheur', brand: 'yves-rocher', country: 'France', gender: 'women',
    rating: 3.53, count: 3494, year: 2011,
    top: 'green notes, geranium',
    middle: 'rose',
    base: 'virginia cedar, patchouli',
    accord1: 'rose', accord2: 'green', accord3: 'fresh spicy', accord4: 'woody', accord5: 'aromatic',
    url: 'https://www.fragrantica.com/perfume/yves-rocher/moment-de-bonheur-13041.html',
  },
  {
    name: 'good-fortune', brand: 'viktor-rolf', country: 'Netherlands', gender: 'women',
    rating: 3.44, count: 1739, year: 2022,
    top: 'bergamot, pink pepper',
    middle: 'jasmine, tuberose, daffodil',
    base: 'vetiver, musk, sandalwood',
    accord1: 'white floral', accord2: 'vanilla', accord3: 'citrus', accord4: 'fresh spicy', accord5: 'musky',
    url: 'https://www.fragrantica.com/perfume/viktor-rolf/good-fortune-71665.html',
  },
  {
    name: 'dot', brand: 'marc-jacobs', country: 'USA', gender: 'women',
    rating: 3.63, count: 3361, year: 2012,
    top: 'red berries, pitahaya, honeysuckle',
    middle: 'coconut, jasmine, orange blossom',
    base: 'driftwood, musk, vanilla',
    accord1: 'fruity', accord2: 'white floral', accord3: 'tropical', accord4: 'sweet', accord5: 'fresh',
    url: 'https://www.fragrantica.com/perfume/marc-jacobs/dot-14781.html',
  },
  {
    name: 'honey', brand: 'marc-jacobs', country: 'USA', gender: 'women',
    rating: 3.62, count: 2459, year: 2013,
    top: 'punch, pear, mandarin orange',
    middle: 'honeysuckle, orange blossom, peach',
    base: 'honey, vanilla, woodsy notes',
    accord1: 'fruity', accord2: 'sweet', accord3: 'white floral', accord4: 'honey', accord5: 'citrus',
    url: 'https://www.fragrantica.com/perfume/marc-jacobs/honey-18272.html',
  },
  // --- MEN ---
  {
    name: 'joop-homme', brand: 'joop', country: 'Germany', gender: 'men',
    rating: 3.43, count: 10087, year: 1989,
    top: 'orange blossom, mandarin orange, bergamot, amalfi lemon',
    middle: 'cinnamon, heliotrope, jasmine, cardamom, lily-of-the-valley',
    base: 'vanilla, tonka bean, sandalwood, patchouli, honey, tobacco, vetiver',
    accord1: 'vanilla', accord2: 'warm spicy', accord3: 'white floral', accord4: 'powdery', accord5: 'cinnamon',
    url: 'https://www.fragrantica.com/perfume/joop/joop-homme-1251.html',
  },
  {
    name: 'phantom', brand: 'paco-rabanne', country: 'Spain', gender: 'men',
    rating: 3.49, count: 4562, year: 2021,
    top: 'lavender, lemon zest, amalfi lemon',
    middle: 'lavender, earthy notes, apple, smoke, patchouli',
    base: 'vanilla, lavender, vetiver',
    accord1: 'citrus', accord2: 'vanilla', accord3: 'lavender', accord4: 'earthy', accord5: 'aromatic',
    url: 'https://www.fragrantica.com/perfume/paco-rabanne/phantom-68226.html',
  },
  {
    name: 'bad-boy', brand: 'carolina-herrera', country: 'USA', gender: 'men',
    rating: 3.64, count: 3443, year: 2019,
    top: 'white pepper, bergamot, pink pepper',
    middle: 'cedarwood, clary sage',
    base: 'tonka bean, cacao',
    accord1: 'warm spicy', accord2: 'fresh spicy', accord3: 'cacao', accord4: 'vanilla', accord5: 'aromatic',
    url: 'https://www.fragrantica.com/perfume/carolina-herrera/bad-boy-55449.html',
  },
  {
    name: 'invictus', brand: 'paco-rabanne', country: 'Spain', gender: 'men',
    rating: 3.73, count: 10726, year: 2013,
    top: 'sea notes, grapefruit, mandarin orange',
    middle: 'bay leaf, jasmine',
    base: 'ambergris, guaiac wood, oakmoss, patchouli',
    accord1: 'citrus', accord2: 'marine', accord3: 'aromatic', accord4: 'fresh spicy', accord5: 'woody',
    url: 'https://www.fragrantica.com/perfume/paco-rabanne/invictus-18471.html',
  },
  {
    name: '1-million', brand: 'paco-rabanne', country: 'Spain', gender: 'men',
    rating: 3.73, count: 19107, year: 2008,
    top: 'blood mandarin, grapefruit, mint',
    middle: 'cinnamon, spicy notes, rose',
    base: 'amber, leather, woody notes, indian patchouli',
    accord1: 'warm spicy', accord2: 'cinnamon', accord3: 'citrus', accord4: 'amber', accord5: 'woody',
    url: 'https://www.fragrantica.com/perfume/paco-rabanne/1-million-3747.html',
  },
  {
    name: 'kouros', brand: 'yves-saint-laurent', country: 'France', gender: 'men',
    rating: 3.64, count: 7401, year: 1981,
    top: 'aldehydes, coriander, clary sage, artemisia, bergamot',
    middle: 'patchouli, carnation, geranium, vetiver, cinnamon, jasmine, orris root, lavender',
    base: 'civet, honey, leather, musk, oakmoss, amber, tonka bean, vanilla',
    accord1: 'musky', accord2: 'animalic', accord3: 'aromatic', accord4: 'powdery', accord5: 'honey',
    url: 'https://www.fragrantica.com/perfume/yves-saint-laurent/kouros-735.html',
  },
  {
    name: 'boss-the-scent', brand: 'hugo-boss', country: 'Germany', gender: 'men',
    rating: 3.72, count: 3133, year: 2015,
    top: 'ginger, mandarin orange, bergamot',
    middle: 'maninka, lavender',
    base: 'leather, woody notes',
    accord1: 'citrus', accord2: 'leather', accord3: 'warm spicy', accord4: 'lavender', accord5: 'woody',
    url: 'https://www.fragrantica.com/perfume/hugo-boss/boss-the-scent-31445.html',
  },
  {
    name: 'eternity-for-men', brand: 'calvin-klein', country: 'USA', gender: 'men',
    rating: 3.79, count: 5360, year: 1990,
    top: 'lavender, lemon, bergamot, mandarin orange',
    middle: 'sage, juniper berries, basil, geranium, jasmine, coriander, orange blossom',
    base: 'sandalwood, musk, vetiver, brazilian rosewood, amber',
    accord1: 'aromatic', accord2: 'citrus', accord3: 'fresh spicy', accord4: 'woody', accord5: 'lavender',
    url: 'https://www.fragrantica.com/perfume/calvin-klein/eternity-for-men-258.html',
  },
  {
    name: 'euphoria-men', brand: 'calvin-klein', country: 'USA', gender: 'men',
    rating: 3.79, count: 3292, year: 2006,
    top: 'ginger, pepper',
    middle: 'black basil, sage, cedar',
    base: 'amber, suede, brazilian redwood, patchouli',
    accord1: 'fresh spicy', accord2: 'warm spicy', accord3: 'aromatic', accord4: 'woody', accord5: 'herbal',
    url: 'https://www.fragrantica.com/perfume/calvin-klein/euphoria-men-799.html',
  },
  {
    name: 'wanted', brand: 'azzaro', country: 'France', gender: 'men',
    rating: 3.81, count: 3829, year: 2016,
    top: 'lemon, ginger, lavender, mint',
    middle: 'apple, juniper, guatemalan cardamom, geranium',
    base: 'tonka bean, amberwood, haitian vetiver',
    accord1: 'aromatic', accord2: 'warm spicy', accord3: 'citrus', accord4: 'amber', accord5: 'woody',
    url: 'https://www.fragrantica.com/perfume/azzaro/wanted-38686.html',
  },
  {
    name: 'blue-jeans', brand: 'versace', country: 'Italy', gender: 'men',
    rating: 3.82, count: 7864, year: 1994,
    top: 'citruses, bergamot, juniper, anise, brazilian rosewood, basil',
    middle: 'lavender, rose, carnation, jasmine, heliotrope, geranium, sage, fir',
    base: 'vanilla, tonka bean, sandalwood, iris, musk, amber, cedar, patchouli, vetiver',
    accord1: 'aromatic', accord2: 'fresh spicy', accord3: 'woody', accord4: 'citrus', accord5: 'vanilla',
    url: 'https://www.fragrantica.com/perfume/versace/blue-jeans-637.html',
  },
  {
    name: 'hugo', brand: 'hugo-boss', country: 'Germany', gender: 'men',
    rating: 3.85, count: 4633, year: 1995,
    top: 'green apple, mint, lavender, grapefruit, basil',
    middle: 'sage, geranium, carnation, jasmine',
    base: 'fir, cedar, patchouli',
    accord1: 'aromatic', accord2: 'fresh spicy', accord3: 'green', accord4: 'woody', accord5: 'fresh',
    url: 'https://www.fragrantica.com/perfume/hugo-boss/hugo-570.html',
  },
  {
    name: 'polo', brand: 'ralph-lauren', country: 'USA', gender: 'men',
    rating: 3.85, count: 5534, year: 1978,
    top: 'juniper berries, basil, artemisia, caraway, coriander, bergamot',
    middle: 'pine tree needles, leather, chamomile, pepper, carnation, geranium, jasmine, rose',
    base: 'tobacco, oakmoss, patchouli, cedar, vetiver, musk, amber',
    accord1: 'woody', accord2: 'aromatic', accord3: 'fresh spicy', accord4: 'tobacco', accord5: 'earthy',
    url: 'https://www.fragrantica.com/perfume/ralph-lauren/polo-890.html',
  },
  {
    name: 'k-by-dolce-gabbana', brand: 'dolce-gabbana', country: 'Italy', gender: 'men',
    rating: 3.59, count: 2991, year: 2019,
    top: 'juniper berries, citruses, blood orange, sicilian lemon',
    middle: 'pimento, lavender, clary sage, geranium',
    base: 'vetiver, cedar, patchouli',
    accord1: 'aromatic', accord2: 'citrus', accord3: 'woody', accord4: 'fresh spicy', accord5: 'warm spicy',
    url: 'https://www.fragrantica.com/perfume/dolce-gabbana/k-by-dolce-gabbana-56358.html',
  },
  {
    name: 'dolce-gabbana-pour-homme-intenso', brand: 'dolce-gabbana', country: 'Italy', gender: 'men',
    rating: 3.78, count: 3009, year: 2014,
    top: 'lavender, water notes, basil, geranium, marigold',
    middle: 'tobacco, hay, clary sage, moepel accord, bran',
    base: 'sandalwood, cypress, musk, amber, labdanum',
    accord1: 'aromatic', accord2: 'fresh spicy', accord3: 'herbal', accord4: 'lavender', accord5: 'green',
    url: 'https://www.fragrantica.com/perfume/dolce-gabbana/dolce-gabbana-pour-homme-intenso-28935.html',
  },
  {
    name: 'guilty-pour-homme', brand: 'gucci', country: 'Italy', gender: 'men',
    rating: 3.65, count: 3611, year: 2011,
    top: 'lavender, amalfi lemon',
    middle: 'african orange flower',
    base: 'virginia cedar, patchouli, vanilla',
    accord1: 'citrus', accord2: 'lavender', accord3: 'woody', accord4: 'white floral', accord5: 'aromatic',
    url: 'https://www.fragrantica.com/perfume/gucci/guilty-pour-homme-11037.html',
  },
  {
    name: 'ck-in2u-for-him', brand: 'calvin-klein', country: 'USA', gender: 'men',
    rating: 3.56, count: 2337, year: 2007,
    top: 'lemon, tomato leaf',
    middle: 'cacao pod',
    base: 'cedar, white musk, vetiver',
    accord1: 'aromatic', accord2: 'citrus', accord3: 'cacao', accord4: 'woody', accord5: 'warm spicy',
    url: 'https://www.fragrantica.com/perfume/calvin-klein/ck-in2u-for-him-933.html',
  },
];

// ---------------------------------------------------------------------------
// Seed function
// ---------------------------------------------------------------------------

export async function seedDatabase(db: SQLiteDatabase): Promise<void> {
  const fragranceRepo = new FragranceRepository(db);
  const noteRepo = new NoteRepository(db);

  const existingCount = await fragranceRepo.count();
  if (existingCount > 0) {
    return; // already seeded
  }

  for (const raw of SEED_FRAGRANCES) {
    const accords = [raw.accord1, raw.accord2, raw.accord3, raw.accord4, raw.accord5];

    const fragranceData = {
      name: raw.name,
      brand: raw.brand,
      country: raw.country,
      year: raw.year,
      gender_lean: mapGender(raw.gender),
      season: getSeason(accords),
      occasion: 'all',
      longevity: getLongevity(accords),
      sillage_rating: getSillageRating(raw.rating),
      price_tier: getPriceTier(raw.brand),
      image_url: '',
      fragrantica_url: raw.url,
      description: '',
      rating_value: raw.rating,
      rating_count: raw.count,
      accord1: raw.accord1,
      accord2: raw.accord2,
      accord3: raw.accord3,
      accord4: raw.accord4,
      accord5: raw.accord5,
    } as const;

    const fragranceId = await fragranceRepo.save(fragranceData);

    // Insert notes
    const noteGroups: Array<{ csv: string; layer: string }> = [
      { csv: raw.top, layer: 'top' },
      { csv: raw.middle, layer: 'middle' },
      { csv: raw.base, layer: 'base' },
    ];

    for (const { csv, layer } of noteGroups) {
      if (!csv) continue;
      const noteNames = csv.split(',').map((n) => n.trim()).filter(Boolean);
      for (const noteName of noteNames) {
        const noteId = await noteRepo.upsertNote(noteName, layer, 'unknown');
        await noteRepo.linkNoteToFragrance(fragranceId, noteId, layer);
      }
    }
  }
}
