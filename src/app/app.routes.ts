import { Routes } from '@angular/router';
import { Login } from './components/auth/login/login';
import { Home } from './components/home/home';
import { Myorder } from './pages/myorder/myorder';
import { Orderhistory } from './pages/orderhistory/orderhistory';
import { Productlist } from './pages/productlist/productlist';
import { provideHttpClient } from '@angular/common/http'; 

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    component: Login,
    providers: [provideHttpClient()] 
  },

  {
    path: 'home',
    component: Home,
    children: [
      { path: '', component: Productlist },
      { path: 'productslist', component: Productlist },
      { path: 'myorder', component: Myorder },
      { path: 'orderhistory', component: Orderhistory },
    ]
  }
];