import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Zodiac } from '../../services/zodiac';
import { Profile } from '../../services/profile';
import { Horoscope } from '../../services/horoscope';
import { Clock } from '../../services/clock';
import { Avatar } from '../../components/avatar/avatar';
import { AnimalId, Quote } from '../../models/zodiac';

@Component({
  imports: [RouterLink, Avatar],
  selector: 'app-discover',
  styleUrl: './discover.css',
  templateUrl: './discover.html',
})
export class Discover {
  protected readonly zodiac = inject(Zodiac);
  private readonly profile = inject(Profile);
  private readonly horoscope = inject(Horoscope);
  private readonly clock = inject(Clock);

  /** Starts as the user's own animal, but can be changed with the dropdown */
  protected readonly selectedId = linkedSignal<AnimalId>(
    () => this.profile.zodiacProfile()?.animal.id ?? 'dragon',
  );
  protected readonly animal = computed(() => this.zodiac.animalById(this.selectedId())!);

  protected readonly quote = linkedSignal<Quote>(() =>
    this.horoscope.daily(this.selectedId(), this.clock.today()),
  );
  protected readonly feature = computed(() =>
    this.horoscope.elementFeature(this.animal().fixedElement),
  );
  protected readonly luckyNumber = computed(() =>
    this.horoscope.luckyNumber(this.selectedId(), this.clock.today()),
  );
  protected readonly luckyColor = computed(() =>
    this.horoscope.luckyColor(this.selectedId(), this.clock.today()),
  );

  protected readonly shaking = signal(false);

  /** 摇一摇: shake for a new random quote */
  protected shake(): void {
    this.shaking.set(true);
    setTimeout(() => {
      this.quote.set(this.horoscope.random(this.selectedId(), this.quote()));
      this.shaking.set(false);
    }, 600);
  }

  protected pickRandomAnimal(): void {
    const list = this.zodiac.animals;
    this.selectedId.set(list[Math.floor(Math.random() * list.length)].id);
  }
}
