import { Component, signal } from '@angular/core';
import { Greeting } from '../components/greeting/greeting';
import { Counter } from '../components/counter/counter';

@Component({
  selector: 'app-home',
  imports: [Greeting,Counter],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  homeMessage=signal('from home component');

 myKeyUp(){
    console.log('key up event triggered');
  }
  myKeyUpWithValue  (event:any){
    console.log('key up event triggered with value: ',event.target.value);  
  }
}
