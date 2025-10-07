import { useState, useEffect } from 'react';
import LibraryImg from '../assets/library1.jpg';
import BookReader from '../reusable_components/BookReader.tsx'

interface LibraryContentProps {
  query: string;
}

interface Book {
  id: number;
  title: string;
  author_id: number;
  type: 'borrowed' | 'purchased';
  file_path: string;
  publishedYear: number;
  image?: string; // optional if you later add images in DB
}

const LibraryContent = ({ query }: LibraryContentProps) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedBook, setSelectedBook] = useState<{filePath: string, title: string} | null>(null);

  useEffect(() => {
    const fetchLibrary = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('http://localhost/myapp/user_library.php', {
          credentials: 'include',
        });
        const data = await res.json();
        if (res.ok) {
          // Optional: filter by query if needed
          const filtered = query
            ? data.filter((b: Book) =>
                b.title.toLowerCase().includes(query.toLowerCase())
              )
            : data;
          setBooks(filtered);
        } else {
          setError(data.error || 'Failed to fetch library');
        }
      } catch (err) {
        setError('Network error');
      } finally {
        setLoading(false);
      }
    };

    fetchLibrary();
  }, [query]);

  return (
    <main>
      <div className="first-display">
        <span className="intro">Your Library</span>
        <div>
          <img className="library" src={LibraryImg} alt="library" />
        </div>
      </div>

      <div className="second-display">
        {loading && <p>Loading your library…</p>}
        {error && <p>{error}</p>}
        {!loading && !error && books.length === 0 && <p>Your library is empty.</p>}

        {books.map((b) => (
          <div className="book" key={b.id}>
            <img
              src={b.image || LibraryImg} // fallback if no image in DB
              className="library"
              alt={b.title}
            />
            <p>
              {b.title} {b.type === 'borrowed' ? '(Borrowed)' : '(Purchased)'}
            </p>
            {b.type === 'purchased' ? (
              <button onClick={() => window.open(`http://localhost/myapp/download.php?book_id={b.id}`, "_blank")}>
                Download
              </button>
            ) : (
              <button onClick={() => setSelectedBook({ filePath: `http://localhost/myapp/read.php?book_id=${b.id}`, title: b.title })}>
                Read
              </button>
            )}

          </div>
        ))}
      </div>

        {selectedBook && (
        <BookReader
          filePath={selectedBook.filePath}
          title={selectedBook.title}
          onClose={() => setSelectedBook(null)}
        />
      )}

    </main>
  );
};

export default LibraryContent;
