import { Component, inject } from '@angular/core';
import { CharacterListComponent } from "../../components/dragonball/character-list/character-list.component";
import { Character } from '../../models/Character';
import { DradonballCharacterAddComponent } from '../../components/dragonball/dradonball-character-add/dradonball-character-add.component';
import { DragonballService } from '../../services/dragonball.service';


@Component({
  selector: 'app-dragonball-super-page-component',
  imports: [CharacterListComponent, DradonballCharacterAddComponent],
  templateUrl: './dragonball-super-page-component.html',
})
export class DragonballSuperPageComponent {


 dragonballService = inject(DragonballService);

  public characters = this.dragonballService.characters;


  public addCharacter( character: Character ){
    this.dragonballService.addCharacter( character );
  }




}
