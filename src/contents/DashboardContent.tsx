import { useState, useEffect } from "react";
import BooksPanel from "../reusable_components/BooksPanel.tsx"
import SalesPanel from "../reusable_components/SalesPanel.tsx"
import SettingsPanel from "../reusable_components/SettingsPanel.tsx"
import "../dashboard.css";

interface Book {
  id: number;
  title: string;
  description: string;
  file_path: string;
} 
interface Sale {
  id: number;
  book_id: number;
  amount: number;
  date: string;
}

const DashboardContent = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");

  const [showBooks, setShowBooks] = useState(false);
  const [showSales, setShowSales] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const [totalbooks, setTotalBooks] = useState<number>(0);
  const [totalsales, setTotalSales] = useState<number>(0);
  const [earnings, setEarnings] = useState<number>(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setStatus("❌ Please select a file first");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost/myapp/upload_book.php", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      const data = await res.json();

      if (data.success) {
        setStatus("✅ Book uploaded successfully!");
        setTitle("");
        setDescription("");
        setFile(null);
      } else {
        setStatus("❌ " + data.error);
      }
    } catch (err) {
      console.error(err);
      setStatus("❌ Upload failed");
    }
  };

  useEffect(() => {
    // Fetch total books
    fetch("http://localhost/myapp/get_books.php", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        setTotalBooks(data.total_books);
      })
      .catch((err) => console.error("Books fetch error:", err));

    // Fetch total sales
    fetch("http://localhost/myapp/get_sales.php", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        setTotalSales(data.total_sales);
      })
      .catch((err) => console.error("Sales fetch error:", err));

    // Fetch earnings
    fetch("http://localhost/myapp/get_earnings.php", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        setEarnings(data.earnings);
      })
      .catch((err) => console.error("Earnings fetch error:", err));
  }, []);

  return (
    <div className="main">
      <nav className="sidebar">
        <div onClick={() => setShowBooks(true)}>My Books</div>
        <div onClick={() => setShowSales(true)}>My Sales</div>
        <div onClick={() => setShowSettings(true)}>Settings</div>
      </nav>

      <div className="dashboard-main">
        <section className="stats">
          <div className="stat-card">Total Books: {totalbooks}</div>
          <div className="stat-card">Total Sales: {totalsales}</div>
          <div className="stat-card">Earnings: ₦{earnings}</div>
        </section>

        <section className="books">
          <h2>My Books</h2>
          {/* Upload Form */}
          <form onSubmit={handleUpload} className="upload-form">
            <input
              type="text"
              placeholder="Book Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <input type="file" accept="application/pdf" onChange={handleFileChange} />
            <button type="submit">Add New Book</button>
          </form>
          {status && <p>{status}</p>}

          {/* Later: table or grid of uploaded books */}
        </section>

      </div>

      <BooksPanel open={showBooks} onClose={() => setShowBooks(false)}/>
      <SalesPanel open={showSales} onClose={() => setShowSales(false)}/>
      <SettingsPanel open={showSettings} onClose={() => setShowSettings(false)}/>
    </div>
  );
};

export default DashboardContent;
