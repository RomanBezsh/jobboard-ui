import { computed, Injectable, Service, signal } from '@angular/core';

const STORAGE_KEY = "selected";

@Injectable({ providedIn: 'root' })
export class FavoritesStore {
  private ids = signal<number[]>(this.loadIds());
  readonly count = computed(() => this.ids().length);
  readonly selected = this.ids.asReadonly();

  toggle(id: number): void {
    this.ids.update((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.ids()));
  }

  private loadIds(): number[] {
    if (typeof localStorage === 'undefined') return [];

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((item): item is number => typeof item === 'number')
        : [];
    } catch {
      return [];
    }

  }
}
