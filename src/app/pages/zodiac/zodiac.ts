import { Component, computed, inject, signal } from '@angular/core';
import { Zodiac as ZodiacService } from '../../services/zodiac';
import { Profile } from '../../services/profile';
import { ZodiacCard } from '../../components/zodiac-card/zodiac-card';

@Component({
  imports: [ZodiacCard],
  selector: 'app-zodiac',
  styleUrl: './zodiac.css',
  templateUrl: './zodiac.html',
})
export class Zodiac {
  private readonly zodiac = inject(ZodiacService);
  private readonly profile = inject(Profile);

  protected readonly search = signal('');
  protected readonly myAnimal = computed(() => this.profile.zodiacProfile()?.animal.id);

  /** Filter by name, character or pinyin */
  protected readonly animals = computed(() => {
    const q = this.search().trim().toLowerCase();
    if (!q) return this.zodiac.animals;
    return this.zodiac.animals.filter((a) =>
      [a.name, a.char, a.pinyin, ...a.traits].some((v) => v.toLowerCase().includes(q)),
    );
  });

  protected readonly elements = this.zodiac.elements;
}
