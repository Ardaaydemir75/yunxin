import { Service, computed, effect, inject, signal } from '@angular/core';
import { Zodiac } from './zodiac';

const STORAGE_KEY = 'yunxin.profile';

@Service()
export class Profile {
  private readonly zodiac = inject(Zodiac);
  private readonly saved = load();

  readonly name = signal(this.saved.name);
  readonly birthday = signal(this.saved.birthday);

  /** Recalculated automatically whenever the birthday changes */
  readonly zodiacProfile = computed(() => this.zodiac.profileFor(this.birthday()));
  readonly hasProfile = computed(() => this.zodiacProfile() !== null);

  constructor() {
    // Save to localStorage whenever name or birthday changes
    effect(() => {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ name: this.name(), birthday: this.birthday() }),
      );
    });
  }
}

function load(): { name: string; birthday: string } {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    return { name: data.name ?? '', birthday: data.birthday ?? '' };
  } catch {
    return { name: '', birthday: '' };
  }
}
