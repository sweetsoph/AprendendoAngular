import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './my-component.component.html',
  styleUrl: './my-component.component.scss'
})
export class MyComponent {
  nome: string = 'Sophia';
  idade: number = 19;
  aniversario: string = '13/09';
  hoje: string = '08/08';

  fazerAniversario(): void {
    this.idade++;
  }
}
