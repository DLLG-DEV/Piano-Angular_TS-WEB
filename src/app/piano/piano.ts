import { Component } from '@angular/core';

@Component({
  selector: 'app-piano',
  imports: [],
  templateUrl: './piano.html',
  styleUrl: './piano.css',
})
export class PianoComponent {

  tocarNota(nota: string) {
    const audio = new Audio(`assets/sounds/${nota}.mp3`);
    audio.play();
  }

//   tocarNota(nota: string) {
//   console.log("Buscando carpeta de sonidos...");

//   const ruta = `/assets/sounds/${nota}.mp3`;

//   console.log("Archivo encontrado:", ruta);

//   const audio = new Audio(ruta);

//   audio.play()
//     .then(() => {
//       console.log("Nota reproducida correctamente:", nota);
//     })
//     .catch(error => {
//       console.error("Error al reproducir la nota:", nota, error);
//     });
// }
}
