function toDateString(date) {
  return date.toISOString().slice(0, 10)
}

export function getToday() {
  return toDateString(new Date())
}

export function getTomorrow() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return toDateString(d)
}

export function getDayAfter() {
  const d = new Date()
  d.setDate(d.getDate() + 2)
  return toDateString(d)
}

export function isOverdue(dueDate) {
  return dueDate < getToday()
}

export function formatColumnTitle(dueDate) {
  if (dueDate === getToday()) return '오늘'
  if (dueDate === getTomorrow()) return '내일'
  if (dueDate === getDayAfter()) return '내일모레'
  return dueDate
}

export function formatDateLabel(dueDate) {
  const d = new Date(dueDate + 'T00:00:00')
  return `${d.getMonth() + 1}월 ${d.getDate()}일`
}

export function getColumnKey(dueDate) {
  if (dueDate === getToday()) return 'today'
  if (dueDate === getTomorrow()) return 'tomorrow'
  if (dueDate === getDayAfter()) return 'dayAfter'
  return 'today'
}
