import { useEffect, useState } from 'react'
// import { useLikes } from "../context/LikesContext";
import { LibraryManager, BookGenre } from '../logic/LibraryManager'
import Library from '../assets/library.jpg'
import Alchemist from '../assets/alchemist.jpg'
import animal_farm from '../assets/animal_farm.jpg'
import george_1984 from '../assets/george_1984.jpg'
import Sapiens from '../assets/sapiens.jpg'

const library = new LibraryManager();

// Hardcoded fallback books
library.addBook({ id: 2, title: "The Alchemist", author: "Paulo Coelho", publishedYear: 1988, isAvailable: true, genre: BookGenre.Fiction, image: Alchemist });
library.addBook({ id: 3, title: "Sapiens", author: "Yuval Noah Harari", publishedYear: 2011, isAvailable: true, genre: BookGenre.Science, image: Sapiens });
library.addBook({ id: 4, title: "1984", author: "George Orwell", publishedYear: 1949, isAvailable: true, genre: BookGenre.Fiction, image: george_1984 });

interface Book {
  id: number;
  title: string;
  author: string;
  description?: string;
  file_path?: string;
  image?: string;
  publishedYear?: number;
}


const HomeContent = ({ query }: { query: string}) => {
  const [books, setBooks] = useState<Book[]>(library.listBooks());
  const [userLibrary, setUserLibrary] = useState<{[id:number]: 'borrowed'|'purchased'}>({});
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<number | null>(null);

  // Fetch backend books, merge with hardcoded
  const fetchBooks = async (search?: string) => {
    setLoading(true);
    try {
      const url = search ? `http://localhost/myapp/books.php?search=${encodeURIComponent(search)}` : `http://localhost/myapp/books.php`;
      const res = await fetch(url, { credentials: "include" });
      const data: Book[] = await res.json();

      // Merge backend books with hardcoded library
      const merged = [...library.listBooks(), ...data.filter(b => !library.listBooks().some(lb => lb.id === b.id))];
      setBooks(merged);
    } catch (err) {
      console.error(err);
      // fallback to hardcoded only
      setBooks(library.listBooks());
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
  const checkSession = async () => {
    try {
      const res = await fetch("http://localhost/myapp/check_session.php", {
        credentials: "include",
      });
      const data = await res.json();

      if (data.loggedIn && data.user?.id) {
        setUserId(data.user.id);  // ✅ now userId gets set
      } else {
        setUserId(null);
      }
    } catch (err) {
      console.error("Session check failed:", err);
      setUserId(null);
    }
  };

  checkSession();
}, []);
 


  useEffect(() => {
    fetchBooks(query);
  }, [query]);

  const handleBuy = async (bookId: number) => {
    if (!userId) return alert("Please log in to buy this book.");
    try {
      const res = await fetch("http://localhost/myapp/buy.php", {
        method: "POST",
        body: JSON.stringify({ book_id: bookId}),
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) {
        setUserLibrary(prev => ({ ...prev, [bookId]: 'purchased' }));
        // trigger download
        if (data.file_name) window.open(`http://localhost/myapp/downloads/${data.file_name}`, "_blank");
      } else alert(data.error || "Purchase failed");
    } catch (err) { console.error(err); }
    console.log(bookId);
  }

  const handleBorrow = async (bookId: number) => {
    if (!userId) return alert("Please log in to borrow this book.");
    try {
      const res = await fetch("http://localhost/myapp/borrow.php", {
        method: "POST",
        body: JSON.stringify({ book_id: bookId }),
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) setUserLibrary(prev => ({ ...prev, [bookId]: 'borrowed' }));
      else alert(data.error || "Borrow failed");
    } catch (err) { console.error(err); }
  }

  return (
    <main>
      <div className="first-display">
        <span className="intro">The best online store for books</span>
        <div><img className="library" src={Library} alt="library"/></div>
      </div>

      <div className="second-display">
        {loading && <p>Loading books…</p>}
        {books.map(b => (
          <div key={b.id} className="book">
            <img src={b.image || `http://localhost/myapp/${b.file_path?.replace(".pdf", ".jpg")}`} className="library" alt={b.title}/>
            <p>{b.title} by {b.author} {b.publishedYear ? `(${b.publishedYear})` : ""}</p>

            {userLibrary[b.id] === 'purchased' ? (
              <button onClick={() => b.file_path && window.open(`http://localhost/myapp/downloads/${b.file_path}`, "_blank")}>Download</button>
            ) : userLibrary[b.id] === 'borrowed' ? (
              <span>Borrowed</span>
            ) : (
              <>
                <button onClick={() => handleBuy(b.id)}>Buy</button>
                <button onClick={() => handleBorrow(b.id)}>Borrow</button>
              </>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}

export default HomeContent;
