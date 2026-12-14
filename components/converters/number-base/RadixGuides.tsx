import ToolGuide, {
  type GuideFaq,
  type GuideLink,
  type GuideSection,
} from '@/components/tools/ToolGuide';

const related: GuideLink[] = [
  { href: '/converters/decimal-to-binary', label: 'Decimal to Binary Converter' },
  { href: '/converters/binary-to-decimal', label: 'Binary to Decimal Converter' },
  { href: '/converters/decimal-to-octal', label: 'Decimal to Octal Converter' },
  { href: '/converters/octal-to-decimal', label: 'Octal to Decimal Converter' },
  { href: '/converters/decimal-to-hex', label: 'Decimal to Hex Converter' },
  { href: '/converters/hex-to-decimal', label: 'Hex to Decimal Converter' },
  { href: '/converters/binary-to-ascii', label: 'Binary to Text Converter' },
  { href: '/converters', label: 'All Converters' },
];

const note =
  'These converters give mathematical results for whole numbers. For work where a wrong value matters, such as firmware, security or file permissions on a live server, double-check the result in your own tools.';

/* ------------------------------------------------------------------ */
/* Decimal to binary                                                   */
/* ------------------------------------------------------------------ */

const decimalToBinarySections: GuideSection[] = [
  {
    heading: 'What is binary?',
    paragraphs: [
      'Binary is a number system with a base of 2. Decimal, the system we use every day, has ten digits (0 to 9). Binary has only two: 0 and 1. Each position in a binary number is worth a power of two, starting from 1 on the right and doubling each step to the left: 1, 2, 4, 8, 16, 32, 64, 128 and so on.',
      'Computers use binary because electronic circuits can reliably tell two states apart, such as on and off. Everything a computer stores, from numbers to text and images, is ultimately a long string of these zeros and ones.',
    ],
  },
  {
    heading: 'Method 1: divide by 2',
    paragraphs: [
      'The standard method is repeated division by 2. Divide the number by 2 and write down the remainder, which is always 0 or 1. Then divide the quotient by 2 again, and keep going until the quotient is 0. The remainders, read from the last one to the first, are the binary digits.',
    ],
    formula: {
      label: 'Method',
      text: 'Divide by 2, note the remainder, repeat with the quotient until it is 0, then read the remainders from bottom to top.',
    },
    example: {
      title: 'Example: convert 156 to binary',
      lines: [
        '156 ÷ 2 = 78 remainder 0',
        '78 ÷ 2 = 39 remainder 0',
        '39 ÷ 2 = 19 remainder 1',
        '19 ÷ 2 = 9 remainder 1',
        '9 ÷ 2 = 4 remainder 1',
        '4 ÷ 2 = 2 remainder 0',
        '2 ÷ 2 = 1 remainder 0',
        '1 ÷ 2 = 0 remainder 1',
        'Reading the remainders from the bottom up gives 10011100.',
        'Check: 128 + 16 + 8 + 4 = 156.',
      ],
    },
  },
  {
    heading: 'Method 2: subtract powers of two',
    paragraphs: [
      'You can also work from the biggest power of two downwards. For each power, write 1 if it fits into what is left and subtract it, otherwise write 0. This method is quicker in your head for small numbers.',
    ],
    example: {
      title: 'Example: convert 45 to binary',
      lines: [
        '32 fits into 45: write 1, remainder 13',
        '16 does not fit into 13: write 0',
        '8 fits into 13: write 1, remainder 5',
        '4 fits into 5: write 1, remainder 1',
        '2 does not fit into 1: write 0',
        '1 fits into 1: write 1, remainder 0',
        'The digits in order are 101101.',
      ],
    },
  },
  {
    heading: 'Small numbers in binary',
    paragraphs: [
      'These values appear constantly in programming, so they are worth recognising on sight.',
    ],
    table: {
      caption: 'Decimal numbers and their binary form',
      headers: ['Decimal', 'Binary'],
      rows: [
        ['0', '0'],
        ['1', '1'],
        ['2', '10'],
        ['3', '11'],
        ['4', '100'],
        ['5', '101'],
        ['7', '111'],
        ['8', '1000'],
        ['10', '1010'],
        ['15', '1111'],
        ['16', '10000'],
        ['255', '11111111'],
      ],
    },
  },
  {
    heading: 'How many bits do you need?',
    paragraphs: [
      'With n bits you can store the whole numbers from 0 up to 2ⁿ − 1. So 8 bits (one byte) hold 0 to 255, 16 bits hold 0 to 65,535, and 32 bits hold 0 to 4,294,967,295. The converter shows how many bits the number you entered needs.',
    ],
  },
  {
    heading: 'Negative numbers and two’s complement',
    paragraphs: [
      'On paper, a negative number is written with a minus sign, and that is what the result above shows: −5 is −101. Computers have no minus sign to store, so they use two’s complement, which works in a fixed width such as 8 bits.',
      'To find it, write the positive number in the full width, flip every bit, then add 1. The converter does this for you and shows the smallest standard width (8, 16, 32 or 64 bits) that fits.',
    ],
    example: {
      title: 'Example: −5 in 8-bit two’s complement',
      lines: [
        '5 in 8 bits is 00000101',
        'Flip every bit: 11111010',
        'Add 1: 11111011',
        'Check: 256 − 5 = 251, which is 11111011 in binary.',
      ],
    },
  },
  {
    heading: 'Common mistakes',
    list: [
      'Reading the remainders from top to bottom instead of bottom to top.',
      'Stopping the division at 1 instead of continuing until the quotient is 0.',
      'Forgetting that leading zeros do not change the value: 00101101 and 101101 are both 45. They are only added to fill a fixed width such as a byte.',
      'Mixing up the digits of the input: a decimal number must not contain letters.',
    ],
  },
];

