import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  imports: [],
  selector: 'app-login-page',
  styleUrl: './login-page.css',
  templateUrl: './login-page.html',
})
export class LoginPage {
  private auth = inject(AuthService);
  private router = inject(Router);

  login(): void {
    this.auth.login();
    this.router.navigate(['/profile']);
  }
}
