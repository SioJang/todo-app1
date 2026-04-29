import { useTodo } from '../../context/TodoContext'
import styles from './FilterBar.module.css'

const FILTERS = [
  { value: 'all',       label: '전체' },
  { value: 'active',    label: '진행중' },
  { value: 'completed', label: '완료' },
]

export default function FilterBar({ columnKey, todos }) {
  const { state, dispatch } = useTodo()
  const current = state.filters[columnKey]
  const completed = todos.filter(t => t.completed).length

  function setFilter(filter) {
    dispatch({ type: 'SET_FILTER', payload: { columnKey, filter } })
  }

  return (
    <div className={styles.bar}>
      {FILTERS.map(f => (
        <button
          key={f.value}
          className={`${styles.btn} ${current === f.value ? styles.active : ''}`}
          onClick={() => setFilter(f.value)}
        >
          {f.label}
        </button>
      ))}
      {todos.length > 0 && (
        <span className={styles.count}>{todos.length}개 중 {completed}개 완료</span>
      )}
    </div>
  )
}
