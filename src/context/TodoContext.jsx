import { createContext, useContext, useReducer, useEffect } from 'react'

export const initialState = {
  todos: [],
  filters: {
    today: 'all',
    tomorrow: 'all',
    dayAfter: 'all',
  },
}

export function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO': {
      const { text, priority, dueDate } = action.payload
      const maxOrder = state.todos
        .filter(t => t.dueDate === dueDate)
        .reduce((max, t) => Math.max(max, t.order), -1)
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: crypto.randomUUID(),
            text,
            completed: false,
            priority,
            dueDate,
            order: maxOrder + 1,
            createdAt: new Date().toISOString(),
          },
        ],
      }
    }
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.payload ? { ...t, completed: !t.completed } : t
        ),
      }
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(t => t.id !== action.payload),
      }
    case 'SET_PRIORITY':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.payload.id
            ? { ...t, priority: action.payload.priority }
            : t
        ),
      }
    case 'REORDER_TODOS': {
      const { dueDate, orderedIds } = action.payload
      const others = state.todos.filter(t => t.dueDate !== dueDate)
      const reordered = orderedIds.map((id, index) => ({
        ...state.todos.find(t => t.id === id),
        order: index,
      }))
      return { ...state, todos: [...others, ...reordered] }
    }
    case 'SET_FILTER':
      return {
        ...state,
        filters: {
          ...state.filters,
          [action.payload.columnKey]: action.payload.filter,
        },
      }
    default:
      return state
  }
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem('todos')
    if (!raw) return initialState
    return { ...initialState, todos: JSON.parse(raw) }
  } catch {
    return initialState
  }
}

const TodoContext = createContext(null)

export function TodoProvider({ children }) {
  const [state, dispatch] = useReducer(todoReducer, undefined, loadFromStorage)

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(state.todos))
  }, [state.todos])

  return (
    <TodoContext.Provider value={{ state, dispatch }}>
      {children}
    </TodoContext.Provider>
  )
}

export function useTodo() {
  return useContext(TodoContext)
}
