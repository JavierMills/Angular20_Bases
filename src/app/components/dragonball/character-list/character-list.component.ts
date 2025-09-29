import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import type { Character } from '../../../models/Character';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'dragonball-character-list',
  imports: [TitleCasePipe],
  templateUrl: './character-list.component.html',
})
export class CharacterListComponent { 

 public characters = input.required<Character[]>();
 public listado = input.required<string>();


 

  
}
