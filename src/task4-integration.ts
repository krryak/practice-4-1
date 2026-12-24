import type { Book } from "./task1-types";

export function createBookFromForm(formData: FormData): Book {
  const title = String(formData.get("title") ?? "").trim();
  const authors = String(formData.get("authors") ?? "")
    .split(",").map(author => author.trim()).filter(author => author.length > 0);
  if (!title || !authors.length) {
    throw new Error("Укажите название и хотя бы одного автора");
  }

  const yearText = String(formData.get("year") ?? "").trim();
  const ratingText = String(formData.get("rating") ?? "").trim();
  const year = yearText ? parseInt(yearText, 10) : undefined;
  const rating = ratingText ? parseFloat(ratingText) : undefined;

  if (year !== undefined && (!/^\d+$/.test(yearText) || year < 1 || year > 9999)) {
    throw new Error("Год должен быть целым числом от 1 до 9999");
  }
  if (rating !== undefined && (!Number.isFinite(rating) ||
      Number(ratingText) !== rating || rating < 0 || rating > 5)) {
    throw new Error("Рейтинг должен быть числом от 0 до 5");
  }
  return { id: crypto.randomUUID(), title, authors, year, rating };
}
