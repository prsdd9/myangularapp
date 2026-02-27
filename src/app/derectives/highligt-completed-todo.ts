import { Directive, effect, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: '[appHighligtCompletedTodo]',
})
export class HighligtCompletedTodo {

  isCompleted=input(false);
  constructor() { }
  el = inject(ElementRef);
  styleEffect = effect(()=>{
    if(this.isCompleted()){
      this.el.nativeElement.style.backgroundColor="lightgreen";
    }else{
      this.el.nativeElement.style.backgroundColor="yellow";

    }
    
  });

}
