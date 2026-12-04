import { Service, signal } from '@angular/core';
import { ZodiacProfile } from '../models/zodiac';

@Service()
export class Share {
  /** Shows "copied!" feedback for a moment */
  readonly copied = signal(false);

  /** e.g. https://site.com/share?b=1998-05-12&n=Arda */
  linkFor(birthday: string, name = ''): string {
    const url = new URL('share', document.baseURI);
    url.searchParams.set('b', birthday);
    if (name) url.searchParams.set('n', name);
    return url.toString();
  }

  textFor(profile: ZodiacProfile, name = ''): string {
    const who = name || 'I';
    const verb = name ? 'is' : 'am';
    const article = /^[AEIOU]/.test(profile.element.name) ? 'an' : 'a';
    return (
      `${who} ${verb} ${article} ${profile.element.name} ${profile.animal.name} ` +
      `${profile.element.char}${profile.animal.char} (${profile.force.name} ${profile.force.char}) 🧧 ` +
      `What's your Chinese zodiac?`
    );
  }

  canNativeShare(): boolean {
    return typeof navigator.share === 'function';
  }

  /** Opens the phone's share sheet */
  async nativeShare(text: string, url: string): Promise<void> {
    try {
      await navigator.share({ title: '运信 YùnXìn', text, url });
    } catch {
      /* user cancelled */
    }
  }

  async copy(url: string): Promise<void> {
    await navigator.clipboard.writeText(url);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }

  socialLinks(text: string, url: string) {
    const t = encodeURIComponent(text);
    const u = encodeURIComponent(url);
    return [
      { name: 'WhatsApp', href: `https://wa.me/?text=${t}%20${u}` },
      { name: 'X', href: `https://x.com/intent/post?text=${t}&url=${u}` },
      { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
      { name: 'Telegram', href: `https://t.me/share/url?url=${u}&text=${t}` },
    ];
  }
}
