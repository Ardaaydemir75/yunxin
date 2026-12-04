import { DestroyRef, Service, computed, inject, signal } from '@angular/core';

const WEEKDAYS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

@Service()
export class Clock {
  /** The current time, updated every second */
  readonly now = signal(new Date());

  /** 14:05 */
  readonly time = computed(() =>
    this.now().toLocaleTimeString('nl-BE', { hour: '2-digit', minute: '2-digit' }),
  );

  /** 14:05:09 */
  readonly timeWithSeconds = computed(() => this.now().toLocaleTimeString('nl-BE'));

  /** 2026年12月4日 */
  readonly dateCn = computed(() => {
    const d = this.now();
    return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
  });

  /** 星期五 */
  readonly weekdayCn = computed(() => WEEKDAYS[this.now().getDay()]);

  /** Friday 4 December 2026 */
  readonly dateEn = computed(() =>
    this.now().toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
  );

  /** yyyy-mm-dd, used as a "seed" for the quote of the day */
  readonly today = computed(() => this.now().toISOString().slice(0, 10));

  constructor() {
    const id = setInterval(() => this.now.set(new Date()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(id));
  }
}
