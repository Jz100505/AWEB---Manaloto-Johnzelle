import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, interval } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
  // Required data from previous steps
  presentDate = new Date();
  time$ = interval(1000).pipe(map(() => new Date()));
  price: number = 20000;

  // New properties for requested pipes
  piValue: number = 3.1415926535;
  fruitArray: string[] = ['Apple', 'Banana', 'Cherry', 'Date'];
  welcomeMessage: string = 'Welcome to Angular Pipes Gallery';
  textTransformSample: string = 'Transform This Text';

  // Animation Handler
  onCardClick(event: MouseEvent) {
    const card = event.currentTarget as HTMLElement;
    card.classList.add('clicked');
    setTimeout(() => card.classList.remove('clicked'), 300);
  }
}
