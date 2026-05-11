import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-calculadora',
  standalone: true,
  imports: [FormsModule], 
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css'
})
export class CalculadoraComponent {
  // Variables para almacenar los números y el resultado
  numero1: number = 0;
  numero2: number = 0;
  resultado: number = 0;

  // Funciones para los botones
  sumar() {
    this.resultado = this.numero1 + this.numero2;
  }

  restar() {
    this.resultado = this.numero1 - this.numero2;
  }

  multiplicar() {
    this.resultado = this.numero1 * this.numero2;
  }

  dividir() {
    // Evitamos la división por cero
    if (this.numero2 !== 0) {
      this.resultado = this.numero1 / this.numero2;
    } else {
      this.resultado = 0;
      alert("No se puede dividir entre cero");
    }
  }
}
