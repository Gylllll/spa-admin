/**
 * combine 中间件示例 —— 初始 state 与 actions 分开书写，类型自动合并
 *
 * 依据: zustand docs - reference/middlewares/combine
 * 文档要点：combine(initialState, additionalStateCreatorFn)；
 * 它让中间件写法不再需要 create<T>()(...) 的柯里化形式。
 */
import { create } from 'zustand'
import { combine } from 'zustand/middleware'

export interface Position {
  x: number
  y: number
}

export interface CombineDemoState {
  position: Position
  /** 鼠标在演示区域内的移动次数，用来直观看到 state 更新 */
  moves: number
}

export interface CombineDemoActions {
  setPosition: (nextPosition: Position) => void
  resetPosition: () => void
}

export type CombineDemoStore = CombineDemoState & CombineDemoActions

const initialState: CombineDemoState = {
  position: { x: 0, y: 0 },
  moves: 0,
}

export const useCombineDemoStore = create<CombineDemoStore>()(
  combine(initialState, (set): CombineDemoActions => ({
    setPosition: (nextPosition) =>
      set((state) => ({ position: nextPosition, moves: state.moves + 1 })),
    resetPosition: () => set(initialState),
  })),
)
