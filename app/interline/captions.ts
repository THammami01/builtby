/** A language the demo can caption the headline in. */
export interface Language {
  code: string;
  name: string;
  /** What goes in front of its line, e.g. "EN". */
  tag: string;
  /**
   * The headline, worded as in the extension's own translations. `#` is where the number of languages goes, and `|`
   * parts words with no space between them.
   */
  text: string;
  /** Two, three, four and five, as this sentence needs them. */
  numbers: readonly [string, string, string, string];
  /** "Add to Chrome". */
  install: string;
}

export const LANGUAGES: readonly Language[] = [
  { code: 'ar', name: 'Arabic', tag: 'AR', text: 'ترجمات يوتيوب # في آن واحد', numbers: ['بلغتين', 'بثلاث لغات', 'بأربع لغات', 'بخمس لغات'], install: 'إضافة إلى Chrome' },
  { code: 'bn', name: 'Bangla', tag: 'BN', text: 'YouTube ক্যাপশন একসাথে # ভাষায়', numbers: ['দুটি', 'তিনটি', 'চারটি', 'পাঁচটি'], install: 'Chrome-এ যোগ করুন' },
  { code: 'zh-Hans', name: 'Chinese (Simplified)', tag: 'ZH', text: '同时|以|#|语言|显示 YouTube 字幕', numbers: ['两种', '三种', '四种', '五种'], install: '添加至 Chrome' },
  { code: 'nl', name: 'Dutch', tag: 'NL', text: 'YouTube-|ondertitels in # talen tegelijk', numbers: ['twee', 'drie', 'vier', 'vijf'], install: 'Toevoegen aan Chrome' },
  { code: 'en', name: 'English', tag: 'EN', text: 'YouTube captions in # languages at once', numbers: ['two', 'three', 'four', 'five'], install: 'Add to Chrome' },
  { code: 'fr', name: 'French', tag: 'FR', text: 'Les sous-|titres YouTube en # langues à la fois', numbers: ['deux', 'trois', 'quatre', 'cinq'], install: 'Ajouter à Chrome' },
  { code: 'de', name: 'German', tag: 'DE', text: 'YouTube-|Untertitel in # Sprachen gleichzeitig', numbers: ['zwei', 'drei', 'vier', 'fünf'], install: 'Zu Chrome hinzufügen' },
  { code: 'hi', name: 'Hindi', tag: 'HI', text: 'YouTube कैप्शन एक साथ # भाषाओं में', numbers: ['दो', 'तीन', 'चार', 'पाँच'], install: 'Chrome में जोड़ें' },
  { code: 'id', name: 'Indonesian', tag: 'ID', text: 'Teks YouTube dalam # bahasa sekaligus', numbers: ['dua', 'tiga', 'empat', 'lima'], install: 'Tambahkan ke Chrome' },
  { code: 'it', name: 'Italian', tag: 'IT', text: 'Sottotitoli di YouTube in # lingue insieme', numbers: ['due', 'tre', 'quattro', 'cinque'], install: 'Aggiungi a Chrome' },
  { code: 'ja', name: 'Japanese', tag: 'JA', text: 'YouTube の|字幕を # つの|言語で|同時に|表示', numbers: ['2', '3', '4', '5'], install: 'Chrome に追加' },
  { code: 'ko', name: 'Korean', tag: 'KO', text: 'YouTube 자막을 # 언어로 동시에', numbers: ['두 가지', '세 가지', '네 가지', '다섯 가지'], install: 'Chrome에 추가' },
  { code: 'pl', name: 'Polish', tag: 'PL', text: 'Napisy YouTube w # językach naraz', numbers: ['dwóch', 'trzech', 'czterech', 'pięciu'], install: 'Dodaj do Chrome' },
  { code: 'pt', name: 'Portuguese', tag: 'PT', text: 'Legendas do YouTube em # idiomas ao mesmo tempo', numbers: ['dois', 'três', 'quatro', 'cinco'], install: 'Adicionar ao Chrome' },
  { code: 'ru', name: 'Russian', tag: 'RU', text: 'Субтитры YouTube сразу на # языках', numbers: ['двух', 'трёх', 'четырёх', 'пяти'], install: 'Добавить в Chrome' },
  { code: 'es', name: 'Spanish', tag: 'ES', text: 'Subtítulos de YouTube en # idiomas a la vez', numbers: ['dos', 'tres', 'cuatro', 'cinco'], install: 'Añadir a Chrome' },
  { code: 'tr', name: 'Turkish', tag: 'TR', text: 'YouTube altyazıları aynı anda # dilde', numbers: ['iki', 'üç', 'dört', 'beş'], install: 'Chrome’a ekle' },
  { code: 'uk', name: 'Ukrainian', tag: 'UK', text: 'Субтитри YouTube # мовами одночасно', numbers: ['двома', 'трьома', 'чотирма', 'п’ятьма'], install: 'Додати в Chrome' },
  { code: 'vi', name: 'Vietnamese', tag: 'VI', text: 'Phụ đề YouTube bằng # ngôn ngữ cùng lúc', numbers: ['hai', 'ba', 'bốn', 'năm'], install: 'Thêm vào Chrome' },
];

