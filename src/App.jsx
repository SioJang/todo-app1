import { TodoProvider } from './context/TodoContext'
import { getToday, getTomorrow, getDayAfter } from './utils/dateUtils'
import TamagotchiHeader from './components/TamagotchiHeader/TamagotchiHeader'
import DayColumn from './components/DayColumn/DayColumn'
import styles from './App.module.css'

export default function App() {
  const today    = getToday()
  const tomorrow = getTomorrow()
  const dayAfter = getDayAfter()

  return (
    <TodoProvider>
      <div className={styles.app}>
        <TamagotchiHeader />
        <main className={styles.columns}>
          <DayColumn date={today} />
          <DayColumn date={tomorrow} />
          <DayColumn date={dayAfter} />
        </main>
      </div>
    </TodoProvider>
  )
}
