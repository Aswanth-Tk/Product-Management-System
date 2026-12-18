
import { API_URL } from '../../utils/api';

export async function createProduct(product) {
  try {
    const res = await fetch(`${API_URL}/api/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(product),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || 'Failed to create product');
    }

    return {
      statusCode: res.status,
      ok: res.ok,
      data,
    };

  } catch (err) {
    console.error('createProduct error:', err);
    throw err;
  }
}