export const MIN_LANGUAGES = 2;
export const MAX_LANGUAGES = 5;

export type Prefix = 'tag' | 'dash' | 'none';
export type Stream = 'off' | 'appear' | 'fill' | 'word';
export type Direction = 'default' | 'ltr' | 'rtl';
export const POSITIONS = ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'] as const;
export type Position = (typeof POSITIONS)[number];

/** Interline's settings, as far as the demo has them. */
export interface Settings {
  languages: readonly string[];
  prefix: Prefix;
  stream: Stream;
  position: Position;
  direction: Direction;
}

export const INITIAL: Settings = {
  languages: ['en', 'de', 'fr'],
  prefix: 'tag',
  stream: 'fill',
  position: 'bottom-center',
  direction: 'default',
};

export function language(code: string): Language {
  return LANGUAGES.find((entry) => entry.code === code) ?? LANGUAGES[0]!;
}

/** Adds one that isn't shown yet, the most different-looking ones first. */
export function addLanguage(settings: Settings): Settings {
  const { languages } = settings;
  if (languages.length >= MAX_LANGUAGES) return settings;
  const order = ['es', 'ar', 'ja', 'uk', 'hi', ...LANGUAGES.map((entry) => entry.code)];
  const next = order.find((code) => !languages.includes(code))!;
  return { ...settings, languages: [...languages, next] };
}

/** Puts a language in a place. If it has one already, the two swap, which is how to change their order. */
export function placeLanguage(settings: Settings, code: string, place: number): Settings {
  const { languages } = settings;
  const replaced = languages[place];
  if (!replaced) return settings;
  return { ...settings, languages: languages.map((shown, i) => (i === place ? code : shown === code ? replaced : shown)) };
}

export function removeLanguage(settings: Settings, code: string): Settings {
  const { languages } = settings;
  if (languages.length <= MIN_LANGUAGES) return settings;
  return { ...settings, languages: languages.filter((shown) => shown !== code) };
}

/** The headline's words in a language, each with the space after it, saying how many languages there are. */
export function headline(code: string, count: number): string[] {
  const { text, numbers } = language(code);
  return text.replace('#', numbers[count - MIN_LANGUAGES] ?? numbers[0]).split(/(?<= )|\|/);
}

/**
 * How many of a line's words have been said once the first line is `fraction` (0-1) of the way through. The extension
 * lights up translations by the same rule: a word's turn comes when the fraction passes its middle, so all the lines
 * keep pace and finish together.
 */
export function wordsBy(fraction: number, words: readonly string[]): number {
  if (fraction >= 1) return words.length;
  const reached = fraction * words.join('').length;
  let start = 0;
  let count = 0;
  for (const word of words) {
    if (start + word.trimEnd().length / 2 > reached) break;
    start += word.length;
    count++;
  }
  return Math.max(1, count);
}
