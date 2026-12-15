export type ArticleSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { headers: string[]; rows: string[][] };
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string; // YYYY-MM-DD
  updatedAt: string; // YYYY-MM-DD. Change only when the content really changes.
  intro: string;
  sections: ArticleSection[];
  /** ids from data/tools.ts */
  relatedToolIds: string[];
};

// How to add a guide: append an object to this array. The page, the guides
// index, the sitemap and the home page pick it up automatically.
// Write each guide from real knowledge or testing, with your own worked
// examples. Do not paste generic text.
export const articles: Article[] = [
  {
    slug: 'percentage-increase-decrease-not-symmetric',
    title: 'Why a 50% Increase and a 50% Decrease Don’t Cancel Out',
    description:
      'A 50% rise followed by a 50% fall leaves you 25% down. See why percentages are not symmetric, with worked examples for prices, discounts and interest rates.',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-20',
    intro:
      'If a price rises by 50% and then falls by 50%, it does not return to where it started. It ends up 25% lower. This catches out shoppers, investors and students alike, and it comes from one simple fact: each percentage is measured against a different base.',
    relatedToolIds: ['percentage-calculator'],
    sections: [
      {
        heading: 'The same percentage on a different base',
        paragraphs: [
          'Start with 100. A 50% increase adds 50, giving 150. Now take 50% off that new number. Half of 150 is 75, so you land on 75, not 100. The decrease was applied to 150, a bigger number than the one you began with, so it removed more than the increase added.',
          'The net result is a 25% drop, from 100 to 75. The order does not change the final value: a 50% fall first (100 to 50) followed by a 50% rise (50 to 75) also ends at 75. Multiplying makes this clear, because 1.5 × 0.5 = 0.75.',
        ],
      },
      {
        heading: 'How much do you need to recover a loss?',
        paragraphs: [
          'To get back to the start after a fall, the rise has to be larger than the fall. The formula is: required gain = loss ÷ (1 − loss). A 20% fall needs a 25% rise (0.20 ÷ 0.80). A 50% fall needs a 100% rise. A 75% fall needs a 300% rise.',
          'Going the other way, undoing a rise needs a smaller fall: required fall = gain ÷ (1 + gain). A 25% rise is undone by a 20% fall (0.25 ÷ 1.25).',
        ],
        table: {
          headers: ['Fall', 'Rise needed to get back to the start'],
          rows: [
            ['10%', '11.1%'],
            ['20%', '25%'],
            ['30%', '42.9%'],
            ['50%', '100%'],
            ['75%', '300%'],
          ],
        },
      },
      {
        heading: 'Stacked discounts and tax',
        paragraphs: [
          'Two discounts do not add up. 20% off followed by an extra 10% off is not 30% off. Take 100: after 20% off you pay 80, and 10% off that is 8 less, so you pay 72. The total discount is 28%. As a shortcut, multiply the remaining fractions: 0.80 × 0.90 = 0.72.',
          'The same logic applies to tax. A 20% discount followed by 20% sales tax takes 100 to 80 and then to 96. You pay 4% less than the original price, not the same price.',
        ],
      },
      {
        heading: 'Percent versus percentage points',
        paragraphs: [
          'Another common slip is mixing percent change with percentage points. If an interest rate moves from 4% to 5%, it has risen by 1 percentage point, but by 25% in relative terms (1 ÷ 4). News reports use both, so check which one is meant before comparing numbers.',
        ],
      },
      {
        heading: 'Quick checklist',
        list: [
          'Always ask what the percentage is of: 50% of what?',
          'Percentage change = (new − old) ÷ old × 100. The old value is the base.',
          'Successive changes multiply. They do not add.',
          'A change from zero has no defined percentage change, because it would mean dividing by zero.',
          'Use percentage points when comparing one rate with another.',
        ],
      },
    ],
  },
  {
    slug: 'hexadecimal-in-everyday-computing',
    title: 'Hexadecimal in Everyday Computing: Colors, MAC Addresses and Bytes',
    description:
      'Why programmers use base 16, how to read hex colors such as #FF5733, and how hex relates to bytes, MAC addresses and Unicode characters.',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-20',
    intro:
      'Hexadecimal looks intimidating, but you probably meet it every day without noticing: in web colors, in device addresses and in error codes. This guide explains why computers favor base 16 and how to read it by hand.',
    relatedToolIds: ['decimal-to-hex', 'hex-to-decimal', 'binary-to-ascii'],
    sections: [
      {
        heading: 'Why base 16?',
        paragraphs: [
          'Computers store data in bits, and a byte is eight bits. One hexadecimal digit represents exactly four bits, so a byte is always exactly two hex digits. That makes hex a compact, readable way to write binary: the byte 11111111 is simply FF. Decimal does not line up with bits this way, which is why 255 is harder to recognize as "all eight bits on".',
          'Hex uses sixteen symbols: 0 to 9 for the values zero to nine, and A to F for ten to fifteen. Prefixes such as 0x (as in 0xFF) or # (in CSS colors) only signal that the number is hexadecimal.',
        ],
        table: {
          headers: ['Decimal', 'Hex', 'Binary'],
          rows: [
            ['10', 'A', '1010'],
            ['15', 'F', '1111'],
            ['16', '10', '10000'],
            ['255', 'FF', '11111111'],
            ['256', '100', '100000000'],
            ['4095', 'FFF', '111111111111'],
            ['65535', 'FFFF', '1111111111111111'],
          ],
        },
      },
      {
        heading: 'Reading a web color',
        paragraphs: [
          'A CSS color such as #FF5733 is three bytes: red, green and blue. Split it into FF, 57 and 33. In decimal, FF is 255, 57 is 5 × 16 + 7 = 87, and 33 is 3 × 16 + 3 = 51. So #FF5733 is rgb(255, 87, 51): full red, a little green and less blue, which gives a reddish orange.',
          '#000000 is black and #FFFFFF is white. Any color with equal red, green and blue values, such as #808080, is a shade of gray.',
        ],
      },
      {
        heading: 'Converting by hand',
        paragraphs: [
          'To convert hex to decimal, multiply each digit by a power of 16, starting from the right. For 0x1F4: 1 × 256 + 15 × 16 + 4 × 1 = 256 + 240 + 4 = 500.',
          'To go the other way, divide by 16 repeatedly and read the remainders from bottom to top. For 500: 500 ÷ 16 = 31 remainder 4; 31 ÷ 16 = 1 remainder 15 (F); 1 ÷ 16 = 0 remainder 1. Reading upward gives 1, F, 4, so 500 is 0x1F4.',
        ],
      },
      {
        heading: 'Other places you will see hex',
        list: [
          'MAC addresses: a network card address such as 00:1A:2B:3C:4D:5E is six bytes written as twelve hex digits.',
          'IPv6 addresses: written as eight groups of four hex digits, for example 2001:0db8:85a3:0000:0000:8a2e:0370:7334.',
          'Unicode: the letter é has the code point U+00E9, which is 233 in decimal.',
          'Debuggers and memory dumps usually print values in hex because it maps cleanly onto bytes.',
        ],
      },
      {
        heading: 'Common mistakes',
        list: [
          'Thinking letter case matters. 0xff and 0xFF are the same value.',
          'Misreading shorthand colors. #0F0 expands to #00FF00 (each digit is doubled), not #0F0000.',
          'Reading a hex number that contains only digits as decimal. 0x10 is 16, not ten.',
        ],
      },
    ],
  },
  {
    slug: 'counting-days-between-dates',
    title: 'Counting Days Between Dates: Inclusive vs Exclusive and Other Pitfalls',
    description:
      'Why two people can get different answers for the number of days between two dates, and how leap years, month lengths and weekends change the result.',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-20',
    intro:
      'Ask two people how many days there are between 1 November and 20 November and you may get 19 and 20, and both can be right. The difference is whether the end date is counted. Here is how to avoid mix-ups.',
    relatedToolIds: ['date-difference-calculator', 'age-calculator'],
    sections: [
      {
        heading: 'Exclusive and inclusive counting',
        paragraphs: [
          'The most common method is exclusive: subtract the start date from the end date. From 1 November to 20 November that gives 19 days. Inclusive counting also counts the first day, so the same range covers 20 calendar days. Leave requests, event schedules and some contracts use inclusive counting, because both the first and the last day are days that are used.',
          'A simple test: from Monday to Tuesday, is that one day or two? If you are counting the nights of a hotel stay, it is one. If you are counting the calendar days you are present, it is two. Decide which meaning you need before you calculate.',
        ],
      },
      {
        heading: 'Month lengths and leap years',
        paragraphs: [
          'Months have 28 to 31 days, so "one month later" is not a fixed number of days. Adding one month to 31 January has no exact equivalent in February, so every calculator has to apply a rule, such as moving to the last day of February. When an exact month count matters, check which rule is used.',
          'Leap years add 29 February. A year is a leap year if it is divisible by 4, except century years, which must be divisible by 400. So 2028 is a leap year, 2100 is not, and 2000 was. A date range that crosses 29 February is one day longer than the same range in another year.',
        ],
      },
      {
        heading: 'Weekdays and business days',
        paragraphs: [
          'To count weekdays, exclude Saturdays and Sundays. A span of exactly four weeks (28 days) always contains 20 weekdays, wherever it starts. Public holidays vary by country and region, and a weekday count does not know about them, so subtract holidays yourself when you need working days. In some countries the weekend falls on different days, so also check the local convention.',
        ],
      },
      {
        heading: 'Worked example',
        paragraphs: [
          'How many days are there from Monday 2 November 2026 to Friday 20 November 2026?',
        ],
        list: [
          'Exclusive difference: 18 days.',
          'Inclusive count: 19 calendar days.',
          'Weekdays, counting both ends: 15, which is three full Monday-to-Friday weeks.',
        ],
      },
      {
        heading: 'Checklist',
        list: [
          'Decide whether the end date should be counted.',
          'Check whether 29 February falls inside the range.',
          'Say whether you mean calendar days, weekdays or working days.',
          'For deadlines, read the rule in the document: some count from the day after the triggering event.',
        ],
      },
    ],
  },
  {
    slug: 'chmod-755-vs-644-file-permissions-explained',
    title: 'chmod 755 vs 644: What the Permission Numbers Mean',
    description:
      'How chmod numbers work, what 755, 644, 600 and 777 allow, and why each digit is a sum of read (4), write (2) and execute (1). Includes a quick reference table.',
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-14',
    intro:
      'A chmod number such as 755 or 644 looks like code, but it is simple arithmetic. Each of the three digits is an octal number that says what one group of users may do with a file. Once you know the 4-2-1 rule, you can read or write any permission in a few seconds.',
    relatedToolIds: ['decimal-to-octal', 'octal-to-decimal'],
    sections: [
      {
        heading: 'Three digits, three audiences',
        paragraphs: [
          'On Linux and macOS every file has three sets of permissions: one for the owner (the user), one for the group the file belongs to, and one for everyone else (others). A chmod number lists them in that order. In 755 the owner gets 7, the group gets 5 and others get 5.',
          'Each digit is a number from 0 to 7, which is exactly what one octal digit can hold. That is why file permissions are written in octal, base 8.',
        ],
      },
      {
        heading: 'Each digit is read + write + execute',
        paragraphs: [
          'Read is worth 4, write is worth 2 and execute is worth 1. You add up the permissions you want to grant. Read and write is 4 + 2 = 6. Read and execute is 4 + 1 = 5. All three is 4 + 2 + 1 = 7. Because 4, 2 and 1 are the place values of three binary bits, every digit from 0 to 7 maps to exactly one combination.',
        ],
        table: {
          headers: ['Digit', 'Adds up from', 'Symbolic'],
          rows: [
            ['0', 'nothing', '---'],
            ['1', 'execute', '--x'],
            ['2', 'write', '-w-'],
            ['3', 'write + execute', '-wx'],
            ['4', 'read', 'r--'],
            ['5', 'read + execute', 'r-x'],
            ['6', 'read + write', 'rw-'],
            ['7', 'read + write + execute', 'rwx'],
          ],
        },
      },
      {
        heading: 'The permissions you will actually use',
        paragraphs: [
          'A handful of values cover most real situations. The symbolic form is what ls -l prints: three characters for each audience.',
        ],
        table: {
          headers: ['chmod', 'Symbolic', 'Typical use'],
          rows: [
            ['755', 'rwxr-xr-x', 'Programs, scripts and most directories. Everyone can run or enter, only the owner can change.'],
            ['644', 'rw-r--r--', 'Ordinary files such as web pages and text. Everyone can read, only the owner can edit.'],
            ['600', 'rw-------', 'Private files, such as an SSH private key. Only the owner can read or write.'],
            ['700', 'rwx------', 'Private directories, such as ~/.ssh.'],
            ['664', 'rw-rw-r--', 'Files that a group edits together.'],
            ['775', 'rwxrwxr-x', 'Directories that a group shares.'],
            ['777', 'rwxrwxrwx', 'Everyone can do everything. Almost always a mistake.'],
          ],
        },
      },
      {
        heading: 'Why directories need the execute bit',
        paragraphs: [
          'For a directory the three bits mean something different. Read lets you list the names inside, write lets you create, rename and delete entries, and execute lets you enter the directory and reach the files in it. Without execute, a directory is closed even if you can read it.',
          'This is why directories are normally 755 and not 644. A directory set to 644 cannot be entered by the group or by others, so the files inside become unreachable by name.',
        ],
      },
      {
        heading: 'Worked examples in both directions',
        paragraphs: [
          'Reading 640: the 6 gives the owner read and write (rw-), the 4 gives the group read only (r--) and the 0 gives others nothing (---). The result is rw-r-----.',
          'Writing a permission: suppose the owner needs full access, the group needs to read and run, and others need nothing. That is rwx, r-x and ---, which is 7, 5 and 0, so the command is chmod 750.',
        ],
      },
      {
        heading: 'A common bug: octal written as decimal',
        paragraphs: [
          'The shell command chmod 755 file reads the digits as octal. Many programming languages do not. In Python 3, os.chmod(path, 755) passes the decimal number 755, and 755 in decimal is 1363 in octal. That sets the unintended permissions -wxrw--wx plus the sticky bit. The correct call is os.chmod(path, 0o755). JavaScript and several other languages have the same trap, and the 0o prefix is the fix.',
          'If you see a permission as a plain decimal number in a log or an API, convert it back to octal before reading it. For example 493 in decimal is 755 in octal, and 420 is 644.',
        ],
      },
      {
        heading: 'Common mistakes',
        list: [
          'Using chmod 777 to make a permission error go away. It hides the real problem and lets any user on the system modify the file.',
          'Running chmod -R 644 on a whole folder. Directories lose their execute bit and become inaccessible.',
          'Forgetting that a script needs the execute bit (for example 755) before it can run directly.',
          'Ignoring a fourth, leading digit. In a value such as 1777 the first digit holds special bits: 4 is setuid, 2 is setgid and 1 is the sticky bit, which is why /tmp is usually 1777.',
        ],
      },
    ],
  },
  {
    slug: 'twos-complement-explained-negative-binary-numbers',
    title: 'Two’s Complement Explained: How Computers Store Negative Numbers',
    description:
      'Why −1 is 11111111 in 8-bit binary, how to flip the bits and add one, the range of signed 8, 16, 32 and 64-bit integers, and what overflow looks like in practice.',
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-14',
    intro:
      'On paper a negative number gets a minus sign. Computer memory has only zeros and ones and a fixed number of bits, so there is nowhere to put a minus sign. Almost every modern processor solves this with two’s complement, a scheme where subtraction and addition use the same circuit.',
    relatedToolIds: ['decimal-to-binary', 'binary-to-decimal'],
    sections: [
      {
        heading: 'The rule: flip the bits and add one',
        paragraphs: [
          'To write a negative number in a fixed width, start with the positive value, flip every bit (0 becomes 1 and 1 becomes 0) and then add 1. For −5 in 8 bits: 5 is 00000101, flipping gives 11111010, and adding 1 gives 11111011.',
          'The same steps turn a negative pattern back into its positive twin. Flip 11111011 to get 00000100, add 1 to get 00000101, which is 5.',
        ],
      },
      {
        heading: 'Why it works: the top bit has a negative weight',
        paragraphs: [
          'In unsigned 8-bit binary the place values are 128, 64, 32, 16, 8, 4, 2 and 1. In two’s complement the leftmost place is −128 instead of +128. The other seven places stay positive.',
          'Check it with 11111011: −128 + 64 + 32 + 16 + 8 + 0 + 2 + 1 = −128 + 123 = −5. This is also why the leftmost bit works as a sign flag: if it is 1, the value is at least 128 lower than the other bits alone would give.',
        ],
      },
      {
        heading: 'The range of each width',
        paragraphs: [
          'With n bits there are 2ⁿ patterns. Unsigned numbers use them for 0 up to 2ⁿ − 1. Signed numbers split them between negative and non-negative values.',
        ],
        table: {
          headers: ['Bits', 'Signed range', 'Unsigned range'],
          rows: [
            ['8', '−128 to 127', '0 to 255'],
            ['16', '−32,768 to 32,767', '0 to 65,535'],
            ['32', '−2,147,483,648 to 2,147,483,647', '0 to 4,294,967,295'],
            ['64', '−9,223,372,036,854,775,808 to 9,223,372,036,854,775,807', '0 to 18,446,744,073,709,551,615'],
          ],
        },
      },
      {
        heading: 'The same bits can mean two things',
        paragraphs: [
          'The pattern 11111111 is 255 when read as unsigned and −1 when read as signed. The pattern 10000000 is 128 unsigned and −128 signed. Nothing in the bits says which reading is intended; the program or data type decides.',
          'To convert an unsigned value to a signed one in n bits, subtract 2ⁿ if the leftmost bit is 1. For 11111011 in 8 bits, 251 − 256 = −5.',
        ],
      },
      {
        heading: 'Overflow: when the answer wraps around',
        paragraphs: [
          'Add 1 to the largest 8-bit signed number, 01111111 (127), and you get 10000000, which reads as −128. The value wrapped from the top of the range to the bottom. The same thing happens at every width.',
          'A well-known real example is the year 2038 problem. Many systems store time as a signed 32-bit count of seconds since 1 January 1970. That count reaches its maximum of 2,147,483,647 at 03:14:07 UTC on 19 January 2038, and one second later it wraps to a large negative number unless the system uses 64 bits.',
        ],
      },
      {
        heading: 'One more negative than positive',
        paragraphs: [
          'The ranges above are lopsided: 8 bits reach −128 but only 127. The number −128 has no positive twin that fits in 8 bits, so negating it gives −128 again. This edge case is a classic source of bugs in code that takes an absolute value.',
        ],
      },
      {
        heading: 'Common mistakes',
        list: [
          'Forgetting the width. Two’s complement only makes sense for a fixed number of bits. −5 is 11111011 in 8 bits but 1111111111111011 in 16 bits.',
          'Flipping the bits but forgetting to add 1. That gives a different number, called one’s complement, which is one lower in magnitude.',
          'Treating the leftmost bit as a minus sign and keeping the rest as they are. That scheme (sign and magnitude) is not what computers use.',
          'Mixing up signed and unsigned when comparing numbers from different sources.',
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getLatestArticles(limit = 3) {
  return [...articles]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

export function getArticleWordCount(article: Article) {
  const text = [
    article.title,
    article.intro,
    ...article.sections.flatMap((section) => [
      section.heading,
      ...(section.paragraphs ?? []),
      ...(section.list ?? []),
      ...(section.table?.rows.flat() ?? []),
    ]),
  ].join(' ');

  return text.split(/\s+/).filter(Boolean).length;
}

export function getReadingMinutes(article: Article) {
  return Math.max(1, Math.round(getArticleWordCount(article) / 200));
}