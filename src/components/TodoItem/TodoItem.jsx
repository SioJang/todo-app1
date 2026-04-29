import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useTodo } from '../../context/TodoContext'
import { isOverdue } from '../../utils/dateUtils'
import styles from './TodoItem.module.css'

const PRIORITY_CONFIG = {
  high:   { label: '높음', emoji: '🔴', cls: 'high' },
  medium: { label: '중간', emoji: '🟡', cls: 'medium' },
  low:    { label: '낮음', emoji: '🟢', cls: 'low' },
}

export default function TodoItem({ todo }) {
  const { dispatch } = useTodo()
  const overdue = !todo.completed && isOverdue(todo.dueDate)
  const pc = PRIORITY_CONFIG[todo.priority]

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: todo.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={[
        styles.item,
        todo.completed ? styles.done : '',
        overdue ? styles.overdue : '',
      ].join(' ')}
    >
      <span className={styles.handle} {...attributes} {...listeners}>⠿</span>
      <input
        type="checkbox"
        className={styles.check}
        checked={todo.completed}
        onChange={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
      />
      <div className={styles.body}>
        <span className={styles.text}>{todo.text}</span>
        <div className={styles.meta}>
          <span className={`${styles.badge} ${styles[pc.cls]}`}>
            {pc.emoji} {pc.label}
          </span>
          {overdue && <span className={styles.overdueBadge}>📅 기한 초과</span>}
        </div>
      </div>
      <button
        className={styles.del}
        onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}
      >
        ✕
      </button>
    </div>
  )
}
