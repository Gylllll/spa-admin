import type { Board as BoardState, CellValue } from '@/stores/tictactoe'
import Square from './Square'

interface BoardProps {
  /** 下一步是否轮到 X（由 currentMove 派生，不是 store 里的独立字段） */
  xIsNext: boolean
  /** 当前要渲染的棋盘快照 */
  squares: BoardState
  /** 玩家落子后，把新棋盘交还给父组件（由父组件写入 store） */
  onPlay: (nextSquares: BoardState) => void
}

/** 所有可能连成一线的方式（8 条线） —— 依据: zustand docs - calculateWinner */
const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const

/** 计算赢家：返回 'X'、'O' 或 null（没有赢家） —— 依据: zustand docs - calculateWinner */
function calculateWinner(squares: BoardState): CellValue {
  for (const [a, b, c] of WIN_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]
    }
  }
  return null
}

/**
 * 剩余空格数量。
 * 依据: zustand docs - calculateTurns（文档命名如此，实际统计的是"还没落子的格子数"）。
 */
function calculateTurns(squares: BoardState): number {
  return squares.filter((square) => !square).length
}

/** 根据赢家 / 空格 / 当前玩家生成状态文案 —— 依据: zustand docs - calculateStatus */
function calculateStatus(winner: CellValue, turns: number, player: 'X' | 'O'): string {
  if (!winner && !turns) return '平局'
  if (winner) return `赢家：${winner}`
  return `下一步：${player}`
}

/**
 * 棋盘：完全由 props 驱动（受控组件）。
 * 依据: zustand docs - "Lifting state up, again" 一节，
 * 把状态提升到使用 store 的页面组件，Board 只负责渲染和收集点击。
 */
export default function Board({ xIsNext, squares, onPlay }: BoardProps) {
  const winner = calculateWinner(squares)
  const turns = calculateTurns(squares)
  const player = xIsNext ? 'X' : 'O'
  const status = calculateStatus(winner, turns, player)

  function handleClick(i: number) {
    // 已落子或已分出胜负时忽略点击 —— 依据: 文档 handleClick 的提前返回
    if (squares[i] || winner) return
    // 不可变更新：先 slice 出新数组，不能直接改原数组，否则时间旅行会失效
    const nextSquares = squares.slice()
    nextSquares[i] = player
    onPlay(nextSquares)
  }

  return (
    <>
      <div style={{ marginBottom: '0.5rem' }}>{status}</div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(3, 1fr)',
          width: 'calc(3 * 2.5rem)',
          height: 'calc(3 * 2.5rem)',
          border: '1px solid #999',
        }}
      >
        {squares.map((square, squareIndex) => (
          <Square
            key={`square-${squareIndex}`}
            value={square}
            onSquareClick={() => handleClick(squareIndex)}
          />
        ))}
      </div>
    </>
  )
}
