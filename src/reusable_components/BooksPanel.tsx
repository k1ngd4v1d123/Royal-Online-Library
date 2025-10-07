import React, { useEffect, useState, useRef } from "react";

type Book = {
  id: number | string;
  title: string;
  description?: string;
  price?: number | string;
  file_path?: string;
  created_at?: string;
};

export default function BooksPanel({
  open,
  onClose,
  onDeleted,
}: {
  open: boolean;
  onClose: () => void;
  onDeleted?: (id: number | string) => void; // callback after delete to refresh parent list
}) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  // fetch books when panel opens
  useEffect(() => {
    if (!open) return;
    setLoading(true);
    setError(null);

    fetch("http://localhost/myapp/get_books.php", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.books)) {
          setBooks(data.books);
        } else {
          setError(data.error || "Could not load books");
        }
      })
      .catch((err) => {
        console.error(err);
        setError("Network error while loading books");
      })
      .finally(() => setLoading(false));
  }, [open]);

  // close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleDelete = async (bookId: number | string) => {
    if (!confirm("Are you sure you want to delete this book? This cannot be undone.")) return;

    try {
      const form = new FormData();
      form.append("book_id", String(bookId));

      const res = await fetch("http://localhost/myapp/delete_book.php", {
        method: "POST",
        credentials: "include",
        body: form,
      });
      const data = await res.json();
      if (data.success) {
        // optimistic UI: remove locally
        setBooks((prev) => prev.filter((b) => String(b.id) !== String(bookId)));
        if (onDeleted) onDeleted(bookId);
      } else {
        alert("Delete failed: " + (data.error || "unknown error"));
      }
    } catch (err) {
      console.error(err);
      alert("Network error when deleting book");
    }
  };

  if (!open) return null;

  return (
    <div
      className="books-panel-overlay"
      onClick={onClose}
      aria-hidden={!open}
    >
      <aside
        className="books-panel"
        onClick={(e) => e.stopPropagation()}
        ref={panelRef}
        role="dialog"
        aria-label="My Books"
      >
        <div className="books-panel-top">
          <h3>My Books</h3>
          <button className="close-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        {loading ? (
          <div className="books-panel-loading">Loading books…</div>
        ) : error ? (
          <div className="books-panel-error">{error}</div>
        ) : books.length === 0 ? (
          <div className="books-panel-empty">You haven't uploaded any books yet.</div>
        ) : (
          <ul className="books-list">
            {books.map((book) => (
              <li key={String(book.id)} className="book-item">
                <div className="book-meta">
                  <div className="book-title">{book.title}</div>
                  <div className="book-date">{book.created_at ? new Date(book.created_at).toLocaleDateString() : ""}</div>
                </div>

                <div className="book-sub">
                  <div className="book-desc">{book.description || ""}</div>
                  <div className="book-actions">
                    {book.file_path ? (
                      <a
                        className="book-action view"
                        href={`http://localhost/myapp/${book.file_path}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View
                      </a>
                    ) : null}

                    <button className="book-action delete" onClick={() => handleDelete(book.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

      </aside>
    </div>
  );
}
