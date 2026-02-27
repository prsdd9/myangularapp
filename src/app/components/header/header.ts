import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { sign } from 'crypto';
import { Todos } from '../../todos/todos';

@Component({
  selector: 'app-header',
  imports: [RouterLink,Todos],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

  title = signal('My First Angular App');

   
}