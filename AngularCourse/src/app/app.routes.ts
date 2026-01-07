import { Routes } from '@angular/router';
import { Fils } from './components/fils/fils';
import { Parent } from './components/parent/parent';

export const routes: Routes = [
    {
        path: '/fils',
        component: Fils
    },
    {
        path: '/parent',
        component: Parent
    }
];
