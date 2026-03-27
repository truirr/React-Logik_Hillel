import { useEffect, useState } from 'react'

function UserProfile() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch('https://jsonplaceholder.typicode.com/users/1')

        if (!response.ok) {
          throw new Error('Не вдалося завантажити дані користувача')
        }

        const data = await response.json()
        setUser(data)
      } catch (err) {
        setError('Помилка завантаження даних')
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [])

  if (loading) {
    return <p>Завантаження...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  return (
    <div>
      <h2>Профіль користувача</h2>
      <p>
        <strong>Ім'я:</strong> {user.name}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
    </div>
  )
}

export default UserProfile