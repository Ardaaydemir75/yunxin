import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Clock } from '../../services/clock';
import { Weather } from '../../services/weather';
import { Profile } from '../../services/profile';
import { Horoscope } from '../../services/horoscope';
import { Avatar } from '../../components/avatar/avatar';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet, Avatar],
  selector: 'app-chats',
  styleUrl: './chats.css',
  templateUrl: './chats.html',
})
export class Chats {
  protected readonly clock = inject(Clock);
  protected readonly weather = inject(Weather);
  protected readonly profile = inject(Profile);
  private readonly horoscope = inject(Horoscope);

  /** true when a chat is open (used to hide the list on mobile) */
  protected readonly chatOpen = signal(false);

  protected readonly zodiac = this.profile.zodiacProfile;

  protected readonly dailyQuote = computed(() => {
    const z = this.zodiac();
    return z ? this.horoscope.daily(z.animal.id, this.clock.today()) : null;
  });

  protected readonly weatherPreview = computed(() => {
    if (this.weather.error()) return this.weather.error();
    const c = this.weather.condition();
    if (!c) return '正在查看天气… Checking the weather…';
    return `${c.char} ${c.label} · ${this.weather.temperature()}°C · ${this.weather.place()}`;
  });

  constructor() {
    this.weather.load();
  }
}
