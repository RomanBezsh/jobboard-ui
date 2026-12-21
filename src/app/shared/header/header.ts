import { Component, inject } from '@angular/core';
import { FavoritesStore } from '../../features/jobs/favorites-store';

@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  readonly favorites = inject(FavoritesStore);
}
