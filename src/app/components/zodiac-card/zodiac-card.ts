import { Component, computed, inject, input } from '@angular/core';
import { Animal } from '../../models/zodiac';
import { ELEMENTS, Zodiac } from '../../services/zodiac';
import { Avatar } from '../avatar/avatar';

@Component({
  imports: [Avatar],
  selector: 'app-zodiac-card',
  styleUrl: './zodiac-card.css',
  templateUrl: './zodiac-card.html',
  host: { '[class.mine]': 'mine()' },
})
export class ZodiacCard {
  private readonly zodiac = inject(Zodiac);

  readonly animal = input.required<Animal>();
  /** Highlight the user's own animal */
  readonly mine = input(false);

  protected readonly element = computed(() => ELEMENTS[this.animal().fixedElement]);
  protected readonly years = computed(() => this.zodiac.recentYears(this.animal()));
}
