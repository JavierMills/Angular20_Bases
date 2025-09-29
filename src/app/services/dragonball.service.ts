import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../models/Character';


  const loadFromLocalStorage = (): Character[] => {
    const characters = localStorage.getItem('characters');
      return characters ? JSON.parse(characters) : [];
    
  }


@Injectable({
  providedIn: 'root'
})
export class DragonballService {

  constructor() { }

  public characters = signal<Character[]>(loadFromLocalStorage());


  // se ejecuta cada que una señal cambia,se recomienda encapsularlo en un nombre descriptivo
  public saveToLocal = effect( () => {

    localStorage.setItem('characters', JSON.stringify( this.characters() ) );
  })

  public addCharacter( character: Character ){
    this.characters.update( ( list ) => [ ...list, character ] );
  }

}
