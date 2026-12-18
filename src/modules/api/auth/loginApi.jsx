
import { API_URL } from '../../utils/api'

export async function loginUser(input) {
  try {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(input),
    })

    const data = await res.json()

    if (!res.ok) {
      throw new Error(data.message || 'Login failed')
    }

    return data

  } catch (err) {
    console.error('loginUser error:', err)
    throw err
  }
}
