import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Zodiac } from '../../services/zodiac';
import { Avatar } from '../../components/avatar/avatar';

/** Public page that opens from a shared link: /share?b=1998-05-12&n=Arda */
@Component({
  imports: [RouterLink, Avatar],
  selector: 'app-share',
  styleUrl: './share.css',
  templateUrl: './share.html',
})
export class Share {
  private readonly zodiac = inject(Zodiac);

  /** query params, bound by withComponentInputBinding */
  readonly b = input<string>('');
  readonly n = input<string>('');

  protected readonly result = computed(() => this.zodiac.profileFor(this.b() ?? ''));
  protected readonly who = computed(() => this.n() || '你的朋友 Your friend');
}
