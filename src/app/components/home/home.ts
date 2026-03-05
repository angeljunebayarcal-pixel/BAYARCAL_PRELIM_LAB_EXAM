import { Component } from '@angular/core';
import { Topbar } from './topbar/topbar';
import { Sidebar } from './sidebar/sidebar';
import { Content } from './content/content';

@Component({
  selector: 'app-home',
  imports: [Topbar, Sidebar,Content],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

}
