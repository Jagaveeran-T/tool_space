export type Tool = {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  icon: string;
  status: 'active' | 'coming-soon';
  featured: boolean;
  popular: boolean;
  keywords: string[];
  createdAt: string;
  updatedAt: string;
};

export const tools: Tool[] = [
  {
    id: 'age-calculator',
    name: 'Age Calculator',
    slug: '/calculators/age-calculator',
    category: 'Calculators',
    description:
      'Calculate your exact age in years, months, weeks and days.',
    icon: 'calendar-days',
    status: 'active',
    featured: true,
    popular: true,
    keywords: [
      'age',
      'date of birth',
      'birthday',
      'years',
      'months',
      'days',
      'age calculator',
    ],
    createdAt: '2026-11-01',
    updatedAt: '2026-11-01',
  },
  {
    id: 'grade-calculator',
    name: 'Grade Calculator',
    slug: '/calculators/grade-calculator',
    category: 'Calculators',
    description:
      'Calculate weighted grades, letter grades and required final exam scores.',
    icon: 'graduation-cap',
    status: 'active',
    featured: true,
    popular: true,
    keywords: ['grade', 'marks', 'percentage', 'GPA', 'exam'],
    createdAt: '2026-11-01',
    updatedAt: '2026-11-01',
  },
  {
    id: 'binary-to-ascii',
    name: 'Binary to ASCII Converter',
    slug: '/converters/binary-to-ascii',
    category: 'Converters',
    description:
      'Convert binary numbers into readable text using ASCII and UTF-8.',
    icon: 'binary',
    status: 'active',
    featured: true,
    popular: true,
    keywords: ['binary', 'ASCII', 'text', 'number conversion'],
    createdAt: '2026-11-01',
    updatedAt: '2026-11-01',
  },
  {
    id: 'percentage-calculator',
    name: 'Percentage Calculator',
    slug: '/calculators/percentage-calculator',
    category: 'Calculators',
    description:
      'Find a percentage of a number, percentage change, and increase or decrease a value by a percentage.',
    icon: 'calculator',
    status: 'active',
    featured: true,
    popular: true,
    keywords: [
      'percentage',
      'percent',
      'percent of',
      'percentage change',
      'percentage increase',
      'percentage decrease',
      'discount',
    ],
    createdAt: '2026-11-07',
    updatedAt: '2026-11-07',
  },
  {
    id: 'date-difference-calculator',
    name: 'Date Difference Calculator',
    slug: '/calculators/date-difference-calculator',
    category: 'Calculators',
    description:
      'Calculate the number of days, weeks, months and years between two dates, including weekdays.',
    icon: 'calendar-days',
    status: 'active',
    featured: false,
    popular: false,
    keywords: [
      'date difference',
      'days between dates',
      'date calculator',
      'weekdays',
      'business days',
      'duration',
    ],
    createdAt: '2026-11-07',
    updatedAt: '2026-11-07',
  },
  {
    id: 'word-counter',
    name: 'Word Counter',
    slug: '/text-tools/word-counter',
    category: 'Text Tools',
    description:
      'Count words, characters, sentences and paragraphs, and estimate reading and speaking time.',
    icon: 'text',
    status: 'active',
    featured: false,
    popular: true,
    keywords: [
      'word count',
      'character count',
      'sentences',
      'paragraphs',
      'reading time',
      'text',
    ],
    createdAt: '2026-11-07',
    updatedAt: '2026-11-07',
  },
  {
    id: 'decimal-to-hex',
    name: 'Decimal to Hex Converter',
    slug: '/converters/decimal-to-hex',
    category: 'Converters',
    description:
      'Convert decimal numbers to hexadecimal instantly, including very large and negative numbers.',
    icon: 'code',
    status: 'active',
    featured: false,
    popular: true,
    keywords: [
      'decimal to hex',
      'decimal to hexadecimal',
      'hex converter',
      'number conversion',
      'base 10 to base 16',
      'hexadecimal',
    ],
    createdAt: '2026-11-10',
    updatedAt: '2026-11-10',
  },
  {
    id: 'hex-to-decimal',
    name: 'Hex to Decimal Converter',
    slug: '/converters/hex-to-decimal',
    category: 'Converters',
    description:
      'Convert hexadecimal numbers to decimal instantly, with an optional 0x prefix and large number support.',
    icon: 'arrow-left-right',
    status: 'active',
    featured: false,
    popular: false,
    keywords: [
      'hex to decimal',
      'hexadecimal to decimal',
      'hex converter',
      'number conversion',
      'base 16 to base 10',
      '0x',
    ],
    createdAt: '2026-11-10',
    updatedAt: '2026-11-10',
  },
  {
    id: 'decimal-to-binary',
    name: 'Decimal to Binary Converter',
    slug: '/converters/decimal-to-binary',
    category: 'Converters',
    description:
      'Convert decimal numbers to binary, with bit count, octal, hex and two’s complement for negative numbers.',
    icon: 'binary',
    status: 'active',
    featured: false,
    popular: true,
    keywords: [
      'decimal to binary',
      'base 10 to base 2',
      'binary converter',
      'number conversion',
      'two’s complement',
      'bits',
    ],
    createdAt: '2026-11-20',
    updatedAt: '2026-11-20',
  },
  {
    id: 'binary-to-decimal',
    name: 'Binary to Decimal Converter',
    slug: '/converters/binary-to-decimal',
    category: 'Converters',
    description:
      'Convert binary numbers to decimal instantly. Spaces and a 0b prefix are accepted.',
    icon: 'arrow-left-right',
    status: 'active',
    featured: false,
    popular: false,
    keywords: [
      'binary to decimal',
      'base 2 to base 10',
      'binary converter',
      'number conversion',
      '0b',
    ],
    createdAt: '2026-11-20',
    updatedAt: '2026-11-20',
  },
  {
    id: 'decimal-to-octal',
    name: 'Decimal to Octal Converter',
    slug: '/converters/decimal-to-octal',
    category: 'Converters',
    description:
      'Convert decimal numbers to octal, useful for Unix file permissions such as 755 and 644.',
    icon: 'code',
    status: 'active',
    featured: false,
    popular: false,
    keywords: [
      'decimal to octal',
      'base 10 to base 8',
      'octal converter',
      'chmod',
      'file permissions',
    ],
    createdAt: '2026-11-20',
    updatedAt: '2026-11-20',
  },
  {
    id: 'octal-to-decimal',
    name: 'Octal to Decimal Converter',
    slug: '/converters/octal-to-decimal',
    category: 'Converters',
    description:
      'Convert octal numbers such as 755 or 0o17 to decimal, with clear errors for invalid digits.',
    icon: 'arrow-left-right',
    status: 'active',
    featured: false,
    popular: false,
    keywords: [
      'octal to decimal',
      'base 8 to base 10',
      'octal converter',
      '0o',
      'chmod',
    ],
    createdAt: '2026-11-20',
    updatedAt: '2026-11-20',
  },
];

export function getActiveTools() {
  return tools.filter((tool) => tool.status === 'active');
}

export function getFeaturedTools() {
  return getActiveTools().filter((tool) => tool.featured);
}

export function getPopularTools() {
  return getActiveTools().filter((tool) => tool.popular);
}

export function getToolsByCategory(category: string) {
  return getActiveTools().filter(
    (tool) => tool.category === category,
  );
}

export function getToolById(id: string) {
  return tools.find((tool) => tool.id === id);
}