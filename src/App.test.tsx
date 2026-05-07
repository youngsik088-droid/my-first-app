import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('메모장 App', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    localStorage.clear()
  })

  it('초기에 빈 상태 메시지를 보여준다', () => {
    render(<App />)
    expect(screen.getByText('아직 메모가 없습니다.')).toBeInTheDocument()
  })

  it('입력값이 비어있으면 추가 버튼이 비활성화된다', () => {
    render(<App />)
    const button = screen.getByRole('button', { name: '추가' })
    expect(button).toBeDisabled()
  })

  it('메모를 추가하면 목록에 표시되고 입력이 비워진다', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByLabelText('메모 입력') as HTMLInputElement
    await user.type(input, '우유 사기')
    await user.click(screen.getByRole('button', { name: '추가' }))

    expect(screen.getByText('우유 사기')).toBeInTheDocument()
    expect(input.value).toBe('')
    expect(screen.queryByText('아직 메모가 없습니다.')).not.toBeInTheDocument()
  })

  it('여러 메모를 추가하면 최신 메모가 위에 온다', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByLabelText('메모 입력')
    const submit = screen.getByRole('button', { name: '추가' })

    await user.type(input, '첫 번째')
    await user.click(submit)
    await user.type(input, '두 번째')
    await user.click(submit)

    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(2)
    expect(items[0]).toHaveTextContent('두 번째')
    expect(items[1]).toHaveTextContent('첫 번째')
  })

  it('삭제 버튼을 누르면 해당 메모가 제거된다', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByLabelText('메모 입력')
    await user.type(input, '삭제할 메모')
    await user.click(screen.getByRole('button', { name: '추가' }))

    await user.click(
      screen.getByRole('button', { name: '메모 삭제: 삭제할 메모' }),
    )

    expect(screen.queryByText('삭제할 메모')).not.toBeInTheDocument()
    expect(screen.getByText('아직 메모가 없습니다.')).toBeInTheDocument()
  })

  it('공백만 입력하면 메모가 추가되지 않는다', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByLabelText('메모 입력')
    await user.type(input, '   ')

    expect(screen.getByRole('button', { name: '추가' })).toBeDisabled()
  })

  it('localStorage 에 저장되어 새로고침 후에도 유지된다', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<App />)

    await user.type(screen.getByLabelText('메모 입력'), '영속 메모')
    await user.click(screen.getByRole('button', { name: '추가' }))

    unmount()
    render(<App />)

    expect(screen.getByText('영속 메모')).toBeInTheDocument()
  })
})
