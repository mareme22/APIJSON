import { Component, signal } from '@angular/core';
import { Images } from './images/images';
@Component({
  selector: 'app-root',
  imports: [Images],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('APIjson');
}
