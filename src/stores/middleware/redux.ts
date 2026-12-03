/**
 * redux 中间件示例 —— 用 reducer + dispatch 更新状态
 *
 * 依据: zustand docs - reference/middlewares/redux
 * 文档要点：redux(reducer, initialState) 返回 state + dispatch；
 * reducer 必须是纯函数，根据 action.type 返回新 state。
 */
import { create } from 'zustand'
import { redux } from 'zustand/middleware'

export interface ReduxDemoState {
  firstName: string
  lastName: string
  email: string
}

export type ReduxDemoAction =
  | { type: 'person/setFirstName'; firstName: string }
  | { type: 'person/setLastName'; lastName: string }
  | { type: 'person/setEmail'; email: string }
  | { type: 'person/reset' }

export type ReduxDemoStore = ReduxDemoState & {
  dispatch: (action: ReduxDemoAction) => ReduxDemoAction
}

const initialState: ReduxDemoState = {
  firstName: 'Barbara',
  lastName: 'Hepworth',
  email: 'bhepworth@sculpture.com',
}

/** 依据: 文档 —— reducer 是纯函数，不直接修改 state */
function reducer(state: ReduxDemoState, action: ReduxDemoAction): ReduxDemoState {
  switch (action.type) {
    case 'person/setFirstName':
      return { ...state, firstName: action.firstName }
    case 'person/setLastName':
      return { ...state, lastName: action.lastName }
    case 'person/setEmail':
      return { ...state, email: action.email }
    case 'person/reset':
      return initialState
  }
}

export const useReduxDemoStore = create<ReduxDemoStore>()(redux(reducer, initialState))
