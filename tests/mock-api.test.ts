import { afterEach, expect, it, vi } from 'vitest';
import { fetchBooks, saveBooks } from '../src/mock-api';

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it('читает сохранённые книги после задержки', async () => {
  vi.useFakeTimers();
  vi.spyOn(Math, 'random').mockReturnValue(0.7);
  const items = [{ id: '1', title: 'Дюна', authors: ['Фрэнк Герберт'] }];
  const data = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => data.get(key),
    setItem: (key: string, value: string) => data.set(key, value),
  });
  const writing = saveBooks(items);
  await vi.advanceTimersByTimeAsync(499);
  expect(data.size).toBe(0);
  await vi.advanceTimersByTimeAsync(1);
  await writing;
  expect(data.get('catalog')).toBe(JSON.stringify(items));
  const result = fetchBooks();
  await vi.advanceTimersByTimeAsync(800);
  expect(await result).toEqual(items);
});

it('позволяет повторить запрос после сбоя', async () => {
  vi.useFakeTimers();
  vi.spyOn(Math, 'random').mockReturnValueOnce(0.1).mockReturnValue(0.9);
  vi.stubGlobal('localStorage', { getItem: () => null });
  const failure = expect(fetchBooks()).rejects.toThrow('Сбой сети');
  await vi.advanceTimersByTimeAsync(800);
  await failure;
  const result = fetchBooks();
  await vi.advanceTimersByTimeAsync(800);
  expect(await result).toEqual([]);
});
