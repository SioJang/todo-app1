import { useTodo } from '../../context/TodoContext'
import { formatColumnTitle, formatDateLabel, getColumnKey } from '../../utils/dateUtils'
import AddTodo from '../AddTodo/AddTodo'
import FilterBar from '../FilterBar/FilterBar'
import TodoList from '../TodoList/TodoList'
import styles from './DayColumn.module.css'

export default function DayColumn({ date }) {
  const { state } = useTodo()
  const columnKey = getColumnKey(date)
  const filter = state.filters[columnKey]

  const columnTodos = state.todos
    .filter(t => t.dueDate === date)
    .sort((a, b) => a.order - b.order)

  const filteredTodos = columnTodos.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  return (
    <div className={styles.column}>
      <div className={styles.head}>
        <h2 className={styles.title}>{formatColumnTitle(date)}</h2>
        <p className={styles.date}>{formatDateLabel(date)}</p>
      </div>
      <AddTodo dueDate={date} />
      <FilterBar columnKey={columnKey} todos={columnTodos} />
      <TodoList todos={filteredTodos} dueDate={date} />
    </div>
  )
}
