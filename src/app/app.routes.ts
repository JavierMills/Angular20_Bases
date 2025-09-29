import { Routes } from '@angular/router';
import { CounterPageComponent } from './pages/counter-page-component/counter';
import { HeroPageComponent } from './pages/hero/hero';
import { DragonballPageComponent } from './pages/dragonball-page-component/dragonball-component';
import { DragonballSuperPageComponent } from './pages/dragonball-super-page-component/dragonball-super-page-component';

export const routes: Routes = [
    {
        path: '',
        component: CounterPageComponent
    },
     {
        path: 'hero',
        component: HeroPageComponent
    },
      {
        path: 'dragonball',
        component: DragonballPageComponent
    },
    {
        path: 'dragonball-super',
        component: DragonballSuperPageComponent
    },
    {
        path: '**',
        redirectTo: ''
    }
];
