import { useState, useRef } from 'react'
import { useTodo } from '../../context/TodoContext'
import styles from './AddTodo.module.css'

export default function AddTodo({ dueDate }) {
  const { dispatch } = useTodo()
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')
  const [shake, setShake] = useState(false)
  const inputRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) {
      setShake(true)
      setTimeout(() => setShake(false), 400)
      inputRef.current?.focus()
      return
    }
    dispatch({ type: 'ADD_TODO', payload: { text: text.trim(), priority, dueDate } })
    setText('')
    setPriority('medium')
    inputRef.current?.focus()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        className={`${styles.input} ${shake ? styles.shake : ''}`}
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="할 일 추가..."
      />
      <select
        className={styles.select}
        value={priority}
        onChange={e => setPriority(e.target.value)}
      >
        <option value="high">🔴</option>
        <option value="medium">🟡</option>
        <option value="low">🟢</option>
      </select>
      <button className={styles.btn} type="submit">+</button>
    </form>
  )
}
