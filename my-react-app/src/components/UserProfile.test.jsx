import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import UserProfile from './UserProfile'

describe('UserProfile', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('показує індикатор завантаження під час запиту', () => {
    vi.spyOn(global, 'fetch').mockImplementation(
      () =>
        new Promise(() => {})
    )

    render(<UserProfile />)

    expect(screen.getByText('Завантаження...')).toBeInTheDocument()
  })

it('коректно відображає дані користувача після успішного запиту', async () => {
  vi.spyOn(global, 'fetch').mockResolvedValue({
    ok: true,
    json: async () => ({
      id: 1,
      name: 'Leanne Graham',
      email: 'leanne@example.com',
    }),
  })

  render(<UserProfile />)

  expect(await screen.findByText('Профіль користувача')).toBeInTheDocument()
  expect(await screen.findByText(/Leanne Graham/)).toBeInTheDocument()
  expect(await screen.findByText(/leanne@example.com/)).toBeInTheDocument()
})

  it('відображає повідомлення про помилку у разі невдалого запиту', async () => {
    vi.spyOn(global, 'fetch').mockRejectedValue(new Error('API Error'))

    render(<UserProfile />)

    expect(await screen.findByText('Помилка завантаження даних')).toBeInTheDocument()
  })
})