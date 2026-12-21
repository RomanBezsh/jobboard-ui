import { Component, inject } from '@angular/core';
import { FavoritesStore } from '../../features/jobs/favorites-store';
import { AuthService } from '../../core/auth/auth.service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  readonly favorites = inject(FavoritesStore);
  readonly auth = inject(AuthService);

  private router  = inject(Router);

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
