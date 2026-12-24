import type { Book } from './task1-types';

function delay(ms: number) {
  return new Promise<void>(resolve => setTimeout(resolve, ms));
}

export async function fetchBooks(): Promise<Book[]> {
  await delay(800);
  if (Math.random() < 0.2) throw new Error('Сбой сети. Не удалось загрузить книги.');
  const saved = JSON.parse(localStorage.getItem('catalog') ?? '[]');
  const books = Array.isArray(saved) ? saved : saved?.books;
  if (!Array.isArray(books)) throw new Error('Повреждены данные каталога');
  return books;
}

export async function saveBooks(books: Book[]): Promise<void> {
  await delay(500);
  localStorage.setItem('catalog', JSON.stringify(books));
}
