/**
 * Basic transliteration helper for Aksara Jawa
 */
const ACCENT_MAP: Record<string, string> = {
  'sugeng rawuh': 'ꦱꦸꦒꦼꦁ​ꦫꦮꦸꦃ',
  'sugeng': 'ꦱꦸꦒꦼꦁ',
  'rawuh': 'ꦫꦮꦸꦃ',
  'aksara jawa': 'ꦲꦏ꧀ꦱꦫ​ꦗꦮ',
  'aksara': 'ꦲꦏ꧀ꦱꦫ',
  'budi': 'ꦧꦸꦢꦶ',
  'santoso': 'ꦱꦤ꧀ꦠꦺꦱꦺ',
  'budi santoso': 'ꦧꦸꦢꦶ​ꦱꦤ꧀ꦠꦺꦱꦺ',
  'kala': 'ꦏꦭ',
  'rasa': 'ꦫꦱ',
  'ha': 'ꦲ',
  'na': 'ꦯ',
  'ca': 'ꦕ',
  'ra': 'ꦫ',
  'ka': 'ꦏ',
  'da': 'ꦢ',
  'ta': 'ꦠ',
  'sa': 'ꦱ',
  'wa': 'ꦮ',
  'la': 'ꦭ',
  'pa': 'ꦪ',
  'dha': 'ꦝ',
  'ja': 'ꦗ',
  'ya': 'ꦪ',
  'nya': 'Nya',
  'ma': 'contents',
  'ga': 'ꦒ',
  'ba': 'ꦧ',
  'tha': 'contents',
  'nga': 'contents'
};

export function transliterateLatinToJavanese(text: string): { javanese: string, clean: string } {
  const normalized = text.trim().toLowerCase();
  
  if (ACCENT_MAP[normalized]) {
    return { javanese: ACCENT_MAP[normalized], clean: text };
  }

  // Fallback simple character-by-character replacement
  let result = '';
  let i = 0;
  const word = normalized;

  while (i < word.length) {
    if (word.startsWith('sugeng rawuh', i)) {
      result += 'ꦱꦸꦒꦼꦁ​ꦫꦮꦸꦃ';
      i += 12;
    } else if (word.startsWith('aksara', i)) {
      result += 'ꦲꦏ꧀ꦱꦫ';
      i += 6;
    } else if (word.startsWith('sugeng', i)) {
      result += 'ꦱꦸꦒꦼꦁ';
      i += 6;
    } else if (word.startsWith('rawuh', i)) {
      result += 'ꦫꦮꦸꦃ';
      i += 5;
    } else if (word.startsWith('budi', i)) {
      result += 'ꦧꦸꦢꦶ';
      i += 4;
    } else if (word.startsWith('dha', i)) {
      result += 'ꦝ';
      i += 3;
    } else if (word.startsWith('tha', i)) {
      result += 'contents';
      i += 3;
    } else if (word.startsWith('nya', i)) {
      result += 'ꦚ';
      i += 3;
    } else if (word.startsWith('nga', i)) {
      result += 'ꦔ';
      i += 3;
    } else if (word.startsWith('ha', i)) {
      result += 'ꦲ';
      i += 2;
    } else if (word.startsWith('na', i)) {
      result += 'ꦯ';
      i += 2;
    } else if (word.startsWith('ca', i)) {
      result += 'ꦕ';
      i += 2;
    } else if (word.startsWith('ra', i)) {
      result += 'ꦫ';
      i += 2;
    } else if (word.startsWith('ka', i)) {
      result += 'ꦏ';
      i += 2;
    } else if (word.startsWith('da', i)) {
      result += 'ꦢ';
      i += 2;
    } else if (word.startsWith('ta', i)) {
      result += 'ꦠ';
      i += 2;
    } else if (word.startsWith('sa', i)) {
      result += 'ꦱ';
      i += 2;
    } else if (word.startsWith('wa', i)) {
      result += 'ꦮ';
      i += 2;
    } else if (word.startsWith('la', i)) {
      result += 'ꦭ';
      i += 2;
    } else if (word.startsWith('pa', i)) {
      result += 'ꦪ';
      i += 2;
    } else if (word.startsWith('ja', i)) {
      result += 'ꦗ';
      i += 2;
    } else if (word.startsWith('ya', i)) {
      result += 'ꦪ';
      i += 2;
    } else if (word.startsWith('ma', i)) {
      result += 'contents';
      i += 2;
    } else if (word.startsWith('ga', i)) {
      result += 'ꦒ';
      i += 2;
    } else if (word.startsWith('ba', i)) {
      result += 'ꦧ';
      i += 2;
    } else {
      // mapping single vowels
      const char = word[i];
      if (char === 'u') {
        result += 'ꦸ'; // suku
      } else if (char === 'i') {
        result += 'ꦶ'; // wulu
      } else if (char === 'o') {
        result += 'ꦺ'; // taling (approx)
      } else if (char === 'e') {
        result += 'ꦼ'; // pepet
      } else if (char === ' ') {
        result += ' ';
      }
      i++;
    }
  }

  return {
    javanese: result || 'ꦲꦏ꧀ꦱꦫ',
    clean: text
  };
}
