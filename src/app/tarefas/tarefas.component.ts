import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tarefas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tarefas.component.html', // Note o .component aqui
  styleUrl: './tarefas.component.css'     // Note o .component aqui
})
export class TarefasComponent {
  titulo: string = 'Minha Lista de Estudos - ADS';
  novaTarefa: string = '';

  tarefas: string[] = [
    'Estudar Angular',
    'Revisar TypeScript',
    'Praticar Bindings'
  ];

  adicionarTarefa() {
    if (this.novaTarefa.trim() !== '') {
      this.tarefas.push(this.novaTarefa);
      this.novaTarefa = '';
    }
  }
}