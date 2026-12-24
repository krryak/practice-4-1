import type { Book } from './task1-types';
import type { BookCatalog } from './task6-classes';

export class Wishlist {
  private favoriteIds: string[];

  constructor(ids: string[] = []) {
    this.favoriteIds = [...new Set(ids)];
  }

  has(id: string) { return this.favoriteIds.includes(id); }
  get count() { return this.favoriteIds.length; }
  getFavoriteIds() { return [...this.favoriteIds]; }

  toggle(id: string): void {
    this.favoriteIds = this.has(id)
      ? this.favoriteIds.filter(key => key !== id)
      : [...this.favoriteIds, id];
  }

  getFavorites(catalog: BookCatalog): Book[] {
    return catalog.getBooks().filter(book => this.has(book.id));
  }
}
