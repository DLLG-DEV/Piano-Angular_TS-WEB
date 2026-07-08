import { Component, signal } from '@angular/core';
import { PianoComponent } from './piano/piano';

@Component({
  selector: 'app-root',
  imports: [PianoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
