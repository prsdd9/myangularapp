import { inject, Injectable } from '@angular/core';
import { Todo } from '../model/todo.type';
import { HttpClient } from '@angular/common/http';
import { Console } from 'console';

@Injectable({
providedIn: 'root',
})
export class Todoss {

  http = inject(HttpClient);
 /* todoItems: Array<Todo> = [{
    id: 0, 
    title: "Groceries", 
    userID: 1, 
    completed: false
  },
    {
    id: 1, 
    title: "Car wash", 
    userID: 1, 
    completed: false
  }] */
 todoItems: Array<Todo> =[]; 
      getArrayOfDataTodos(){
        console.log("Fetching todos from API...");
    
        const url = 'https://jsonplaceholder.typicode.com/todos';
    return this.http.get<Todo[]>(url);
  }
  }