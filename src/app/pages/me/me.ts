import { Component, computed, inject, signal } from '@angular/core';
import { Profile } from '../../services/profile';
import { Share } from '../../services/share';
import { Horoscope } from '../../services/horoscope';
import { Avatar } from '../../components/avatar/avatar';

@Component({
  imports: [Avatar],
  selector: 'app-me',
  styleUrl: './me.css',
  templateUrl: './me.html',
})
export class Me {
  protected readonly profile = inject(Profile);
  protected readonly share = inject(Share);
  private readonly horoscope = inject(Horoscope);

  protected readonly zodiac = this.profile.zodiacProfile;
  /** falls back to the character until public/forces/yang.png and yin.png exist */
  protected readonly forceImgMissing = signal(false);
  protected readonly today = new Date().toISOString().slice(0, 10);

  protected readonly elementFeature = computed(() => {
    const z = this.zodiac();
    return z ? this.horoscope.elementFeature(z.element.id) : null;
  });

  protected readonly shareUrl = computed(() =>
    this.share.linkFor(this.profile.birthday(), this.profile.name()),
  );

  protected readonly shareText = computed(() => {
    const z = this.zodiac();
    return z ? this.share.textFor(z, this.profile.name()) : '';
  });

  protected readonly socials = computed(() =>
    this.share.socialLinks(this.shareText(), this.shareUrl()),
  );
}
