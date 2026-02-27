import { Component, inject, output, signal } from '@angular/core';
import { Todoss } from '../services/todos';
import { sign } from 'crypto';
import { Todo } from '../model/todo.type';
import { catchError } from 'rxjs';
import { NgIf } from '@angular/common';
import { HighligtCompletedTodo } from '../derectives/highligt-completed-todo';
import { TodoItems } from '../components/todo-items/todo-items';

@Component({
  selector: 'app-todos',
  imports: [NgIf,TodoItems],
  templateUrl: './todos.html',
  styleUrl: './todos.scss',
})
export class Todos {

  todo = inject(Todoss);
  //Convert to signal
  todos = signal<Array<Todo>>([]);
  ngOnInit():void {
    console.log("Todos component initialized");
    //console.log(this.todo.todoItems);
    //this.todoItems.set(this.todo.todoItems);
    this.todo.getArrayOfDataTodos().pipe(
      catchError((error) => {
        console.error('Error fetching todos:', error);
        return [];
      })
    ).subscribe((tododata) => {
      this.todos.set(tododata);
    });
  
  
  }


updateTodoItems(todoItem :Todo){

  this.todos.update((currenttodo) => {
  
  
  });
}


}
