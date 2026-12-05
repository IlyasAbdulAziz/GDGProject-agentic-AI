const API_BASE = '/api';

/**
 * Ambil daftar produk (coffee / dessert) dengan filter opsional.
 * @param {{ type?: 'coffee' | 'dessert', category?: string, q?: string, bookmarked?: boolean }} filters
 */
export async function fetchProducts(filters = {}) {
  const params = new URLSearchParams();
  if (filters.type) params.set('type', filters.type);
  if (filters.category) params.set('category', filters.category);
  if (filters.q) params.set('q', filters.q);
  if (filters.bookmarked) params.set('bookmarked', 'true');

  const query = params.toString();
  const response = await fetch(`${API_BASE}/products${query ? `?${query}` : ''}`);
  if (!response.ok) {
    throw new Error(`Gagal memuat katalog produk (${response.status})`);
  }
  const json = await response.json();
  return json.data;
}

/**
 * Toggle status favorit (ikon Heart) pada card produk.
 * @param {string} id
 */
export async function toggleBookmark(id) {
  const response = await fetch(`${API_BASE}/products/${encodeURIComponent(id)}/bookmark`, {
    method: 'PATCH',
  });
  if (!response.ok) {
    throw new Error(`Gagal mengubah status favorit (${response.status})`);
  }
  const json = await response.json();
  return json.data;
}

/**
 * Ambil daftar testimoni pelanggan untuk section "Our Happy Customers".
 */
export async function fetchTestimonials() {
  const response = await fetch(`${API_BASE}/testimonials`);
  if (!response.ok) {
    throw new Error(`Gagal memuat testimoni (${response.status})`);
  }
  const json = await response.json();
  return json.data;
}

/**
 * Kirim email ke endpoint newsletter.
 * @param {string} email
 */
export async function subscribeNewsletter(email) {
  const response = await fetch(`${API_BASE}/newsletter`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  const json = await response.json();
  if (!response.ok) {
    throw new Error(json.error || `Gagal mendaftar newsletter (${response.status})`);
  }
  return json;
}
