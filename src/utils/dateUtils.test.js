import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  getToday,
  getTomorrow,
  getDayAfter,
  isOverdue,
  formatColumnTitle,
  formatDateLabel,
  getColumnKey,
} from './dateUtils'

describe('dateUtils', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-04-29T10:00:00'))
  })
  afterEach(() => vi.useRealTimers())

  it('getToday returns YYYY-MM-DD for today', () => {
    expect(getToday()).toBe('2026-04-29')
  })

  it('getTomorrow returns YYYY-MM-DD for tomorrow', () => {
    expect(getTomorrow()).toBe('2026-04-30')
  })

  it('getDayAfter returns YYYY-MM-DD for day after tomorrow', () => {
    expect(getDayAfter()).toBe('2026-05-01')
  })

  it('isOverdue returns true for past date', () => {
    expect(isOverdue('2026-04-28')).toBe(true)
  })

  it('isOverdue returns false for today', () => {
    expect(isOverdue('2026-04-29')).toBe(false)
  })

  it('isOverdue returns false for future date', () => {
    expect(isOverdue('2026-04-30')).toBe(false)
  })

  it('formatColumnTitle returns 오늘 for today', () => {
    expect(formatColumnTitle('2026-04-29')).toBe('오늘')
  })

  it('formatColumnTitle returns 내일 for tomorrow', () => {
    expect(formatColumnTitle('2026-04-30')).toBe('내일')
  })

  it('formatColumnTitle returns 내일모레 for day after', () => {
    expect(formatColumnTitle('2026-05-01')).toBe('내일모레')
  })

  it('formatDateLabel returns Korean date string', () => {
    expect(formatDateLabel('2026-04-29')).toBe('4월 29일')
  })

  it('getColumnKey returns today for today date', () => {
    expect(getColumnKey('2026-04-29')).toBe('today')
  })

  it('getColumnKey returns tomorrow for tomorrow date', () => {
    expect(getColumnKey('2026-04-30')).toBe('tomorrow')
  })

  it('getColumnKey returns dayAfter for day after date', () => {
    expect(getColumnKey('2026-05-01')).toBe('dayAfter')
  })
})
