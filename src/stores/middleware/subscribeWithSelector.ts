/**
 * subscribeWithSelector 中间件示例 —— 按选择器订阅局部状态
 *
 * 依据: zustand docs - reference/middlewares/subscribe-with-selector
 * 文档要点：store.subscribe(selector, listener, options?)；
 * 只有 selector 的返回值变化（默认 Object.is 比较）时才触发 listener。
 */
import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'

export interface SubscribeDemoState {
  count: number
  /** 每次加减的步长：修改它不应触发 count 的订阅回调 */
  step: number
  /** 与 count/step 无关的字段：专门用来演示 equalityFn 的作用 */
  unrelated: number
}

export interface SubscribeDemoActions {
  increase: () => void
  decrease: () => void
  setStep: (step: number) => void
  /** 只改 unrelated，不碰 count/step */
  bumpUnrelated: () => void
  reset: () => void
}

export type SubscribeDemoStore = SubscribeDemoState & SubscribeDemoActions

export const useSubscribeDemoStore = create<SubscribeDemoStore>()(
  subscribeWithSelector((set) => ({
    count: 0,
    step: 1,
    unrelated: 0,
    increase: () => set((state) => ({ count: state.count + state.step })),
    decrease: () => set((state) => ({ count: state.count - state.step })),
    setStep: (step) => set({ step }),
    bumpUnrelated: () => set((state) => ({ unrelated: state.unrelated + 1 })),
    reset: () => set({ count: 0, step: 1 }),
  })),
)
