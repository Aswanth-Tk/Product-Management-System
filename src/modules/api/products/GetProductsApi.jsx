
import { API_URL } from '../../utils/api';

export async function getProducts() {
  try {
    const res = await fetch(`${API_URL}/api/products`, {
      method: 'GET',
      credentials: 'include',
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || 'Failed to fetch products');
    }

    return data;

  } catch (err) {
    console.error('getProducts error:', err);
    throw err;
  }
}
