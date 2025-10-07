import React, { useEffect, useState } from "react";

interface Sale {
  id: number | string;
  book_title: string;
  quantity: number;
  total_price: number;
  created_at: string;
}

interface SalesPanelProps {
  open: boolean;
  onClose: () => void;
}

const SalesPanel = ({ open, onClose }: SalesPanelProps) => {
  const [sales, setSales] = useState<Sale[]>([]);
  const [earnings, setEarnings] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;

    setLoading(true);
    setError(null);

    fetch("http://localhost/myapp/get_sales.php", { credentials: "include" })
      .then((res) => res.json())
      .then((data: { sales ?: Sale[] }) => setSales(data.sales || []))
      .catch(() => setError("Error fetching sales"))
      .finally(() => setLoading(false));

    fetch("http://localhost/myapp/get_earnings.php", { credentials: "include" })
      .then((res) => res.json())
      .then((data: { earnings?: number }) => setEarnings(data.earnings ?? 0))
      .catch((err) => console.error(err));
  }, [open]);

  if (!open) return null;

  return (
    <div className="books-panel-overlay" onClick={onClose}>
      <aside
        className="books-panel"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="My Sales"
      >
        <div className="books-panel-top">
          <h3>My Sales</h3>
          <button className="close-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="books-panel-body">
          <h4>Total Earnings: ₦{earnings.toLocaleString()}</h4>

          {loading ? (
            <p>Loading sales…</p>
          ) : error ? (
            <p>{error}</p>
          ) : sales.length === 0 ? (
            <p>No sales yet.</p>
          ) : (
            <div className="sales-list">
              {sales.map((sale) => (
                <div key={sale.id} className="sale-card">
                  <div className="sale-title">{sale.book_title}</div>
                  <div className="sale-info">
                    <span>Qty: {sale.quantity}</span>
                    <span>Total: ₦{sale.total_price.toLocaleString()}</span>
                    <span>{new Date(sale.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default SalesPanel;
