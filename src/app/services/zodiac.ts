import { Service } from '@angular/core';
import { Animal, Element, ElementId, Force, ZodiacProfile } from '../models/zodiac';

// Order matters: (year - 4) % 12 gives the index. 2020 = Rat.
export const ANIMALS: Animal[] = [
  { id: 'rat', char: '鼠', pinyin: 'shǔ', name: 'Rat', fixedElement: 'water', traits: ['Clever', 'Quick-witted', 'Resourceful'] },
  { id: 'ox', char: '牛', pinyin: 'niú', name: 'Ox', fixedElement: 'earth', traits: ['Diligent', 'Dependable', 'Strong'] },
  { id: 'tiger', char: '虎', pinyin: 'hǔ', name: 'Tiger', fixedElement: 'wood', traits: ['Brave', 'Confident', 'Competitive'] },
  { id: 'rabbit', char: '兔', pinyin: 'tù', name: 'Rabbit', fixedElement: 'wood', traits: ['Gentle', 'Elegant', 'Kind'] },
  { id: 'dragon', char: '龙', pinyin: 'lóng', name: 'Dragon', fixedElement: 'earth', traits: ['Ambitious', 'Energetic', 'Charismatic'] },
  { id: 'snake', char: '蛇', pinyin: 'shé', name: 'Snake', fixedElement: 'fire', traits: ['Wise', 'Intuitive', 'Calm'] },
  { id: 'horse', char: '马', pinyin: 'mǎ', name: 'Horse', fixedElement: 'fire', traits: ['Free-spirited', 'Active', 'Warm'] },
  { id: 'goat', char: '羊', pinyin: 'yáng', name: 'Goat', fixedElement: 'earth', traits: ['Creative', 'Calm', 'Kind'] },
  { id: 'monkey', char: '猴', pinyin: 'hóu', name: 'Monkey', fixedElement: 'metal', traits: ['Witty', 'Curious', 'Playful'] },
  { id: 'rooster', char: '鸡', pinyin: 'jī', name: 'Rooster', fixedElement: 'metal', traits: ['Observant', 'Hardworking', 'Honest'] },
  { id: 'dog', char: '狗', pinyin: 'gǒu', name: 'Dog', fixedElement: 'earth', traits: ['Loyal', 'Honest', 'Protective'] },
  { id: 'pig', char: '猪', pinyin: 'zhū', name: 'Pig', fixedElement: 'water', traits: ['Generous', 'Sincere', 'Easy-going'] },
];

export const ELEMENTS: Record<ElementId, Element> = {
  metal: { id: 'metal', char: '金', pinyin: 'jīn', name: 'Metal', color: '#C9A227', meaning: 'Determined and strong-willed' },
  water: { id: 'water', char: '水', pinyin: 'shuǐ', name: 'Water', color: '#2F6FB5', meaning: 'Flexible, calm and wise' },
  wood: { id: 'wood', char: '木', pinyin: 'mù', name: 'Wood', color: '#3A9D5D', meaning: 'Growing, generous and kind' },
  fire: { id: 'fire', char: '火', pinyin: 'huǒ', name: 'Fire', color: '#E0452B', meaning: 'Passionate, bold and warm' },
  earth: { id: 'earth', char: '土', pinyin: 'tǔ', name: 'Earth', color: '#B07D48', meaning: 'Stable, practical and reliable' },
};

const YANG: Force = { char: '阳', pinyin: 'yáng', name: 'Yang', meaning: 'Active, outgoing, bright energy' };
const YIN: Force = { char: '阴', pinyin: 'yīn', name: 'Yin', meaning: 'Calm, reflective, gentle energy' };

// Last digit of the year -> element (0,1 metal · 2,3 water · 4,5 wood · 6,7 fire · 8,9 earth)
const ELEMENT_BY_DIGIT: ElementId[] = ['metal', 'metal', 'water', 'water', 'wood', 'wood', 'fire', 'fire', 'earth', 'earth'];

@Service()
export class Zodiac {
  readonly animals = ANIMALS;
  readonly elements = Object.values(ELEMENTS);

  animalById(id: string | null | undefined): Animal | undefined {
    return ANIMALS.find((a) => a.id === id);
  }

  animalForYear(year: number): Animal {
    return ANIMALS[(((year - 4) % 12) + 12) % 12];
  }

  elementForYear(year: number): Element {
    return ELEMENTS[ELEMENT_BY_DIGIT[((year % 10) + 10) % 10]];
  }

  forceForYear(year: number): Force {
    return year % 2 === 0 ? YANG : YIN;
  }

  /** The last few years of an animal, e.g. for the Zodiac grid */
  recentYears(animal: Animal, count = 4): number[] {
    const thisYear = this.lunarYear(new Date());
    let year = thisYear;
    while (this.animalForYear(year).id !== animal.id) year--;
    return Array.from({ length: count }, (_, i) => year - i * 12);
  }

  /** Full profile for a birthday string like "1998-05-12" */
  profileFor(birthday: string): ZodiacProfile | null {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(birthday)) return null;
    const date = new Date(birthday + 'T12:00:00');
    if (isNaN(date.getTime())) return null;

    const lunarYear = this.lunarYear(date);
    return {
      birthday,
      lunarYear,
      animal: this.animalForYear(lunarYear),
      element: this.elementForYear(lunarYear),
      force: this.forceForYear(lunarYear),
    };
  }

  /**
   * The Chinese year starts on Lunar New Year (between 21 Jan and 20 Feb),
   * so someone born on 10 Jan 2000 is still a 1999 Rabbit.
   * The browser's built-in Chinese calendar knows the exact dates.
   */
  lunarYear(date: Date): number {
    try {
      const parts = new Intl.DateTimeFormat('en-u-ca-chinese', { year: 'numeric' }).formatToParts(date);
      const related = parts.find((p) => (p.type as string) === 'relatedYear');
      if (related) return Number(related.value);
    } catch {
      /* fall through to the estimate below */
    }
    // Fallback: treat 4 February as the start of the year
    const y = date.getFullYear();
    const beforeNewYear = date.getMonth() < 1 || (date.getMonth() === 1 && date.getDate() < 4);
    return beforeNewYear ? y - 1 : y;
  }
}
