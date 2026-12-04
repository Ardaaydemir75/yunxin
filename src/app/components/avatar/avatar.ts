import { Component, computed, input, linkedSignal, numberAttribute } from '@angular/core';
import { Animal } from '../../models/zodiac';

/**
 * Shows the mascot picture (public/mascots/<id>.png).
 * If the picture is missing, it falls back to the Chinese character.
 */
@Component({
  selector: 'app-avatar',
  styleUrl: './avatar.css',
  templateUrl: './avatar.html',
  host: {
    '[style.--size.px]': 'size()',
  },
})
export class Avatar {
  readonly animal = input<Animal | undefined>();
  /** Any image path; overrides the mascot */
  readonly src = input<string>();
  /** Character to show when there is no image */
  readonly fallback = input<string>('运');
  readonly size = input(44, { transform: numberAttribute });
  readonly color = input('var(--green)');
  /** Background behind the image (pictures with a transparent background) */
  readonly bg = input('transparent');

  protected readonly imageUrl = computed(() => {
    const a = this.animal();
    return this.src() ?? (a ? `mascots/${a.id}.png` : 'logo.png');
  });

  protected readonly char = computed(() => this.animal()?.char ?? this.fallback());

  /** true when the image failed to load; resets when the url changes */
  protected readonly broken = linkedSignal({ source: this.imageUrl, computation: () => false });
}
