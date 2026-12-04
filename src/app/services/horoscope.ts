import { Service } from '@angular/core';
import { AnimalId, ElementId, Quote } from '../models/zodiac';

const QUOTES: Record<AnimalId, Quote[]> = {
  rat: [
    { cn: '机会总是留给有准备的鼠。', en: 'Opportunity favours the prepared Rat.' },
    { cn: '今天你的直觉很灵，相信第一个想法。', en: 'Your instincts are sharp today, trust your first idea.' },
    { cn: '小心花钱，存一点给明天。', en: 'Spend carefully, save a little for tomorrow.' },
  ],
  ox: [
    { cn: '慢慢来，比较快。', en: 'Slow and steady gets there faster.' },
    { cn: '你的努力今天会被看见。', en: 'Your hard work gets noticed today.' },
    { cn: '休息一下也是前进。', en: 'Resting is also moving forward.' },
  ],
  tiger: [
    { cn: '勇敢一点，世界会让路。', en: 'Be a little braver, the world will make way.' },
    { cn: '今天适合开始新的挑战。', en: 'A good day to start a new challenge.' },
    { cn: '真正的力量来自冷静。', en: 'Real strength comes from calm.' },
  ],
  rabbit: [
    { cn: '温柔也是一种力量。', en: 'Gentleness is a kind of strength.' },
    { cn: '今天的好运藏在小事里。', en: "Today's luck hides in small things." },
    { cn: '给自己泡一杯茶，慢慢想。', en: 'Make yourself some tea and think it through.' },
  ],
  dragon: [
    { cn: '你天生就会发光。', en: 'You were born to shine.' },
    { cn: '大胆说出你的计划。', en: 'Say your plans out loud.' },
    { cn: '带领别人之前，先听听他们。', en: 'Listen before you lead.' },
  ],
  snake: [
    { cn: '安静的人看得最清楚。', en: 'The quiet ones see most clearly.' },
    { cn: '相信你的第六感。', en: 'Trust your sixth sense.' },
    { cn: '今天适合学习新东西。', en: 'A good day to learn something new.' },
  ],
  horse: [
    { cn: '自由的风在等你。', en: 'The wind of freedom is waiting for you.' },
    { cn: '出去走走，灵感就来了。', en: 'Go for a walk and inspiration will follow.' },
    { cn: '跑得快，也要记得看风景。', en: 'Run fast, but remember to enjoy the view.' },
  ],
  goat: [
    { cn: '你的创意今天特别闪亮。', en: 'Your creativity shines extra bright today.' },
    { cn: '和朋友在一起，心会更暖。', en: 'Time with friends warms the heart.' },
    { cn: '不必完美，真诚就好。', en: 'No need to be perfect, just be sincere.' },
  ],
  monkey: [
    { cn: '好奇心会带你去好地方。', en: 'Curiosity will lead you somewhere good.' },
    { cn: '用幽默解决今天的问题。', en: "Solve today's problems with humour." },
    { cn: '把聪明用在对的地方。', en: 'Use your cleverness in the right place.' },
  ],
  rooster: [
    { cn: '早起的鸡有好运。', en: 'The early Rooster catches the luck.' },
    { cn: '细节决定成败。', en: 'Details decide success.' },
    { cn: '今天说真话会有回报。', en: 'Honesty pays off today.' },
  ],
  dog: [
    { cn: '忠诚是你最大的财富。', en: 'Loyalty is your greatest treasure.' },
    { cn: '有人今天需要你的帮助。', en: 'Someone needs your help today.' },
    { cn: '保护别人之前，也照顾好自己。', en: 'Take care of yourself before protecting others.' },
  ],
  pig: [
    { cn: '分享让快乐加倍。', en: 'Sharing doubles the joy.' },
    { cn: '今天适合吃一顿好的。', en: 'A good day for a great meal.' },
    { cn: '你的善良会回到你身边。', en: 'Your kindness will come back to you.' },
  ],
};

const ELEMENT_FEATURES: Record<ElementId, Quote> = {
  metal: { cn: '金：意志坚定，说到做到。', en: 'Metal: strong-willed, you keep your word.' },
  water: { cn: '水：随机应变，以柔克刚。', en: 'Water: adaptable, softness overcomes hardness.' },
  wood: { cn: '木：不断成长，乐于助人。', en: 'Wood: always growing, happy to help.' },
  fire: { cn: '火：热情如火，敢想敢做。', en: 'Fire: passionate, dares to dream and do.' },
  earth: { cn: '土：脚踏实地，让人安心。', en: 'Earth: grounded, people feel safe around you.' },
};

const LUCKY_COLORS = [
  { cn: '红色', en: 'red', hex: '#C8102E' },
  { cn: '金色', en: 'gold', hex: '#D4A017' },
  { cn: '绿色', en: 'green', hex: '#07C160' },
  { cn: '蓝色', en: 'blue', hex: '#2F6FB5' },
  { cn: '紫色', en: 'purple', hex: '#7B4FA0' },
];

@Service()
export class Horoscope {
  quotesFor(animal: AnimalId): Quote[] {
    return QUOTES[animal];
  }

  elementFeature(element: ElementId): Quote {
    return ELEMENT_FEATURES[element];
  }

  /** A random quote, different from the one passed in (if any) */
  random(animal: AnimalId, not?: Quote): Quote {
    const list = QUOTES[animal].filter((q) => q !== not);
    return list[Math.floor(Math.random() * list.length)];
  }

  /** Same quote all day long, a new one tomorrow */
  daily(animal: AnimalId, day: string): Quote {
    const list = QUOTES[animal];
    return list[hash(day + animal) % list.length];
  }

  luckyNumber(animal: AnimalId, day: string): number {
    return (hash(animal + day) % 9) + 1;
  }

  luckyColor(animal: AnimalId, day: string) {
    return LUCKY_COLORS[hash(day + '-' + animal) % LUCKY_COLORS.length];
  }
}

/** Tiny string hash so "random" daily values stay the same all day */
function hash(text: string): number {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}
