import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Profile } from '../../services/profile';
import { Avatar } from '../avatar/avatar';

@Component({
  imports: [RouterLink, RouterLinkActive, Avatar],
  selector: 'app-tab-bar',
  styleUrl: './tab-bar.css',
  templateUrl: './tab-bar.html',
})
export class TabBar {
  private readonly profile = inject(Profile);
  protected readonly animal = computed(() => this.profile.zodiacProfile()?.animal);

  protected readonly tabs = [
    { path: '/chats', cn: '消息', en: 'Chats', icon: 'chat', exact: false },
    { path: '/zodiac', cn: '生肖', en: 'Zodiac', icon: 'zodiac', exact: true },
    { path: '/discover', cn: '发现', en: 'Discover', icon: 'discover', exact: true },
    { path: '/me', cn: '我', en: 'Me', icon: 'me', exact: true },
  ];
}
