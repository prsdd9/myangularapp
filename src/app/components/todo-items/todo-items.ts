import { Component, input } from '@angular/core';
import { Todo } from '../../model/todo.type';
import { HighligtCompletedTodo } from '../../derectives/highligt-completed-todo';

@Component({
  selector: 'app-todo-items',
  imports: [HighligtCompletedTodo],
  templateUrl: './todo-items.html',
  styleUrl: './todo-items.scss',
})
export class TodoItems {
 item= input<Todo>();
}
