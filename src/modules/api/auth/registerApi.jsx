
import { API_URL } from '../../../utils/api'

export async function registerUser(input) {
  try {
    const res = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(input),
    })

    const data = await res.json()

    if (!res.ok) {
      throw new Error(data.message || 'Registration failed')
    }

    return data

  } catch (err) {
    console.error('registerUser error:', err)
    throw err
  }
}
