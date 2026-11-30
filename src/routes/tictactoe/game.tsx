import { useTicTacToeStore } from '@/stores/tictactoe'
import Board from './components/Board'

/**
 * 井字棋页面：store 的消费方。
 * 依据: zustand docs - tutorial-tic-tac-toe 的 Game 组件，
 * 组件只做"读 state + 调 action"，不持有任何游戏状态的副本。
 */
export default function TicTacToePage() {
  // 依据: 文档写法 —— 每个字段单独订阅。
  // Zustand 用 Object.is 比较选择结果，只订阅需要的字段，
  // 其它字段变化不会引起该组件重渲染。
  const history = useTicTacToeStore((state) => state.history)
  const currentMove = useTicTacToeStore((state) => state.currentMove)
  const play = useTicTacToeStore((state) => state.play)
  const jumpTo = useTicTacToeStore((state) => state.jumpTo)
  const reset = useTicTacToeStore((state) => state.reset)

  // 依据: 文档 "Final cleanup" —— xIsNext 由 currentMove 派生，不再单独存储，
  // 避免两个字段不同步。currentSquares 同理直接算出来。
  const xIsNext = currentMove % 2 === 0
  const currentSquares = history[currentMove]

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: 24 }}>
      <h1>井字棋（Zustand 示例）</h1>
      <div style={{ display: 'flex', flexDirection: 'row' }}>
        <div>
          {/* play 由 store 提供，签名与文档 onPlay 一致 */}
          <Board xIsNext={xIsNext} squares={currentSquares} onPlay={play} />
        </div>
        <div style={{ marginLeft: '1rem' }}>
          {/* 依据: 文档 "Showing the past moves" —— 把 history 映射成跳转按钮 */}
          <ol>
            {history.map((_, historyIndex) => {
              const description = historyIndex > 0 ? `回到第 ${historyIndex} 步` : '回到开局'

              return (
                <li key={`move-${historyIndex}`}>
                  <button
                    onClick={() => jumpTo(historyIndex)}
                    disabled={historyIndex === currentMove}
                  >
                    {description}
                  </button>
                </li>
              )
            })}
          </ol>
          <button onClick={reset} style={{ marginTop: '0.5rem' }}>
            重新开始
          </button>
        </div>
      </div>
    </div>
  )
}
