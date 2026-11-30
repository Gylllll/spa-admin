/**
 * 井字棋（Tic-Tac-Toe）示例 store —— 基于 Zustand
 *
 * 选型理由：项目此前没有状态管理库。Zustand 的 create/combine 写法在官方井字棋教程中
 * 有完整示范，API 面小、无需 Provider、按字段订阅即可避免无关重渲染，适合作为本项目
 * 状态层的起点（.claude/rules/frontend-store.md 要求新状态库在此说明选型理由）。
 *
 * 文档来源：https://zustand.docs.pmnd.rs/learn/guides/tutorial-tic-tac-toe
 */
import { create } from 'zustand'
import { combine } from 'zustand/middleware'

/** 单个棋格：'X'、'O' 或空位 null —— 依据: zustand docs - tutorial-tic-tac-toe */
export type CellValue = 'X' | 'O' | null

/** 一步棋盘快照，长度恒为 9，下标 0-8 对应 3×3 棋盘 */
export type Board = CellValue[]

/** store 中可被组件订阅的 state */
export interface TicTacToeState {
  /**
   * 每一步的棋盘快照。
   * 依据: 文档 `history: [Array(9).fill(null)]` —— 外层数组是"时间线"，
   * 内层数组是某一时刻的棋盘；每步都保存新数组（不可变更新）才能实现时间旅行。
   */
  history: Board[]
  /**
   * 当前正在查看第几步（history 的下标）。
   * 依据: 文档 "Showing the past moves" 一节新增的 currentMove。
   */
  currentMove: number
}

/** store 暴露的 action：组件只能通过它们改状态，不能自己持有副本 */
export interface TicTacToeActions {
  /**
   * 更新 history。
   * 依据: 文档 setHistory —— 同时支持直接传值与函数式更新，
   * 与 React setState 语义一致（`typeof next === 'function' ? next(prev) : next`）。
   */
  setHistory: (next: Board[] | ((prev: Board[]) => Board[])) => void
  /** 更新 currentMove，依据: 文档 setCurrentMove */
  setCurrentMove: (next: number | ((prev: number) => number)) => void
  /**
   * 落子一步：把新棋盘追加到"当前时间点"之后。
   * 依据: 文档 handlePlay —— 如果用 slice(0, currentMove + 1) 截断，
   * 从历史中间重新落子会丢弃之后的步骤，这样时间线不会分叉。
   */
  play: (nextSquares: Board) => void
  /** 时间旅行：跳到历史中的某一步，依据: 文档 jumpTo */
  jumpTo: (move: number) => void
  /** 重新开始：回到只有空棋盘的开局状态 */
  reset: () => void
}

/** 完整的 store 类型 = state + actions */
export type TicTacToeStore = TicTacToeState & TicTacToeActions

/** 初始状态：history 只有一张空棋盘，currentMove 指向第 0 步 */
const initialState: TicTacToeState = {
  history: [Array<CellValue>(9).fill(null)],
  currentMove: 0,
}

/**
 * 依据: zustand docs - `create` + `combine` middleware
 * combine(初始 state, (set, get) => actions) 让我们把"数据"和"操作方法"分开书写，
 * 返回的 useTicTacToeStore 是一个具名 hook（规范要求，禁止匿名导出）。
 */
export const useTicTacToeStore = create(
  combine(initialState, (set, get): TicTacToeActions => ({
    setHistory: (next) => {
      set((state) => ({
        history: typeof next === 'function' ? next(state.history) : next,
      }))
    },

    setCurrentMove: (next) => {
      set((state) => ({
        currentMove: typeof next === 'number' ? next : next(state.currentMove),
      }))
    },

    play: (nextSquares) => {
      // 从 get() 读取最新状态，避免闭包拿到过期值
      const { history, currentMove } = get()
      const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]
      // 一次 set 同时更新两个字段，只触发一次订阅通知（比分别调用两个 setter 少渲染一次）
      set({ history: nextHistory, currentMove: nextHistory.length - 1 })
    },

    jumpTo: (move) => {
      if (move < 0 || move >= get().history.length) return
      set({ currentMove: move })
      // 注意：文档里跳转时还会 setXIsNext，但最终版已删除冗余的 xIsNext，
      // 它由 currentMove % 2 === 0 派生，见文档 "Final cleanup" 一节。
    },

    reset: () => {
      set({ history: [Array<CellValue>(9).fill(null)], currentMove: 0 })
    },
  })),
)
