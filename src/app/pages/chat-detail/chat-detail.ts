import { Component, ElementRef, afterRenderEffect, computed, effect, inject, input, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Clock } from '../../services/clock';
import { Weather } from '../../services/weather';
import { Profile } from '../../services/profile';
import { Horoscope } from '../../services/horoscope';
import { Avatar } from '../../components/avatar/avatar';
import { Animal, Quote } from '../../models/zodiac';

interface Message {
  from: 'bot' | 'me';
  lines: string[];
}

@Component({
  imports: [RouterLink, Avatar],
  selector: 'app-chat-detail',
  styleUrl: './chat-detail.css',
  templateUrl: './chat-detail.html',
})
export class ChatDetail {
  /** Comes from the route: /chats/:id */
  readonly id = input.required<string>();

  protected readonly clock = inject(Clock);
  protected readonly weather = inject(Weather);
  protected readonly profile = inject(Profile);
  private readonly horoscope = inject(Horoscope);

  protected readonly zodiac = this.profile.zodiacProfile;

  /** Extra messages the user adds by tapping the buttons */
  protected readonly extra = signal<Message[]>([]);
  private lastQuote: Quote | undefined;

  protected readonly title = computed(() => {
    switch (this.id()) {
      case 'weather': return '天气 Weather';
      case 'clock': return '时间 Time';
      default: {
        const z = this.zodiac();
        return z ? `${z.element.char}${z.animal.char} ${z.animal.name}` : '你的生肖 Your zodiac';
      }
    }
  });

  protected readonly botAnimal = computed<Animal | undefined>(() =>
    this.id() === 'zodiac' ? this.zodiac()?.animal : undefined,
  );

  protected readonly botFallback = computed(() =>
    this.id() === 'weather' ? (this.weather.condition()?.char ?? '天') : this.id() === 'clock' ? '时' : '?',
  );

  protected readonly botImage = computed(() =>
    this.id() === 'weather' ? 'bot-weather.png' : this.id() === 'clock' ? 'logo.png' : undefined,
  );

  /** The opening messages, rebuilt whenever the signals they read change */
  protected readonly messages = computed<Message[]>(() => {
    switch (this.id()) {
      case 'weather':
        return [this.weatherMessage()];
      case 'clock':
        return [
          {
            from: 'bot',
            lines: [
              `现在是 ${this.clock.timeWithSeconds()}`,
              `${this.clock.dateCn()} ${this.clock.weekdayCn()}`,
              this.clock.dateEn(),
            ],
          },
        ];
      default: {
        const z = this.zodiac();
        if (!z) {
          return [{ from: 'bot', lines: ['你好！我还不知道你的生日。', "Hi! I don't know your birthday yet."] }];
        }
        const q = this.horoscope.daily(z.animal.id, this.clock.today());
        const color = this.horoscope.luckyColor(z.animal.id, this.clock.today());
        return [
          { from: 'bot', lines: [`你好！我是你的${z.animal.char}。`, `Hi! I'm your ${z.element.name} ${z.animal.name}.`] },
          { from: 'bot', lines: [`今日一言：${q.cn}`, q.en] },
          {
            from: 'bot',
            lines: [
              `幸运数字 Lucky number: ${this.horoscope.luckyNumber(z.animal.id, this.clock.today())}`,
              `幸运颜色 Lucky colour: ${color.cn} ${color.en}`,
            ],
          },
        ];
      }
    }
  });

  protected readonly allMessages = computed(() => [...this.messages(), ...this.extra()]);

  private readonly messagesBox = viewChild<ElementRef<HTMLElement>>('messagesBox');

  constructor() {
    // New chat opened -> clear the extra messages
    effect(() => {
      this.id();
      this.extra.set([]);
    });

    // New message on screen -> scroll to the bottom, like a real chat app
    afterRenderEffect(() => {
      this.allMessages();
      const box = this.messagesBox()?.nativeElement;
      box?.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
    });
  }

  protected askAgain(): void {
    const z = this.zodiac();
    if (this.id() === 'zodiac' && z) {
      this.lastQuote = this.horoscope.random(z.animal.id, this.lastQuote);
      this.push('再来一句！One more please!', [this.lastQuote.cn, this.lastQuote.en]);
    } else if (this.id() === 'weather') {
      this.push('现在天气怎么样？', this.weatherMessage().lines);
    } else if (this.id() === 'clock') {
      this.push('几点了？', [`现在是 ${this.clock.timeWithSeconds()}`]);
    }
  }

  protected askElement(): void {
    const z = this.zodiac();
    if (!z) return;
    const f = this.horoscope.elementFeature(z.element.id);
    this.push('我的五行是什么？What is my element?', [
      f.cn,
      f.en,
      `${z.force.char} ${z.force.name}: ${z.force.meaning}`,
    ]);
  }

  private push(question: string, answer: string[]): void {
    this.extra.update((list) => [
      ...list,
      { from: 'me', lines: [question] },
      { from: 'bot', lines: answer },
    ]);
  }

  private weatherMessage(): Message {
    const c = this.weather.condition();
    if (this.weather.error()) return { from: 'bot', lines: [this.weather.error()!] };
    if (!c) return { from: 'bot', lines: ['正在查看天气…', 'Checking the weather…'] };
    return {
      from: 'bot',
      lines: [
        `${this.weather.place()}：${c.char}（${c.pinyin}）`,
        `${c.label}, ${this.weather.temperature()}°C`,
        `风速 Wind: ${this.weather.wind()} km/h`,
      ],
    };
  }
}
