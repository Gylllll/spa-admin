import { useEffect, useState } from 'react'
import { shallow } from 'zustand/shallow'
import { usePersistDemoStore } from '@/stores/middleware/persist'
import { useDevtoolsDemoStore } from '@/stores/middleware/devtools'
import { useReduxDemoStore } from '@/stores/middleware/redux'
import { useImmerDemoStore } from '@/stores/middleware/immer'
import { useCombineDemoStore } from '@/stores/middleware/combine'
import { useSubscribeDemoStore } from '@/stores/middleware/subscribeWithSelector'
import DemoSection from './components/DemoSection'

const buttonStyle = { marginRight: 8, marginBottom: 8 }
const labelStyle = { display: 'block', marginBottom: 8, fontSize: 14 }
const previewStyle = { fontSize: 14, margin: '8px 0 12px' }
const subTitleStyle = { fontSize: 15, margin: '12px 0 4px' }
const logBoxStyle = {
  background: 'var(--code-bg)',
  borderRadius: 4,
  padding: 8,
  marginTop: 4,
  minHeight: 40,
  fontFamily: 'var(--mono)',
  fontSize: 13,
  textAlign: 'left' as const,
}

/** 订阅日志展示框：两组订阅共用，只负责渲染日志和清空按钮 */
function LogPanel({
  logs,
  emptyText,
  onClear,
}: {
  logs: string[]
  emptyText: string
  onClear: () => void
}) {
  return (
    <div style={logBoxStyle}>
      {logs.length === 0 ? (
        emptyText
      ) : (
        <>
          {logs.map((log, index) => (
            <div key={`${index}-${log}`}>{log}</div>
          ))}
          <button style={{ marginTop: 8 }} onClick={onClear}>
            清空日志
          </button>
        </>
      )}
    </div>
  )
}

/** persist：把 state 写进 localStorage —— 依据: zustand docs - reference/middlewares/persist */
function PersistDemo() {
  const count = usePersistDemoStore((state) => state.count)
  const lastUpdatedAt = usePersistDemoStore((state) => state.lastUpdatedAt)
  const increment = usePersistDemoStore((state) => state.increment)
  const decrement = usePersistDemoStore((state) => state.decrement)
  const reset = usePersistDemoStore((state) => state.reset)

  return (
    <DemoSection
      title='persist：持久化'
      middleware='persist'
      href='https://zustand.docs.pmnd.rs/reference/middlewares/persist'
      description='计数会写入 localStorage（zustand-demo-persist）。刷新页面后 count 仍在，而 lastUpdatedAt 会重置——因为 partialize 只持久化了 count。'
    >
      <div style={{ fontSize: 18, marginBottom: 8 }}>count：{count}</div>
      <div style={{ fontSize: 14, marginBottom: 12 }}>
        lastUpdatedAt：{lastUpdatedAt ?? '（尚未操作）'}
      </div>
      <button style={buttonStyle} onClick={increment}>
        +1
      </button>
      <button style={buttonStyle} onClick={decrement}>
        -1
      </button>
      <button style={buttonStyle} onClick={reset}>
        重置
      </button>
    </DemoSection>
  )
}

/** devtools：把 action 记录送上 Redux DevTools —— 依据: zustand docs - reference/middlewares/devtools */
function DevtoolsDemo() {
  const count = useDevtoolsDemoStore((state) => state.count)
  const increment = useDevtoolsDemoStore((state) => state.increment)
  const decrement = useDevtoolsDemoStore((state) => state.decrement)
  const reset = useDevtoolsDemoStore((state) => state.reset)

  return (
    <DemoSection
      title='devtools：Redux DevTools 调试'
      middleware='devtools'
      href='https://zustand.docs.pmnd.rs/reference/middlewares/devtools'
      description='安装 Redux DevTools 浏览器扩展后，选择 ZustandMiddlewareDemo 连接，点击按钮就能看到 demo/devtools/* 的 action 及其 state 快照。'
    >
      <div style={{ fontSize: 18, marginBottom: 12 }}>count：{count}</div>
      <button style={buttonStyle} onClick={increment}>
        +1
      </button>
      <button style={buttonStyle} onClick={decrement}>
        -1
      </button>
      <button style={buttonStyle} onClick={reset}>
        重置
      </button>
    </DemoSection>
  )
}

