import { useEffect, useState } from 'react';
import { fetchProducts } from './services/coffeaApi';

/**
 * Starter App — masih polos!
 * Di sesi hands-on, kita akan menerapkan Rules, ADR, Skills, DESIGN_TOKENS.md,
 * dan Figma MCP untuk mengubah halaman ini menjadi 1 page penuh desain Coffea.
 */
export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts()
      .then((data) => {
        setProducts(data);
        setStatus('ready');
      })
      .catch((err) => {
        setError(err.message);
        setStatus('error');
      });
  }, []);

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
          GDGoC STT-NF · Study Jam Agentic Development
        </p>
        <h1 className="mt-2 text-3xl font-bold text-stone-900">
          Coffea — Starter Project
        </h1>
        <p className="mt-2 text-stone-600">
          Halaman ini adalah titik awal sebelum kita memasang Rules, ADR, Skills, mengekstrak{' '}
          <code>docs/DESIGN_TOKENS.md</code>, dan slicing 1 page Figma Coffea via Figma MCP.
        </p>

        <div className="mt-6 rounded-xl bg-stone-100 p-4 text-sm">
          {status === 'loading' && <p>Menghubungkan ke Backend API (http://localhost:3001)...</p>}
          {status === 'error' && (
            <p className="font-medium text-red-600">
              Backend belum menyala: {error}. Jalankan <code>npm run dev</code> di folder <code>backend/</code>.
            </p>
          )}
          {status === 'ready' && (
            <p className="font-medium text-emerald-700">
              Backend terhubung! Tersedia <strong>{products.length}</strong> produk Coffee &amp; Dessert siap diintegrasikan.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
