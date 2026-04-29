import { useTodo } from '../../context/TodoContext'
import { getToday, isOverdue } from '../../utils/dateUtils'
import styles from './TamagotchiHeader.module.css'

const LEVELS = [
  { min: 0,  max: 4,        emoji: '🥚', label: '알' },
  { min: 5,  max: 14,       emoji: '🐣', label: '부화' },
  { min: 15, max: 29,       emoji: '🐥', label: '병아리' },
  { min: 30, max: Infinity, emoji: '🐦', label: '성체' },
]

function getCharacterInfo(todos) {
  const completedCount = todos.filter(t => t.completed).length
  const levelIndex = LEVELS.findIndex(l => completedCount <= l.max)
  const level = LEVELS[levelIndex]
  const levelNumber = levelIndex + 1

  const xpProgress =
    level.max === Infinity
      ? 100
      : ((completedCount - level.min) / (level.max - level.min + 1)) * 100

  const today = getToday()
  const hour = new Date().getHours()
  const todayTodos = todos.filter(t => t.dueDate === today)
  const hasOverdue = todos.some(t => !t.completed && isOverdue(t.dueDate))
  const allTodayDone = todayTodos.length > 0 && todayTodos.every(t => t.completed)
  const isNight = hour >= 22 || hour < 6

  let moodEmoji
  if (hasOverdue) moodEmoji = '😢'
  else if (allTodayDone) moodEmoji = '😊'
  else if (isNight) moodEmoji = '😴'
  else moodEmoji = '😐'

  return { emoji: level.emoji, label: level.label, levelNumber, xpProgress, moodEmoji, completedCount }
}

export default function TamagotchiHeader() {
  const { state } = useTodo()
  const { emoji, label, levelNumber, xpProgress, moodEmoji, completedCount } =
    getCharacterInfo(state.todos)

  return (
    <header className={styles.header}>
      <div className={styles.character}>{emoji}</div>
      <div className={styles.info}>
        <div className={styles.status}>
          <span className={styles.level}>Lv.{levelNumber} {label}</span>
          <span className={styles.mood}>{moodEmoji}</span>
          <span className={styles.count}>완료 {completedCount}개</span>
        </div>
        <div className={styles.xpBarBg}>
          <div className={styles.xpBarFill} style={{ width: `${xpProgress}%` }} />
        </div>
      </div>
    </header>
  )
}
