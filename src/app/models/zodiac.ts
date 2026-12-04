export type AnimalId =
  | 'rat' | 'ox' | 'tiger' | 'rabbit' | 'dragon' | 'snake'
  | 'horse' | 'goat' | 'monkey' | 'rooster' | 'dog' | 'pig';

export type ElementId = 'metal' | 'water' | 'wood' | 'fire' | 'earth';

export interface Animal {
  id: AnimalId;
  char: string;            // 鼠
  pinyin: string;          // shǔ
  name: string;            // Rat
  traits: string[];
  fixedElement: ElementId; // the animal's own element
}

export interface Element {
  id: ElementId;
  char: string;   // 金
  pinyin: string; // jīn
  name: string;   // Metal
  color: string;
  meaning: string;
}

export interface Force {
  char: '阳' | '阴';
  pinyin: string;
  name: 'Yang' | 'Yin';
  meaning: string;
}

/** Everything we calculate from one birthday */
export interface ZodiacProfile {
  birthday: string;  // yyyy-mm-dd
  lunarYear: number; // the Chinese year the birthday falls in
  animal: Animal;
  element: Element;
  force: Force;
}

export interface Quote {
  cn: string;
  en: string;
}