/** redux：reducer + dispatch —— 依据: zustand docs - reference/middlewares/redux */
function ReduxDemo() {
  const firstName = useReduxDemoStore((state) => state.firstName)
  const lastName = useReduxDemoStore((state) => state.lastName)
  const email = useReduxDemoStore((state) => state.email)
  const dispatch = useReduxDemoStore((state) => state.dispatch)

  return (
    <DemoSection
      title='redux：reducer + dispatch'
      middleware='redux'
      href='https://zustand.docs.pmnd.rs/reference/middlewares/redux'
      description='组件不直接 set，而是 dispatch 一个 action；store 内部由纯 reducer 计算新 state，和 Redux 的写法一致。'
    >
      <label style={labelStyle}>
        名：
        <input
          value={firstName}
          onChange={(event) =>
            dispatch({ type: 'person/setFirstName', firstName: event.target.value })
          }
        />
      </label>
      <label style={labelStyle}>
        姓：
        <input
          value={lastName}
          onChange={(event) =>
            dispatch({ type: 'person/setLastName', lastName: event.target.value })
          }
        />
      </label>
      <label style={labelStyle}>
        邮箱：
        <input
          value={email}
          onChange={(event) => dispatch({ type: 'person/setEmail', email: event.target.value })}
        />
      </label>
      <p style={previewStyle}>
        预览：{firstName} {lastName}（{email}）
      </p>
      <button style={buttonStyle} onClick={() => dispatch({ type: 'person/reset' })}>
        重置
      </button>
    </DemoSection>
  )
}

/** immer：直接改草稿对象 —— 依据: zustand docs - reference/middlewares/immer */
function ImmerDemo() {
  const person = useImmerDemoStore((state) => state.person)
  const setFirstName = useImmerDemoStore((state) => state.setFirstName)
  const setLastName = useImmerDemoStore((state) => state.setLastName)
  const setEmail = useImmerDemoStore((state) => state.setEmail)
  const resetPerson = useImmerDemoStore((state) => state.resetPerson)

  return (
    <DemoSection
      title='immer：不可变更新的语法糖'
      middleware='immer'
      href='https://zustand.docs.pmnd.rs/reference/middlewares/immer'
      description='这是嵌套对象场景。store 里直接写 state.person.firstName = ...，immer 会自动生成新的 person 对象，无需手写展开运算符。'
    >
      <label style={labelStyle}>
        名：
        <input value={person.firstName} onChange={(event) => setFirstName(event.target.value)} />
      </label>
      <label style={labelStyle}>
        姓：
        <input value={person.lastName} onChange={(event) => setLastName(event.target.value)} />
      </label>
      <label style={labelStyle}>
        邮箱：
        <input value={person.email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      <p style={previewStyle}>
        预览：{person.firstName} {person.lastName}（{person.email}）
      </p>
      <button style={buttonStyle} onClick={resetPerson}>
        重置
      </button>
    </DemoSection>
  )
}

/** combine：初始 state + actions 合并 —— 依据: zustand docs - reference/middlewares/combine */
function CombineDemo() {
  const position = useCombineDemoStore((state) => state.position)
  const moves = useCombineDemoStore((state) => state.moves)
  const setPosition = useCombineDemoStore((state) => state.setPosition)
  const resetPosition = useCombineDemoStore((state) => state.resetPosition)

  return (
    <DemoSection
      title='combine：state 与 actions 分离书写'
      middleware='combine'
      href='https://zustand.docs.pmnd.rs/reference/middlewares/combine'
      description='combine(initialState, actions) 把两部分合成一个 store，类型自动推断。下面的位置跟踪取自文档的 position 示例。'
    >
      <div
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect()
          setPosition({
            x: Math.round(event.clientX - rect.left),
            y: Math.round(event.clientY - rect.top),
          })
        }}
        style={{
          height: 120,
          border: '1px dashed var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 14,
          cursor: 'crosshair',
          marginBottom: 12,
        }}
      >
        在这里移动鼠标 · position: ({position.x}, {position.y})
      </div>
      <div style={{ fontSize: 14, marginBottom: 12 }}>移动次数：{moves}</div>
      <button style={buttonStyle} onClick={resetPosition}>
        重置位置
      </button>
    </DemoSection>
  )
}

