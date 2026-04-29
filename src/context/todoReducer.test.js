import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { todoReducer, initialState } from './TodoContext'

describe('todoReducer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-04-29T10:00:00'))
    vi.stubGlobal('crypto', { randomUUID: () => 'test-uuid' })
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('ADD_TODO adds a new todo with correct fields', () => {
    const state = todoReducer(initialState, {
      type: 'ADD_TODO',
      payload: { text: '테스트', priority: 'high', dueDate: '2026-04-29' },
    })
    expect(state.todos).toHaveLength(1)
    expect(state.todos[0]).toMatchObject({
      id: 'test-uuid',
      text: '테스트',
      completed: false,
      priority: 'high',
      dueDate: '2026-04-29',
      order: 0,
    })
  })

  it('ADD_TODO assigns order based on existing todos in same column', () => {
    const s1 = todoReducer(initialState, {
      type: 'ADD_TODO',
      payload: { text: '첫 번째', priority: 'low', dueDate: '2026-04-29' },
    })
    const s2 = todoReducer(s1, {
      type: 'ADD_TODO',
      payload: { text: '두 번째', priority: 'low', dueDate: '2026-04-29' },
    })
    expect(s2.todos[1].order).toBe(1)
  })

  it('TOGGLE_TODO flips completed status', () => {
    const withTodo = todoReducer(initialState, {
      type: 'ADD_TODO',
      payload: { text: '할 일', priority: 'medium', dueDate: '2026-04-29' },
    })
    const toggled = todoReducer(withTodo, {
      type: 'TOGGLE_TODO',
      payload: 'test-uuid',
    })
    expect(toggled.todos[0].completed).toBe(true)
  })

  it('DELETE_TODO removes the todo', () => {
    const withTodo = todoReducer(initialState, {
      type: 'ADD_TODO',
      payload: { text: '할 일', priority: 'medium', dueDate: '2026-04-29' },
    })
    const deleted = todoReducer(withTodo, {
      type: 'DELETE_TODO',
      payload: 'test-uuid',
    })
    expect(deleted.todos).toHaveLength(0)
  })

  it('SET_PRIORITY updates priority of matching todo', () => {
    const withTodo = todoReducer(initialState, {
      type: 'ADD_TODO',
      payload: { text: '할 일', priority: 'low', dueDate: '2026-04-29' },
    })
    const updated = todoReducer(withTodo, {
      type: 'SET_PRIORITY',
      payload: { id: 'test-uuid', priority: 'high' },
    })
    expect(updated.todos[0].priority).toBe('high')
  })

  it('REORDER_TODOS reassigns order by orderedIds', () => {
    const uuidMock = vi.fn()
      .mockReturnValueOnce('id-a')
      .mockReturnValueOnce('id-b')
    vi.stubGlobal('crypto', { randomUUID: uuidMock })

    const s1 = todoReducer(initialState, {
      type: 'ADD_TODO',
      payload: { text: 'A', priority: 'low', dueDate: '2026-04-29' },
    })
    const s2 = todoReducer(s1, {
      type: 'ADD_TODO',
      payload: { text: 'B', priority: 'low', dueDate: '2026-04-29' },
    })
    const reordered = todoReducer(s2, {
      type: 'REORDER_TODOS',
      payload: { dueDate: '2026-04-29', orderedIds: ['id-b', 'id-a'] },
    })
    const sorted = [...reordered.todos].sort((a, b) => a.order - b.order)
    expect(sorted[0].id).toBe('id-b')
    expect(sorted[1].id).toBe('id-a')
  })

  it('SET_FILTER updates filter for given columnKey', () => {
    const updated = todoReducer(initialState, {
      type: 'SET_FILTER',
      payload: { columnKey: 'today', filter: 'active' },
    })
    expect(updated.filters.today).toBe('active')
    expect(updated.filters.tomorrow).toBe('all')
  })
})
