import { Component, computed, signal } from '@angular/core';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrls: ['../../app.css'],
  imports: [UpperCasePipe]

})

export class HeroPageComponent {

  public name = signal('Javier');
  public age = signal(30);


  public heroDescription = computed(() => {
    const description = `${ this.name() } - ${ this.age() } years old`;
    return description;
  })

  public capitalizedHeroName = computed( () => {
    return this.name().toUpperCase();
  })

  public changeHero() {
    this.name.set('Spiderman');
    this.age.set(25);
  }

  public resetForm(){
    this.name.set('Javier');
    this.age.set(30);
  }

  public chageAge(){
    this.age.set(34);
  }

}
