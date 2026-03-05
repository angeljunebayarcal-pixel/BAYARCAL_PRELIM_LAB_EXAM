import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login-components',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {
  email = '';
  password = '';
  loading = false;
  private apiUrl = 'http://localhost:3000/login';

  constructor(private router: Router, private http: HttpClient) {}

  login() {
    if (!this.email || !this.password) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Info',
        text: 'Enter email and password'
      });
      return;
    }

    this.loading = true;

    this.http
      .get<any[]>(`${this.apiUrl}?email=${this.email}&password=${this.password}`)
      .subscribe({
        next: (res) => {
          this.loading = false;

          if (res.length > 0) {
            const user = res[0];

            Swal.fire({
              icon: 'success',
              title: 'Login Success',
              showConfirmButton: false,
              timer: 1500
            }).then(() => {
              if (user.email === 'user@gmail.com') this.router.navigate(['/home']);
              else this.router.navigate(['/home']);
            });
          } else {
            Swal.fire({
              icon: 'error',
              title: 'Invalid',
              text: 'Check credentials'
            });
          }
        },
        error: () => {
          this.loading = false; 
          Swal.fire({
            icon: 'error',
            title: 'Server Error',
            text: 'Something went wrong'
          });
        }
      });
  }
}