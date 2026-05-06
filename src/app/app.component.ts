import { Component } from '@angular/core';
import { TarefasComponent } from './tarefas/tarefas.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TarefasComponent],
  template: '<app-tarefas></app-tarefas>'
})
export class AppComponent {
  title = 'meu-projeto-angular';
}