import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-topbar',
  imports: [FormsModule, CommonModule],
  templateUrl: './topbar.html',
  styleUrls: ['./topbar.scss'],
})
export class Topbar {
  searchQuery: string = '';
  showLogoutModal: boolean = false; // flag for modal

  constructor(private router: Router) {}

  onSearch() {
    if (!this.searchQuery.trim()) {
      alert('Please type a meal to search!');
      return;
    }
    this.router.navigate(['/products'], { queryParams: { search: this.searchQuery } });
    console.log('Searching for:', this.searchQuery);
  }

 
  confirmLogout() {
    this.showLogoutModal = true;
  }


  cancelLogout() {
    this.showLogoutModal = false;
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
    this.showLogoutModal = false;
 
  }
}