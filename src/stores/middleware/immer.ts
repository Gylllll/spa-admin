/**
 * immer 中间件示例 —— 直接修改嵌套对象，自动得到不可变更新
 *
 * 依据: zustand docs - reference/middlewares/immer
 * 文档要点：immer 从 'zustand/middleware/immer' 引入（需要安装 immer 包）；
 * set 的回调拿到的是草稿对象，可以像普通对象一样赋值，immer 负责生成新 state。
 */
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

export interface ImmerPerson {
  firstName: string
  lastName: string
  email: string
}

export interface ImmerDemoState {
  person: ImmerPerson
}

export interface ImmerDemoActions {
  setFirstName: (firstName: string) => void
  setLastName: (lastName: string) => void
  setEmail: (email: string) => void
  resetPerson: () => void
}

export type ImmerDemoStore = ImmerDemoState & ImmerDemoActions

const initialPerson: ImmerPerson = {
  firstName: 'Barbara',
  lastName: 'Hepworth',
  email: 'bhepworth@sculpture.com',
}

export const useImmerDemoStore = create<ImmerDemoStore>()(
  immer((set) => ({
    person: { ...initialPerson },
    // 依据: 文档 —— 不用手写 { ...state, person: { ...state.person, ... } }，直接改草稿
    setFirstName: (firstName) =>
      set((state) => {
        state.person.firstName = firstName
      }),
    setLastName: (lastName) =>
      set((state) => {
        state.person.lastName = lastName
      }),
    setEmail: (email) =>
      set((state) => {
        state.person.email = email
      }),
    resetPerson: () =>
      set((state) => {
        state.person = { ...initialPerson }
      }),
  })),
)
