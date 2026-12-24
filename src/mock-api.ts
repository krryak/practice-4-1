import type { Book } from './task1-types';

function delay(ms: number) {
  return new Promise<void>(resolve => setTimeout(resolve, ms));
}

export async function fetchBooks(): Promise<Book[]> {
  await delay(800);
  if (Math.random() < 0.2) throw new Error('Сбой сети. Не удалось загрузить книги.');
  const saved = JSON.parse(localStorage.getItem('catalog') ?? '[]');
  const books: Book[] = Array.isArray(saved?.books) ? saved.books
    : saved && typeof saved === 'object' ? Object.values(saved) : saved;
  if (Array.isArray(books) && !books.every(book => book && typeof book.id === 'string'
    && typeof book.title === 'string' && Array.isArray(book.authors)
    && book.authors.every(author => typeof author === 'string'))) {
    throw new Error('Повреждены данные каталога');
  }
  if (!Array.isArray(books)) throw new Error('Повреждены данные каталога');
  return books;
}

export async function saveBooks(books: Book[]): Promise<void> {
  await delay(500);
  localStorage.setItem('catalog', JSON.stringify(books));
}
