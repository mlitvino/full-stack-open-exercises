import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import Todo from './Todo'

describe('<Todo />', () => {
  const undoneTodo = { _id: '1', text: 'Learn about containers', done: false }
  const doneTodo = { _id: '2', text: 'Write code', done: true }

  it('renders the text of an undone todo', () => {
    render(<Todo todo={undoneTodo} deleteTodo={vi.fn()} completeTodo={vi.fn()} />)

    expect(screen.getByText('Learn about containers')).toBeDefined()
    expect(screen.getByText('This todo is not done')).toBeDefined()
  })

  it('renders a done todo without the complete button', () => {
    render(<Todo todo={doneTodo} deleteTodo={vi.fn()} completeTodo={vi.fn()} />)

    expect(screen.getByText('This todo is done')).toBeDefined()
    expect(screen.queryByText('Set as done')).toBeNull()
  })

  it('calls completeTodo with the todo when the button is clicked', async () => {
    const completeTodo = vi.fn()
    const user = userEvent.setup()

    render(<Todo todo={undoneTodo} deleteTodo={vi.fn()} completeTodo={completeTodo} />)
    await user.click(screen.getByText('Set as done'))

    expect(completeTodo).toHaveBeenCalledTimes(1)
    expect(completeTodo).toHaveBeenCalledWith(undoneTodo)
  })

  it('calls deleteTodo with the todo when the button is clicked', async () => {
    const deleteTodo = vi.fn()
    const user = userEvent.setup()

    render(<Todo todo={undoneTodo} deleteTodo={deleteTodo} completeTodo={vi.fn()} />)
    await user.click(screen.getByText('Delete'))

    expect(deleteTodo).toHaveBeenCalledTimes(1)
    expect(deleteTodo).toHaveBeenCalledWith(undoneTodo)
  })
})
