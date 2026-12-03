/**
 * persist 中间件示例 —— 把计数持久化到 localStorage
 *
 * 依据: zustand docs - reference/middlewares/persist
 * 文档要点：persist(stateCreatorFn, persistOptions)；name 是 storage 里的 key，
 * partialize 决定哪些字段落盘，version + migrate 用于数据结构升级。
 */
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface PersistDemoState {
  count: number
  /** 只用于演示 partialize：这个字段不会被写入 localStorage */
  lastUpdatedAt: string | null
}

export interface PersistDemoActions {
  increment: () => void
  decrement: () => void
  reset: () => void
}

export type PersistDemoStore = PersistDemoState & PersistDemoActions

const initialState: PersistDemoState = {
  count: 0,
  lastUpdatedAt: null,
}

function now(): string {
  return new Date().toLocaleTimeString()
}

export const usePersistDemoStore = create<PersistDemoStore>()(
  persist(
    (set) => ({
      ...initialState,
      increment: () => set((state) => ({ count: state.count + 1, lastUpdatedAt: now() })),
      decrement: () => set((state) => ({ count: state.count - 1, lastUpdatedAt: now() })),
      reset: () => set(initialState),
    }),
    {
      name: 'zustand-demo-persist',
      // 依据: 文档 "Persisting a state partially" —— 只持久化 count
      partialize: (state): Pick<PersistDemoState, 'count'> => ({ count: state.count }),
    },
  ),
)
