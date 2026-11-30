import type { CellValue } from '@/stores/tictactoe'

interface SquareProps {
  /** 该格显示的内容：'X'、'O' 或 null（空） */
  value: CellValue
  /** 点击回调，由父组件 Board 传入 —— 依据: zustand docs - Square 组件 */
  onSquareClick: () => void
}

/**
 * 单个棋格。
 * 依据: zustand docs - "Building the board" 一节，样式与文档保持一致。
 * 组件本身不持有状态：棋盘数据全部来自 store，经 Board 以 props 下传。
 */
export default function Square({ value, onSquareClick }: SquareProps) {
  return (
    <button
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
        backgroundColor: '#fff',
        border: '1px solid #999',
        outline: 0,
        borderRadius: 0,
        fontSize: '1rem',
        fontWeight: 'bold',
      }}
      onClick={onSquareClick}
    >
      {value}
    </button>
  )
}
