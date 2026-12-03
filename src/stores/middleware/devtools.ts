/**
 * devtools 中间件示例 —— 不装 Redux 也能用 Redux DevTools 调试
 *
 * 依据: zustand docs - reference/middlewares/devtools
 * 文档要点：set(partial, replace, action) 的第三个参数是 action 名称；
 * devtoolsOptions.name 是 Redux DevTools 里的连接名。
 */
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

export interface DevtoolsDemoState {
  count: number
}

export interface DevtoolsDemoActions {
  increment: () => void
  decrement: () => void
  reset: () => void
}

export type DevtoolsDemoStore = DevtoolsDemoState & DevtoolsDemoActions

export const useDevtoolsDemoStore = create<DevtoolsDemoStore>()(
  devtools(
    (set) => ({
      count: 0,
      // 依据: 文档 "Debugging a store" —— 第三个参数给 action 命名
      increment: () =>
        set((state) => ({ count: state.count + 1 }), undefined, 'demo/devtools/increment'),
      decrement: () =>
        set((state) => ({ count: state.count - 1 }), undefined, 'demo/devtools/decrement'),
      reset: () => set({ count: 0 }, undefined, 'demo/devtools/reset'),
    }),
    { name: 'ZustandMiddlewareDemo' },
  ),
)
