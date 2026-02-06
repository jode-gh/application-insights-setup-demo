import { Routes } from '@angular/router';
import { ItemsListComponent } from './pages/items-list.component';
import { AddItemComponent } from './pages/add-item.component';
import { ItemDetailComponent } from './pages/item-detail.component';

export const routes: Routes = [
    { path: '', redirectTo: '/items', pathMatch: 'full' },
    { path: 'items', component: ItemsListComponent },
    { path: 'add', component: AddItemComponent },
    { path: 'item/:id', component: ItemDetailComponent }
];
