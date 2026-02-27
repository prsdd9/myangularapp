import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter {
counterValue=signal(0);
incrementCounter(){
this.counterValue.update(value=>value+1);

}
decrementCounter(){
this.counterValue.update(value=>value-1);
}


resetcounter(){
this.counterValue.set(0);
}


}
