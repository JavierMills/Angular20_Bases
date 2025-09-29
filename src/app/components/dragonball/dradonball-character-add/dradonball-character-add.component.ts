import { Component, EventEmitter, input, output, signal } from '@angular/core';
import type { Character } from '../../../models/Character';

@Component({
  selector: 'dradonball-character-add',
  imports: [],
  templateUrl: './dradonball-character-add.component.html',
})
export class DradonballCharacterAddComponent { 

 public emitCharacter = output<Character>();

  public name = signal('');
  public power = signal(0);



  public addCharacter(){
    
   if( !this.name() || !this.power() || this.power() <=  0 ) return;
  
   const newCharacter: Character = {
    id: Math.floor(Math.random() * 1000) + 1,
    name: this.name(),
    power: this.power()
   }
   this.emitCharacter.emit( newCharacter );

    this.resetFields();

  }

  public resetFields(){
    this.name.set('');
    this.power.set(0);
  }


}
