import { useCallback, useEffect, useState } from 'react'

export type Memo = {
  id: string
  text: string
  createdAt: number
}

const STORAGE_KEY = 'memos'

function loadFromStorage(): Memo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (m): m is Memo =>
        typeof m === 'object' &&
        m !== null &&
        typeof (m as Memo).id === 'string' &&
        typeof (m as Memo).text === 'string' &&
        typeof (m as Memo).createdAt === 'number',
    )
  } catch {
    return []
  }
}

export function useMemos() {
  const [memos, setMemos] = useState<Memo[]>(() => loadFromStorage())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memos))
  }, [memos])

  const addMemo = useCallback((text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setMemos((prev) => [
      {
        id:
          typeof crypto !== 'undefined' && 'randomUUID' in crypto
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random()}`,
        text: trimmed,
        createdAt: Date.now(),
      },
      ...prev,
    ])
  }, [])

  const removeMemo = useCallback((id: string) => {
    setMemos((prev) => prev.filter((m) => m.id !== id))
  }, [])

  return { memos, addMemo, removeMemo }
}
