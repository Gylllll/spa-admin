---
paths:
  - 'src/stores/**/*.ts'
  - 'src/stores/**/*.tsx'
---

# 状态管理编码规范（适用于任何状态库文档的落地）

- 所有 store 必须导出为具名 hook（如 `useBearStore`），禁止匿名导出。
- 必须为 state 和 actions 定义完整的 TypeScript 接口，禁止 `any`。
- 异步 action 统一使用 `async/await`，内部显式处理 loading / error。
- 组件中禁止直接调用 `setState`，状态变更必须通过 store 暴露的 action 进行。
- 如果引入新的状态库（如 Zustand、React Redux），先在 store 文件中注释说明选型理由。
