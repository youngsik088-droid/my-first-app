import { useState, type FormEvent } from 'react'
import { useMemos } from './hooks/useMemos'
import './App.css'

function App() {
  const { memos, addMemo, removeMemo } = useMemos()
  const [input, setInput] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    addMemo(input)
    setInput('')
  }

  return (
    <main className="memo-app">
      <h1>메모장</h1>

      <form className="memo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="메모를 입력하세요"
          aria-label="메모 입력"
        />
        <button type="submit" disabled={!input.trim()}>
          추가
        </button>
      </form>

      {memos.length === 0 ? (
        <p className="memo-empty">아직 메모가 없습니다.</p>
      ) : (
        <ul className="memo-list">
          {memos.map((memo) => (
            <li key={memo.id} className="memo-item">
              <span className="memo-text">{memo.text}</span>
              <button
                type="button"
                onClick={() => removeMemo(memo.id)}
                aria-label={`메모 삭제: ${memo.text}`}
              >
                삭제
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
