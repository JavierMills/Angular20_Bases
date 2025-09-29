import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CounterPageComponent {


  constructor() { 
    setInterval( () => {
      console.log('tick')
      this.counterSignal.update( (current) => current + 1 );
    }, 1000);
  }



  public counter: number = 1;
  public counterSignal = signal(1);


  public increaseBy(value: number) {
    this.counter += value;
    this.counterSignal.update( (current) => current + value );
  }

   public decreaseBy(value: number) {
    this.counter -= value;
    this.counterSignal.update( (current) => current - value );
  }

   public reset() {
    this.counter = 0;
    this.counterSignal.set(0);
  }

}
