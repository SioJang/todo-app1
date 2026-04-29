import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import { useTodo } from '../../context/TodoContext'
import TodoItem from '../TodoItem/TodoItem'
import styles from './TodoList.module.css'

export default function TodoList({ todos, dueDate }) {
  const { dispatch } = useTodo()
  const sensors = useSensors(useSensor(PointerSensor))

  function handleDragEnd(event) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = todos.findIndex(t => t.id === active.id)
    const newIndex = todos.findIndex(t => t.id === over.id)
    const reordered = arrayMove(todos, oldIndex, newIndex)
    dispatch({
      type: 'REORDER_TODOS',
      payload: { dueDate, orderedIds: reordered.map(t => t.id) },
    })
  }

  if (todos.length === 0) {
    return <p className={styles.empty}>아직 할 일이 없어요 🌱</p>
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={todos.map(t => t.id)} strategy={verticalListSortingStrategy}>
        <div className={styles.list}>
          {todos.map(todo => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}
