'use client';

import { useState } from 'react';
import { books } from '@/data/books';
import BookshelfCarousel from '@/components/BookshelfCarousel';
import Image from 'next/image';
import Link from 'next/link';

const sortedBooks = [...books].sort((a, b) => {
  const dateA = Date.parse(a.readDate || '');
  const dateB = Date.parse(b.readDate || '');
  const hasDateA = Number.isFinite(dateA);
  const hasDateB = Number.isFinite(dateB);

  if (!hasDateA) return hasDateB ? 1 : 0;
  if (!hasDateB) return -1;
  return dateB - dateA;
});

export default function ReadingPageContent() {
  const [selectedBook, setSelectedBook] = useState(null);
  const displayBooks = selectedBook
    ? [selectedBook, ...sortedBooks.filter((book) => book.id !== selectedBook.id)]
    : sortedBooks;

  return (
    <div className="reading-page">
      <BookshelfCarousel
        books={sortedBooks}
        showDetails={false}
        onBookSelect={setSelectedBook}
      />
      <hr className="reading-divider" />

      <section className="reading-book-list" aria-label="Books read">
        {displayBooks.map((book, index) => (
          <article className="reading-book-entry" key={book.id || book.title}>
            {index > 0 && <hr className="reading-book-divider" />}

            <div className="reading-book-row">
              <Image
                src={book.coverImg}
                alt={book.title}
                width={160}
                height={160}
                sizes="(max-width: 639px) 100px, (max-width: 767px) 140px, 160px"
                className="reading-book-cover"
              />

              <div className="reading-book-copy">
                <Link href={book.link} className="reading-book-title">
                  <h2>{book.title}</h2>
                </Link>
                <p className="reading-book-author">{book.author}</p>
                {(book.readDate || book.rating) && (
                  <p className="reading-book-meta">
                    {book.readDate && `Read: ${book.readDate}`}
                    {book.readDate && book.rating && ' • '}
                    {book.rating && `Rating: ${book.rating}`}
                  </p>
                )}
                <p className="reading-book-summary">{book.summary}</p>
                <Link href={book.link} className="reading-book-thoughts">
                  {book.linkLabel || 'Read my thoughts'}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
