import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TabBar } from './components/tab-bar/tab-bar';

@Component({
  imports: [RouterOutlet, TabBar],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
