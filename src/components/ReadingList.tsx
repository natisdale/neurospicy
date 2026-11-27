import type { Book } from '../content/topics';
import { SectionLabel } from './Tree';
import './ReadingList.css';

/** Figma: reading-list (347:5751) — fills width and wraps items on smaller screens. */
export function ReadingList({ title, books }: { title: string; books: Book[] }) {
  return (
    <section className="reading-list">
      <SectionLabel>{title}</SectionLabel>
      <ul className="reading-list__items">
        {books.map((book) => (
          <li key={book.title} className="item-thumbnail">
            <img className="item-thumbnail__cover" src={book.cover} alt="" loading="lazy" />
            <p className="item-thumbnail__title paragraph">{book.title}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
