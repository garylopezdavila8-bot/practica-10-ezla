import { Component } from '@angular/core';
import { CalculadoraComponent } from './components/calculadora/calculadora';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CalculadoraComponent], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'calculadora-app';
}
