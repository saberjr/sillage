export interface AccordWeight {
  [accord: string]: number;
}

export interface QuizChoice {
  label: string;
  emoji: string;
  accords: AccordWeight;
  genders?: string[];
  tags: string[];
}

export interface QuizQuestion {
  id: string;
  stage: number;
  prompt: string;
  choices: QuizChoice[];
}

export const QUESTIONS: QuizQuestion[] = [
  // ── Stage 1 ── Scent world
  {
    id: 'q1_vibe',
    stage: 1,
    prompt: 'What scent world calls to you?',
    choices: [
      {
        label: 'Fresh & Airy',
        emoji: '🌊',
        tags: ['fresh', 'clean', 'light'],
        accords: { fresh: 2, citrus: 1.5, aquatic: 1.5, green: 1, aromatic: 0.5 },
      },
      {
        label: 'Floral & Romantic',
        emoji: '🌸',
        tags: ['floral', 'feminine', 'romantic'],
        accords: { floral: 2, 'white floral': 1.5, rose: 1.5, powdery: 1, sweet: 0.5 },
      },
      {
        label: 'Warm & Sensual',
        emoji: '🔥',
        tags: ['warm', 'sensual', 'oriental'],
        accords: { vanilla: 2, amber: 1.5, 'warm spicy': 1.5, sweet: 1, woody: 0.5 },
      },
      {
        label: 'Dark & Woody',
        emoji: '🌑',
        tags: ['dark', 'woody', 'mysterious'],
        accords: { woody: 2, leather: 1.5, oud: 1.5, smoky: 1, 'warm spicy': 0.5 },
      },
    ],
  },

  // ── Stage 2 ── Gender lean
  {
    id: 'q2_gender',
    stage: 2,
    prompt: 'What energy speaks to you?',
    choices: [
      {
        label: 'Masculine & Bold',
        emoji: '🗿',
        tags: ['masculine', 'bold'],
        accords: { aromatic: 1, woody: 0.5 },
        genders: ['men', 'unisex'],
      },
      {
        label: 'Feminine & Delicate',
        emoji: '🪷',
        tags: ['feminine', 'delicate'],
        accords: { floral: 0.5, powdery: 0.5 },
        genders: ['women', 'unisex'],
      },
      {
        label: 'Androgynous & Free',
        emoji: '⚖️',
        tags: ['unisex', 'versatile'],
        accords: {},
        genders: ['unisex', 'men', 'women'],
      },
    ],
  },

  // ── Stage 3 ── Occasion
  {
    id: 'q3_occasion',
    stage: 3,
    prompt: 'When will you wear it most?',
    choices: [
      {
        label: 'Every day, everywhere',
        emoji: '☀️',
        tags: ['casual', 'everyday'],
        accords: { fresh: 1, citrus: 1, aromatic: 0.5 },
      },
      {
        label: 'Evenings & special moments',
        emoji: '🌙',
        tags: ['evening', 'special'],
        accords: { vanilla: 1, amber: 1, 'warm spicy': 0.5 },
      },
      {
        label: 'Date night & seduction',
        emoji: '❤️‍🔥',
        tags: ['seductive', 'date'],
        accords: { vanilla: 1.5, sweet: 1, leather: 0.5, oud: 0.5 },
      },
      {
        label: 'Office & professional',
        emoji: '💼',
        tags: ['professional', 'clean'],
        accords: { aromatic: 1.5, citrus: 1, woody: 0.5 },
      },
    ],
  },

  // ── Stage 4 ── Intensity
  {
    id: 'q4_intensity',
    stage: 4,
    prompt: 'How much of a statement do you want to make?',
    choices: [
      {
        label: 'Subtle — just a whisper',
        emoji: '🫧',
        tags: ['subtle', 'light'],
        accords: { fresh: 1, citrus: 0.5, powdery: 0.5 },
      },
      {
        label: 'Moderate — noticed up close',
        emoji: '🌿',
        tags: ['moderate', 'balanced'],
        accords: { aromatic: 0.5, woody: 0.5 },
      },
      {
        label: 'Bold — fills the room',
        emoji: '💥',
        tags: ['intense', 'bold'],
        accords: { oud: 1, leather: 1, 'warm spicy': 0.5 },
      },
    ],
  },

  // ── Stage 5 ── Character
  {
    id: 'q5_character',
    stage: 5,
    prompt: 'Which word is most you?',
    choices: [
      {
        label: 'Elegant',
        emoji: '🥂',
        tags: ['elegant', 'refined'],
        accords: { powdery: 1, iris: 1.5, woody: 0.5 },
      },
      {
        label: 'Adventurous',
        emoji: '⚡',
        tags: ['adventurous', 'daring'],
        accords: { aromatic: 1, 'fresh spicy': 1, citrus: 0.5 },
      },
      {
        label: 'Mysterious',
        emoji: '🌙',
        tags: ['mysterious', 'alluring'],
        accords: { oud: 1.5, amber: 1, smoky: 0.5 },
      },
      {
        label: 'Cozy & Comforting',
        emoji: '🕯️',
        tags: ['cozy', 'warm'],
        accords: { vanilla: 1.5, amber: 1, sweet: 0.5 },
      },
      {
        label: 'Fresh & Energetic',
        emoji: '🌟',
        tags: ['energetic', 'vibrant'],
        accords: { citrus: 1.5, fresh: 1, aromatic: 0.5 },
      },
    ],
  },

  // ── Stage 6 ── Season
  {
    id: 'q6_season',
    stage: 6,
    prompt: 'Which season feels most like home?',
    choices: [
      {
        label: 'Spring — blooms & soft rain',
        emoji: '🌷',
        tags: ['spring', 'fresh'],
        accords: { floral: 1.5, green: 1, fresh: 1, citrus: 0.5 },
      },
      {
        label: 'Summer — heat & sea breeze',
        emoji: '☀️',
        tags: ['summer', 'aquatic'],
        accords: { aquatic: 1.5, citrus: 1.5, fresh: 0.5, coconut: 0.5 },
      },
      {
        label: 'Autumn — spice & fallen leaves',
        emoji: '🍂',
        tags: ['autumn', 'spicy', 'woody'],
        accords: { 'warm spicy': 1.5, woody: 1, amber: 1, tobacco: 0.5 },
      },
      {
        label: 'Winter — smoke & candlelight',
        emoji: '❄️',
        tags: ['winter', 'dark', 'warm'],
        accords: { oud: 1.5, vanilla: 1, smoky: 1, leather: 0.5 },
      },
    ],
  },

  // ── Stage 7 ── Base note dry-down
  {
    id: 'q7_base',
    stage: 7,
    prompt: 'What do you want lingering on your skin hours later?',
    choices: [
      {
        label: 'Warm vanilla & resins',
        emoji: '🍮',
        tags: ['gourmand', 'sweet'],
        accords: { vanilla: 2, honey: 1, sweet: 1, balsamic: 0.5 },
      },
      {
        label: 'Deep woods & earth',
        emoji: '🌲',
        tags: ['woody', 'earthy', 'grounded'],
        accords: { woody: 2, earthy: 1, green: 0.5 },
      },
      {
        label: 'Smoked oud & leather',
        emoji: '🖤',
        tags: ['dark', 'oud', 'leather'],
        accords: { oud: 2, leather: 1.5, smoky: 1 },
      },
      {
        label: 'Clean musk & powder',
        emoji: '🤍',
        tags: ['clean', 'musky', 'soft'],
        accords: { musky: 2, powdery: 1.5, fresh: 0.5 },
      },
    ],
  },

  // ── Stage 8 ── Opening / first impression
  {
    id: 'q8_opening',
    stage: 8,
    prompt: 'What should that first spray feel like?',
    choices: [
      {
        label: 'A burst of citrus & brightness',
        emoji: '🍋',
        tags: ['citrus', 'bright', 'energetic'],
        accords: { citrus: 2, 'fresh spicy': 1, fresh: 0.5 },
      },
      {
        label: 'A bloom of soft florals',
        emoji: '🌹',
        tags: ['floral', 'feminine', 'romantic'],
        accords: { floral: 1.5, rose: 1.5, 'white floral': 0.5 },
      },
      {
        label: 'A rush of spice & warmth',
        emoji: '🌶️',
        tags: ['spicy', 'bold', 'warm'],
        accords: { 'warm spicy': 2, 'fresh spicy': 1, aromatic: 0.5 },
      },
      {
        label: 'Something deep & resinous',
        emoji: '🫙',
        tags: ['resinous', 'dark', 'heavy'],
        accords: { amber: 1.5, balsamic: 1, oud: 1 },
      },
    ],
  },

  // ── Stage 9 ── Mood / setting
  {
    id: 'q9_setting',
    stage: 9,
    prompt: 'Pick the scene that resonates most.',
    choices: [
      {
        label: 'Rainy afternoon in a library',
        emoji: '📚',
        tags: ['cozy', 'intellectual', 'woody'],
        accords: { woody: 1.5, leather: 1, smoky: 0.5, aromatic: 0.5 },
      },
      {
        label: 'Sunlit garden in full bloom',
        emoji: '🌻',
        tags: ['floral', 'green', 'bright'],
        accords: { floral: 1.5, green: 1.5, fresh: 0.5 },
      },
      {
        label: 'Luxury hotel lobby at midnight',
        emoji: '🏨',
        tags: ['luxurious', 'amber', 'musky'],
        accords: { amber: 1.5, musky: 1, powdery: 0.5, vanilla: 0.5 },
      },
      {
        label: 'Bonfire on the beach',
        emoji: '🔥',
        tags: ['smoky', 'aquatic', 'warm'],
        accords: { smoky: 1.5, aquatic: 1, citrus: 0.5, amber: 0.5 },
      },
    ],
  },

  // ── Stage 10 ── Projection
  {
    id: 'q10_projection',
    stage: 10,
    prompt: 'How far should your scent travel?',
    choices: [
      {
        label: 'A secret — only those close to you know',
        emoji: '🤫',
        tags: ['intimate', 'skin scent'],
        accords: { musky: 1.5, powdery: 1, fresh: 0.5 },
      },
      {
        label: 'A presence — noticed in conversation',
        emoji: '🗣️',
        tags: ['moderate', 'balanced'],
        accords: { aromatic: 1, floral: 0.5, woody: 0.5 },
      },
      {
        label: 'A statement — remembered long after you leave',
        emoji: '🚀',
        tags: ['powerful', 'lasting'],
        accords: { oud: 1.5, 'warm spicy': 1, leather: 0.5 },
      },
    ],
  },

  // ── Stage 11 ── Note family
  {
    id: 'q11_note_family',
    stage: 11,
    prompt: 'Which note family speaks to your soul?',
    choices: [
      {
        label: 'Sweet & Gourmand (vanilla, caramel, honey)',
        emoji: '🍯',
        tags: ['sweet', 'gourmand'],
        accords: { vanilla: 1.5, honey: 1.5, caramel: 1, sweet: 0.5 },
      },
      {
        label: 'Woody & Earthy (cedar, vetiver, patchouli)',
        emoji: '🪵',
        tags: ['woody', 'earthy'],
        accords: { woody: 2, earthy: 1, aromatic: 0.5 },
      },
      {
        label: 'Exotic & Resinous (oud, incense, amber)',
        emoji: '🪔',
        tags: ['exotic', 'resinous', 'oriental'],
        accords: { oud: 1.5, amber: 1.5, balsamic: 0.5, smoky: 0.5 },
      },
      {
        label: 'Fresh & Herbal (bergamot, mint, basil)',
        emoji: '🌿',
        tags: ['herbal', 'fresh', 'green'],
        accords: { herbal: 1.5, aromatic: 1, citrus: 1, green: 0.5 },
      },
      {
        label: 'Floral & Powdery (rose, iris, violet)',
        emoji: '🌸',
        tags: ['floral', 'powdery', 'feminine'],
        accords: { floral: 1.5, rose: 1, iris: 1, powdery: 0.5 },
      },
    ],
  },

  // ── Stage 12 ── Time of day
  {
    id: 'q12_time',
    stage: 12,
    prompt: 'When does your scent shine brightest?',
    choices: [
      {
        label: 'Morning — crisp & awakening',
        emoji: '🌅',
        tags: ['morning', 'fresh', 'crisp'],
        accords: { citrus: 1.5, fresh: 1, aromatic: 1 },
      },
      {
        label: 'Afternoon — versatile & polished',
        emoji: '🌤️',
        tags: ['daytime', 'balanced'],
        accords: { floral: 1, woody: 0.5, citrus: 0.5 },
      },
      {
        label: 'Evening — deep & warm',
        emoji: '🌆',
        tags: ['evening', 'warm'],
        accords: { amber: 1, 'warm spicy': 1, vanilla: 0.5 },
      },
      {
        label: 'Night — bold & unforgettable',
        emoji: '🌃',
        tags: ['night', 'dark', 'sensual'],
        accords: { oud: 1.5, leather: 1, smoky: 0.5, tobacco: 0.5 },
      },
    ],
  },

  // ── Stage 13 ── Style
  {
    id: 'q13_style',
    stage: 13,
    prompt: 'Your personal style is best described as…',
    choices: [
      {
        label: 'Classic & Timeless',
        emoji: '🎩',
        tags: ['classic', 'refined'],
        accords: { iris: 1, powdery: 1, woody: 0.5, aromatic: 0.5 },
      },
      {
        label: 'Bold & Avant-garde',
        emoji: '🎭',
        tags: ['bold', 'edgy'],
        accords: { oud: 1, leather: 1, smoky: 0.5 },
      },
      {
        label: 'Natural & Effortless',
        emoji: '🌱',
        tags: ['natural', 'casual'],
        accords: { green: 1.5, aromatic: 1, fresh: 0.5 },
      },
      {
        label: 'Romantic & Soft',
        emoji: '🎀',
        tags: ['romantic', 'feminine'],
        accords: { rose: 1.5, floral: 1, powdery: 0.5, vanilla: 0.5 },
      },
    ],
  },

  // ── Stage 14 ── Scent memory
  {
    id: 'q14_memory',
    stage: 14,
    prompt: 'Which scent memory hits you hardest?',
    choices: [
      {
        label: 'Old leather books & wood polish',
        emoji: '📖',
        tags: ['leather', 'woody', 'nostalgic'],
        accords: { leather: 1.5, woody: 1.5, smoky: 0.5 },
      },
      {
        label: 'Fresh laundry in the sun',
        emoji: '🧺',
        tags: ['clean', 'fresh', 'musky'],
        accords: { musky: 1.5, fresh: 1, powdery: 0.5 },
      },
      {
        label: 'Warm pastry & vanilla kitchen',
        emoji: '🧁',
        tags: ['sweet', 'warm', 'gourmand'],
        accords: { vanilla: 2, honey: 1, caramel: 0.5 },
      },
      {
        label: 'Blooming flower market',
        emoji: '🌺',
        tags: ['floral', 'fresh', 'romantic'],
        accords: { floral: 2, rose: 1, 'white floral': 0.5 },
      },
      {
        label: 'Pine forest after rain',
        emoji: '🌲',
        tags: ['woody', 'green', 'fresh'],
        accords: { woody: 1.5, green: 1.5, aromatic: 0.5 },
      },
    ],
  },

  // ── Stage 15 ── What makes it unforgettable
  {
    id: 'q15_signature',
    stage: 15,
    prompt: 'What makes a fragrance unforgettable to you?',
    choices: [
      {
        label: 'The way it evolves on skin',
        emoji: '✨',
        tags: ['complex', 'evolving'],
        accords: { amber: 1, 'warm spicy': 0.5, vanilla: 0.5, woody: 0.5 },
      },
      {
        label: 'Its raw, animalistic depth',
        emoji: '🐆',
        tags: ['animalic', 'raw', 'primal'],
        accords: { leather: 1.5, oud: 1, smoky: 0.5, musky: 0.5 },
      },
      {
        label: 'How clean & pure it smells',
        emoji: '💧',
        tags: ['clean', 'pure', 'minimal'],
        accords: { musky: 1.5, fresh: 1, citrus: 0.5 },
      },
      {
        label: 'Its sweetness — almost edible',
        emoji: '🍭',
        tags: ['sweet', 'gourmand'],
        accords: { vanilla: 2, caramel: 1, honey: 0.5, sweet: 0.5 },
      },
    ],
  },
];

export const TOTAL_STAGES = QUESTIONS.length;
