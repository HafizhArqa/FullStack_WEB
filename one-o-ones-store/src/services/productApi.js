const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:3000'
).replace(/\/$/, '');

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new Error(
      `Tidak dapat terhubung ke REST API (${API_BASE_URL}). Pastikan server NestJS sudah berjalan.`,
    );
  }

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message = Array.isArray(data?.message)
      ? data.message.join(', ')
      : data?.message || `Permintaan gagal (HTTP ${response.status})`;
    throw new Error(message);
  }

  return data;
}

export async function fetchProducts({
  category = 'Semua',
  search = '',
  lowStock = false,
} = {}) {
  const params = new URLSearchParams();

  if (category && category !== 'Semua') {
    params.set('category', category);
  }
  if (search && search.trim()) {
    params.set('search', search.trim());
  }
  if (lowStock) {
    params.set('lowStock', 'true');
  }

  const queryString = params.toString();
  const path = queryString ? `/products?${queryString}` : '/products';
  return request(path);
}

export async function fetchProductStats() {
  return request('/products/stats');
}

export async function createProduct(payload) {
  return request('/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateProduct(id, payload) {
  return request(`/products/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function deleteProduct(id) {
  return request(`/products/${id}`, {
    method: 'DELETE',
  });
}

export { API_BASE_URL };