const decimalToBinaryFaqs: GuideFaq[] = [
  {
    question: 'How do I convert 10 to binary?',
    answer:
      '10 ÷ 2 = 5 remainder 0, 5 ÷ 2 = 2 remainder 1, 2 ÷ 2 = 1 remainder 0, 1 ÷ 2 = 0 remainder 1. Reading the remainders from the bottom gives 1010.',
  },
  {
    question: 'What is 255 in binary?',
    answer:
      '255 is 11111111, which is eight 1s. It is the largest number that fits in one byte (2⁸ − 1).',
  },
  {
    question: 'Why do some binary numbers have leading zeros?',
    answer:
      'Leading zeros fill a fixed width, such as 8 bits for a byte. 00000101 and 101 are the same number, 5. This converter shows the shortest form without padding.',
  },
  {
    question: 'Can I convert very large numbers?',
    answer:
      'Yes. The converter uses exact big-integer arithmetic, so numbers beyond 9,007,199,254,740,991 convert without rounding. Input is limited to 2,000 characters.',
  },
  {
    question: 'Does it convert decimals such as 3.5?',
    answer:
      'No. This tool converts whole numbers only. Remove the decimal point and anything after it.',
  },
];

export function DecimalToBinaryGuide() {
  return (
    <ToolGuide
      id="decimal-to-binary"
      title="How to Convert Decimal to Binary"
      intro="This guide explains how binary works, two ways to convert by hand, and how negative numbers are stored."
      sections={decimalToBinarySections}
      faqs={decimalToBinaryFaqs}
      note={note}
      related={related}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Binary to decimal                                                   */
/* ------------------------------------------------------------------ */

const binaryToDecimalSections: GuideSection[] = [
  {
    heading: 'How to read a binary number',
    paragraphs: [
      'Every digit in a binary number has a place value, just like in decimal. In decimal the places are ones, tens, hundreds and so on, each ten times bigger. In binary each place is two times bigger: 1, 2, 4, 8, 16, 32, 64, 128. Counting starts from the rightmost digit.',
      'A 1 means the place value is included, and a 0 means it is skipped. To get the decimal value, add up the place values that have a 1.',
    ],
  },
  {
    heading: 'Method 1: add the place values',
    paragraphs: [
      'Write the place values above the digits, starting from 1 on the right. Then add the ones that sit above a 1.',
    ],
    formula: {
      label: 'Method',
      text: 'Multiply each digit by its power of two (1, 2, 4, 8, ...) counted from the right, then add the results.',
    },
    example: {
      title: 'Example: convert 11010110 to decimal',
      lines: [
        'Place values: 128, 64, 32, 16, 8, 4, 2, 1',
        'Digits:           1,  1,  0,  1, 0, 1, 1, 0',
        'Add the ones: 128 + 64 + 16 + 4 + 2 = 214',
      ],
    },
  },
  {
    heading: 'Method 2: double and add',
    paragraphs: [
      'Reading from the left, start with 0. For each digit, double the running total and add the digit. This avoids remembering powers of two and works for any length.',
    ],
    example: {
      title: 'Example: convert 1011 to decimal',
      lines: [
        'Start at 0. Digit 1: 0 × 2 + 1 = 1',
        'Digit 0: 1 × 2 + 0 = 2',
        'Digit 1: 2 × 2 + 1 = 5',
        'Digit 1: 5 × 2 + 1 = 11',
        'So 1011 in binary is 11 in decimal.',
      ],
    },
  },
  {
    heading: 'Useful byte values',
    paragraphs: [
      'A byte is eight bits. These patterns come up often when reading memory, colours and network masks.',
    ],
    table: {
      caption: 'Binary bytes and their decimal values',
      headers: ['Binary', 'Decimal'],
      rows: [
        ['00000001', '1'],
        ['00001111', '15'],
        ['00010000', '16'],
        ['01111111', '127'],
        ['10000000', '128'],
        ['11111111', '255'],
      ],
    },
  },
  {
    heading: 'Signed numbers',
    paragraphs: [
      'This converter reads the digits as an ordinary positive number unless you type a minus sign. Computers often read the same bits as a signed number in two’s complement, where the leftmost bit means negative.',
      'To read a signed 8-bit value whose leftmost bit is 1, take the unsigned value and subtract 256. For 11111011, the unsigned value is 251, so the signed value is 251 − 256 = −5. For 10000000 the unsigned value is 128, so the signed value is −128.',
    ],
  },
  {
    heading: 'A longer example and a quick check',
    paragraphs: [
      'Take 1100101011, a ten-digit number. The place values from the right are 1, 2, 4, 8, 16, 32, 64, 128, 256 and 512. The digits with a 1 are in the 512, 256, 32, 8, 2 and 1 places, so the value is 512 + 256 + 32 + 8 + 2 + 1 = 811.',
      'You can check the answer by converting back with repeated division by 2, or by using hexadecimal as a shortcut: group the bits in fours from the right (0011 0010 1011), swap each group for a hex digit (3, 2, B) and read 32B. In decimal that is 3 × 256 + 2 × 16 + 11 = 811, which matches.',
    ],
  },
  {
    heading: 'Common mistakes',
    list: [
      'Counting the places from the left instead of from the right.',
      'Typing digits other than 0 and 1. The converter points this out.',
      'Thinking leading zeros change the value. 0011 and 11 are both 3.',
      'Forgetting that 8 bits give 256 values, which is 0 to 255, not 1 to 256.',
    ],
  },
];

const binaryToDecimalFaqs: GuideFaq[] = [
  {
    question: 'What is 1010 in decimal?',
    answer: '1010 in binary is 8 + 2 = 10 in decimal.',
  },
  {
    question: 'What is 11111111 in decimal?',
    answer:
      '11111111 is 255. It is the largest value a single unsigned byte can hold.',
  },
  {
    question: 'Can I include spaces or a 0b prefix?',
    answer:
      'Yes. Spaces and underscores are ignored, and a leading 0b is accepted, so 0b1111 1111 works.',
  },
  {
    question: 'How many numbers can 8 bits represent?',
    answer:
      '8 bits give 2⁸ = 256 different patterns, which is the values 0 to 255 when unsigned.',
  },
  {
    question: 'Does it support binary fractions?',
    answer:
      'No. This tool converts whole numbers only. Remove the point and anything after it.',
  },
];

export function BinaryToDecimalGuide() {
  return (
    <ToolGuide
      id="binary-to-decimal"
      title="How to Convert Binary to Decimal"
      intro="This guide explains place values in binary, two ways to convert by hand, and how signed numbers differ."
      sections={binaryToDecimalSections}
      faqs={binaryToDecimalFaqs}
      note={note}
      related={related}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Decimal to octal                                                    */
/* ------------------------------------------------------------------ */

const decimalToOctalSections: GuideSection[] = [
  {
    heading: 'What is octal?',
    paragraphs: [
      'Octal is a number system with a base of 8. It uses the digits 0 to 7, so there is no 8 or 9. Each place is worth a power of eight: 1, 8, 64, 512, 4096 and so on.',
      'One octal digit matches exactly three binary digits (bits), which made octal a compact way to write binary on early computers. Today its best-known use is Unix and Linux file permissions.',
    ],
  },
  {
    heading: 'Method 1: divide by 8',
    paragraphs: [
      'Divide the number by 8 and write down the remainder. Then divide the quotient by 8 again and repeat until the quotient is 0. The remainders, read from last to first, are the octal digits.',
    ],
    formula: {
      label: 'Method',
      text: 'Divide by 8, note the remainder, repeat with the quotient until it is 0, then read the remainders from bottom to top.',
    },
    example: {
      title: 'Example: convert 500 to octal',
      lines: [
        '500 ÷ 8 = 62 remainder 4',
        '62 ÷ 8 = 7 remainder 6',
        '7 ÷ 8 = 0 remainder 7',
        'Reading the remainders from the bottom up gives 764.',
        'Check: 7 × 64 + 6 × 8 + 4 = 448 + 48 + 4 = 500.',
      ],
    },
  },
  {
    heading: 'Method 2: go through binary',
    paragraphs: [
      'Because one octal digit is three bits, you can convert to binary first and then group the bits in threes from the right. Pad the left side with zeros if needed.',
    ],
    example: {
      title: 'Example: convert 156 to octal',
      lines: [
        '156 in binary is 10011100',
        'Group in threes from the right: 010 011 100',
        'Each group is one octal digit: 2, 3, 4',
        'So 156 in decimal is 234 in octal.',
        'Check: 2 × 64 + 3 × 8 + 4 = 156.',
      ],
    },
  },
  {
    heading: 'Octal and Unix file permissions',
    paragraphs: [
      'File permissions on Linux and macOS are written as three octal digits, one each for the owner, the group and everyone else. Each digit is the sum of read (4), write (2) and execute (1).',
      'For example 7 is 4 + 2 + 1, which means read, write and execute. 5 is 4 + 1, which means read and execute. So 755 means the owner can do everything and everyone else can read and execute, and 644 means the owner can read and write while others can only read.',
      'The chmod command takes these octal digits directly, so you do not normally need to convert them. The converter is useful when you meet a permission value in decimal, for example 493, which is 755 in octal.',
    ],
  },
  {
    heading: 'Common values',
    table: {
      caption: 'Decimal numbers and their octal form',
      headers: ['Decimal', 'Octal'],
      rows: [
        ['7', '7'],
        ['8', '10'],
        ['15', '17'],
        ['16', '20'],
        ['64', '100'],
        ['255', '377'],
        ['420', '644'],
        ['493', '755'],
        ['511', '777'],
        ['512', '1000'],
      ],
    },
  },
  {
    heading: 'Another worked example and permission breakdown',
    paragraphs: [
      'Convert 1000 to octal. 1000 ÷ 8 = 125 remainder 0, 125 ÷ 8 = 15 remainder 5, 15 ÷ 8 = 1 remainder 7, and 1 ÷ 8 = 0 remainder 1. Reading from the bottom gives 1750. Check: 1 × 512 + 7 × 64 + 5 × 8 + 0 = 1000.',
      'To read a permission, split the octal result into digits and expand each one into read (4), write (2) and execute (1). For 420 in decimal the octal form is 644. The 6 is 4 + 2, so read and write for the owner. Each 4 means read only, for the group and for everyone else. In the usual notation that is rw-r--r--.',
    ],
  },
  {
    heading: 'Common mistakes',
    list: [
      'Writing 8 or 9 in an octal number. They do not exist in base 8.',
      'Reading the remainders from top to bottom instead of bottom to top.',
      'Forgetting that in C and several other languages a leading zero marks an octal literal, so 010 equals 8, not 10.',
    ],
  },
];

const decimalToOctalFaqs: GuideFaq[] = [
  {
    question: 'What is 8 in octal?',
    answer:
      '8 in decimal is 10 in octal, because 1 × 8 + 0 = 8. Octal has no digit 8, just as decimal has no single digit for ten.',
  },
  {
    question: 'What is 755 in decimal?',
    answer:
      '755 is an octal number here. As a decimal number it is 7 × 64 + 5 × 8 + 5 = 493.',
  },
  {
    question: 'Why is octal used for file permissions?',
    answer:
      'Each permission digit is three on/off flags (read, write, execute), and three bits fit exactly into one octal digit.',
  },
  {
    question: 'Is octal still used?',
    answer:
      'Mainly for Unix file permissions and some older systems. Hexadecimal is more common elsewhere.',
  },
];

export function DecimalToOctalGuide() {
  return (
    <ToolGuide
      id="decimal-to-octal"
      title="How to Convert Decimal to Octal"
      intro="This guide explains octal, two ways to convert by hand, and how octal is used for Unix file permissions."
      sections={decimalToOctalSections}
      faqs={decimalToOctalFaqs}
      note={note}
      related={related}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Octal to decimal                                                    */
/* ------------------------------------------------------------------ */

const octalToDecimalSections: GuideSection[] = [
  {
    heading: 'How to read an octal number',
    paragraphs: [
      'Octal is base 8, so each digit is worth a power of eight, counted from the right: 1, 8, 64, 512, 4096. The only digits that exist are 0 to 7.',
      'To convert to decimal, multiply each digit by its place value and add the results.',
    ],
  },
  {
    heading: 'Method 1: multiply by powers of 8',
    formula: {
      label: 'Method',
      text: 'Multiply each digit by its power of eight, counted from the right (1, 8, 64, ...), then add the results.',
    },
    example: {
      title: 'Example: convert 754 to decimal',
      lines: [
        '4 × 1 = 4',
        '5 × 8 = 40',
        '7 × 64 = 448',
        'Add them: 448 + 40 + 4 = 492',
      ],
    },
  },
  {
    heading: 'Method 2: go through binary',
    paragraphs: [
      'Each octal digit is three bits, so you can swap every digit for its 3-bit pattern: 0 is 000, 1 is 001, 2 is 010, 3 is 011, 4 is 100, 5 is 101, 6 is 110 and 7 is 111. Then read the full binary number as decimal.',
    ],
    example: {
      title: 'Example: convert 754 to decimal via binary',
      lines: [
        '7 = 111, 5 = 101, 4 = 100',
        'Joined together: 111101100',
        'Add the place values: 256 + 128 + 64 + 32 + 8 + 4 = 492',
      ],
    },
  },
  {
    heading: 'Permission values in decimal',
    paragraphs: [
      'Unix permissions are octal, and chmod takes them as they are, so you normally never need the decimal form. You may still see it in system calls, logs or code that stores the permission as a plain number.',
    ],
    table: {
      caption: 'Octal numbers and their decimal value',
      headers: ['Octal', 'Decimal'],
      rows: [
        ['7', '7'],
        ['10', '8'],
        ['17', '15'],
        ['20', '16'],
        ['100', '64'],
        ['377', '255'],
        ['644', '420'],
        ['755', '493'],
        ['777', '511'],
        ['1000', '512'],
      ],
    },
  },
  {
    heading: 'A longer example and a quick check',
    paragraphs: [
      'Convert 2075 from octal. The place values are 512, 64, 8 and 1, so the value is 2 × 512 + 0 × 64 + 7 × 8 + 5 × 1 = 1024 + 0 + 56 + 5 = 1085.',
      'You can check an answer by converting it back with division by 8. For 492: 492 ÷ 8 = 61 remainder 4, 61 ÷ 8 = 7 remainder 5 and 7 ÷ 8 = 0 remainder 7. Reading the remainders from the bottom gives 754, which is the number we started with.',
    ],
  },
  {
    heading: 'Reading a permission value',
    paragraphs: [
      'Each digit of a permission such as 644 is a sum of read (4), write (2) and execute (1). The 6 is 4 + 2, which means read and write. Each 4 means read only. So 644 describes a file the owner can read and write and everyone else can only read.',
      'Several early computers used word sizes that were multiples of three bits, such as 12 or 36 bits. That is one reason octal, with its three bits per digit, was a natural way to write their contents.',
    ],
  },
  {
    heading: 'Common mistakes',
    list: [
      'Typing 8 or 9. These are not octal digits, and the converter will say so.',
      'Reading an octal number as decimal. 10 in octal is 8, not ten.',
      'Counting place values from the left instead of from the right.',
    ],
  },
];

const octalToDecimalFaqs: GuideFaq[] = [
  {
    question: 'What is octal 10 in decimal?',
    answer: 'Octal 10 is 1 × 8 + 0 = 8 in decimal.',
  },
  {
    question: 'What is octal 777 in decimal?',
    answer: '7 × 64 + 7 × 8 + 7 = 511.',
  },
  {
    question: 'Can I type a 0o prefix?',
    answer:
      'Yes. A leading 0o is accepted, and spaces and underscores are ignored.',
  },
  {
    question: 'Why does the converter reject 8 and 9?',
    answer:
      'Octal only uses the digits 0 to 7. A number containing 8 or 9 is not a valid octal number.',
  },
];

export function OctalToDecimalGuide() {
  return (
    <ToolGuide
      id="octal-to-decimal"
      title="How to Convert Octal to Decimal"
      intro="This guide explains how to read octal, two ways to convert by hand, and common permission values."
      sections={octalToDecimalSections}
      faqs={octalToDecimalFaqs}
      note={note}
      related={related}
    />
  );
}