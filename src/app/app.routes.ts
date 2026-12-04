import { Routes } from '@angular/router';
import { Chats } from './pages/chats/chats';
import { ChatDetail } from './pages/chat-detail/chat-detail';
import { Zodiac } from './pages/zodiac/zodiac';
import { Discover } from './pages/discover/discover';
import { Me } from './pages/me/me';
import { Share } from './pages/share/share';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'chats' },
  {
    path: 'chats',
    component: Chats,
    title: '运信 · 消息',
    // On desktop the chat opens next to the list, on mobile it replaces it
    children: [{ path: ':id', component: ChatDetail }],
  },
  { path: 'zodiac', component: Zodiac, title: '运信 · 生肖' },
  { path: 'discover', component: Discover, title: '运信 · 发现' },
  { path: 'me', component: Me, title: '运信 · 我' },
  { path: 'share', component: Share, title: '运信 · 我的生肖' },
  { path: '**', redirectTo: 'chats' },
];
