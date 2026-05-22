import { StudentRecord, JavaneseCharacter, QuizQuestion } from './types';

export const INITIAL_RECORDS: StudentRecord[] = [
  {
    id: 'rec_1',
    name: 'Bima Arya',
    avatar: 'BA',
    classGroup: '4-A Melati',
    lessonName: 'Menulis Aksara Nglegena',
    date: '12 Okt 2026',
    score: 88,
    latinKey: 'Sugeng Rawuh',
    aiDetectedText: 'Sugeng Rawuh',
    corrections: [
      {
        type: 'warning',
        title: 'Inconsistent Tilt',
        description: "Character 'RA' is tilted slightly too far to the right."
      }
    ],
    advice: "Baud shapes! Try practicing Javanese curves to make handwriting more parallel.",
    studentImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBozOqj0OqUk4U9nPL-BrydXyTDDX40z9YR2W5YLYg2P5WMiy-Qnl-qmwiUtqp0nFb7Ee_TtxvhTKHAKCefmugBE-4L0H37Otlide6JpG6jAyBRU82WmOLMt7cDlk793bzpfAOMl4gZ1ZEzzqnLnJ_EnKi3QJcw1PezpklUyR73fVYT1OiOS6D2ioEjaHS-zepIA3Vhh10A1_fKLnIF4PMAppnuLMiP49MzGSlmejliHwDWKKo36flgIRScVumCqVeUGTSvYYNPQC4'
  },
  {
    id: 'rec_2',
    name: 'Siti Aminah',
    avatar: 'SA',
    classGroup: '4-A Melati',
    lessonName: 'Pasangan Aksara Jawa',
    date: '12 Okt 2026',
    score: 95,
    latinKey: 'Aksara',
    aiDetectedText: 'Aksara',
    corrections: [],
    advice: "Fantastic curvature and perfect strokes! Outstanding writing.",
    studentImage: ''
  },
  {
    id: 'rec_3',
    name: 'Dwi Putra',
    avatar: 'DP',
    classGroup: '4-B Mawar',
    lessonName: 'Aksara Murda & Swara',
    date: '11 Okt 2026',
    score: 72,
    latinKey: 'Sugeng',
    aiDetectedText: 'Segeng',
    corrections: [
      {
        type: 'error',
        title: "Missing 'Suku'",
        description: "The vowel marker for 'u' is missing or drawn incorrectly on the first character."
      }
    ],
    advice: "Focus on the downward stroke of the 'Pengkal' and remember 'Suku' loop below.",
    studentImage: ''
  },
  {
    id: 'rec_4',
    name: 'Rizky Kurniawan',
    avatar: 'RK',
    classGroup: '4-A Melati',
    lessonName: 'Sandhangan Panyigeg',
    date: '10 Okt 2026',
    score: 100,
    latinKey: 'Kala',
    aiDetectedText: 'Kala',
    corrections: [],
    advice: "Absolutely flawless execution. Ready for advanced modules!",
    studentImage: ''
  }
];

export const JAVANESE_CHARACTERS: JavaneseCharacter[] = [
  {
    id: 'char_ha',
    char: 'ꦲ',
    latin: 'Ha',
    exampleWord: 'Hana',
    exampleMeaning: 'Ada',
    iconName: 'home',
    audioKey: 'ha'
  },
  {
    id: 'char_na',
    char: 'ꦯ',
    latin: 'Na',
    exampleWord: 'Nala',
    exampleMeaning: 'Hati',
    iconName: 'menu_book',
    audioKey: 'na'
  },
  {
    id: 'char_ca',
    char: 'ꦕ',
    latin: 'Ca',
    exampleWord: 'Catur',
    exampleMeaning: 'Empat',
    iconName: 'lightbulb',
    audioKey: 'ca'
  },
  {
    id: 'char_ra',
    char: 'ꦫ',
    latin: 'Ra',
    exampleWord: 'Rasa',
    exampleMeaning: 'Perasaan',
    iconName: 'restaurant',
    audioKey: 'ra'
  },
  {
    id: 'char_ka',
    char: 'ꦏ',
    latin: 'Ka',
    exampleWord: 'Kala',
    exampleMeaning: 'Waktu',
    iconName: 'history_edu',
    audioKey: 'ka'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Pilihlah transliterasi yang benar untuk aksara berikut:',
    javaneseText: 'ꦲꦏ꧀ꦱꦫ',
    options: ['Anak-anak', 'Aksara', 'Amarga', 'Aturan'],
    correctAnswer: 'Aksara'
  },
  {
    id: 'q2',
    question: 'Pilihlah transliterasi yang benar untuk kalimat berikut:',
    javaneseText: 'ꦱꦸꦒꦼꦁ​ꦫꦮꦸꦃ',
    options: ['Sugeng Rawuh', 'Selamat Jalan', 'Rasa Nunggal', 'Sapa Aruh'],
    correctAnswer: 'Sugeng Rawuh'
  },
  {
    id: 'q3',
    question: 'Pilihlah transliterasi yang benar untuk aksara berikut:',
    javaneseText: 'ꦏꦭ',
    options: ['Karsa', 'Krama', 'Kala', 'Kawat'],
    correctAnswer: 'Kala'
  },
  {
    id: 'q4',
    question: 'Pilihlah transliterasi yang benar untuk aksara berikut:',
    javaneseText: 'ꦫꦱ',
    options: ['Rama', 'Raden', 'Rasa', 'Raga'],
    correctAnswer: 'Rasa'
  }
];
