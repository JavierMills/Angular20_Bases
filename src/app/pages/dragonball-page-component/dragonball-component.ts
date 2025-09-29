import { NgClass } from '@angular/common';
import { Component, signal } from '@angular/core';

interface Character {
  id:       number;
  name:     string;
  power:    number;
}


@Component({
  selector: 'app-dragonball-component',
  // imports: [NgClass],
  templateUrl: './dragonball-component.html',
 
})




export class DragonballPageComponent {

  public name = signal('');
  public power = signal(0);

  public characters = signal<Character[]>([
    { id: 1, name: 'Goku',    power: 9001 },
    // { id: 1, name: 'Vegetta', power: 8002 },
    // { id: 1, name: 'Trunks',  power: 4003 },
    // { id: 1, name: 'Krilin',  power: 3000 },
  ]);

  public addCharacter(){
   if( !this.name() || !this.power() || this.power() <=  0 ){
    return;
   }

   const newCharacter: Character = {
    id: this.characters().length + 1,
    name: this.name(),
    power: this.power()
   }

   this.characters.update( ( currentCharacters ) => [ ...currentCharacters, newCharacter ] );

    this.resetFields();

  }

  public resetFields(){
    this.name.set('');
    this.power.set(0);
  }



  //no recomendable
    // public powerClasses = computed(() => {
    //   return {
    //     'text-danger': true
    //   };
    // });
  
}