/** subscribeWithSelector：按字段订阅 —— 依据: zustand docs - reference/middlewares/subscribe-with-selector */
function SubscribeWithSelectorDemo() {
  const count = useSubscribeDemoStore((state) => state.count)
  const step = useSubscribeDemoStore((state) => state.step)
  const increase = useSubscribeDemoStore((state) => state.increase)
  const decrease = useSubscribeDemoStore((state) => state.decrease)
  const setStep = useSubscribeDemoStore((state) => state.setStep)
  const bumpUnrelated = useSubscribeDemoStore((state) => state.bumpUnrelated)
  const reset = useSubscribeDemoStore((state) => state.reset)
  const [logs, setLogs] = useState<string[]>([])
  const [multiLogs, setMultiLogs] = useState<string[]>([])

  // 依据: 文档 —— subscribe(selector, listener)，只订阅 state.count 的变化
  useEffect(() => {
    return useSubscribeDemoStore.subscribe(
      (state) => state.count,
      (nextCount, previousCount) => {
        setLogs((previousLogs) => [...previousLogs, `count: ${previousCount} → ${nextCount}`])
      },
    )
  }, [])

  // 依据: 文档 —— 一次订阅多个字段。selector 返回新对象，默认 Object.is 比较永远判定“变了”，
  // 所以第三个参数必须传 equalityFn: shallow，逐字段浅比较后才触发回调。
  // 验证方式：点下面的「改无关字段」——unrelated 变化但 count/step 没变。
  //   · 有 shallow：不触发，日志不动；
  //   · 去掉 shallow：触发，日志出现“回调被触发（count/step 未变）”。
  useEffect(() => {
    return useSubscribeDemoStore.subscribe(
      (state) => ({ count: state.count, step: state.step }),
      (next, previous) => {
        const changes: string[] = []
        if (next.count !== previous.count) {
          changes.push(`count: ${previous.count} → ${next.count}`)
        }
        if (next.step !== previous.step) {
          changes.push(`step: ${previous.step} → ${next.step}`)
        }
        setMultiLogs((previousLogs) => [
          ...previousLogs,
          changes.length > 0 ? changes.join('，') : '回调被触发（count/step 未变）',
        ])
      },
      { equalityFn: shallow },
    )
  }, [])

  return (
    <DemoSection
      title='subscribeWithSelector：只订阅关心的字段'
      middleware='subscribeWithSelector'
      href='https://zustand.docs.pmnd.rs/reference/middlewares/subscribe-with-selector'
      description='同一份 store 演示两种订阅：① 只订阅 state.count，改步长不触发；② 一次订阅 count + step，selector 返回新对象，必须传 { equalityFn: shallow } 做浅比较。点「改无关字段」验证：unrelated 变了但 count/step 没变时，带 shallow 的回调不触发；把 equalityFn 那行注释掉再点，日志就会出现一条“回调被触发（count/step 未变）”。'
    >
      <div style={{ fontSize: 18, marginBottom: 8 }}>count：{count}</div>
      <div style={{ marginBottom: 8, fontSize: 14 }}>
        步长：
        {[1, 2, 5].map((value) => (
          <button
            key={value}
            style={buttonStyle}
            disabled={value === step}
            onClick={() => setStep(value)}
          >
            {value}
          </button>
        ))}
      </div>
      <button style={buttonStyle} onClick={increase}>
        +{step}
      </button>
      <button style={buttonStyle} onClick={decrease}>
        -{step}
      </button>
      <button style={buttonStyle} onClick={reset}>
        重置
      </button>

      <h3 style={subTitleStyle}>① 只订阅 count</h3>
      <LogPanel logs={logs} emptyText='（暂无日志，点击 + / - 试试）' onClear={() => setLogs([])} />

      <h3 style={subTitleStyle}>② 订阅 count + step（shallow 浅比较）</h3>
      <button style={buttonStyle} onClick={bumpUnrelated}>
        改无关字段（unrelated +1）
      </button>
      <LogPanel
        logs={multiLogs}
        emptyText='（暂无日志，修改步长、count 或点「改无关字段」试试）'
        onClear={() => setMultiLogs([])}
      />
    </DemoSection>
  )
}

/**
 * Zustand 中间件演示页：每个中间件对应一个独立 store，
 * 页面只负责渲染 + 调用 action，不直接操作 store 的 setState。
 */
export default function MiddlewareDemoPage() {
  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: 24, textAlign: 'left' }}>
      <h1>Zustand 中间件示例</h1>
      <p style={{ fontSize: 14, marginBottom: 16 }}>
        演示 zustand/middleware 内置的
        persist、devtools、redux、combine、subscribeWithSelector，以及需要额外安装 immer 包的
        immer。 每个 store 定义在 src/stores/middleware/ 下。
      </p>
      <PersistDemo />
      <DevtoolsDemo />
      <ReduxDemo />
      <ImmerDemo />
      <CombineDemo />
      <SubscribeWithSelectorDemo />
    </div>
  )
}
