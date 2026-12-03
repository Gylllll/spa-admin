import type { ReactNode } from 'react'

interface DemoSectionProps {
  /** 小节标题 */
  title: string
  /** 中间件函数名，如 persist */
  middleware: string
  /** 对应的官方文档链接 */
  href: string
  /** 一句话说明该中间件的用途 */
  description: string
  children: ReactNode
}

/**
 * 每个中间件示例的通用外壳：标题 + 文档链接 + 说明 + 演示区。
 * 纯展示组件，不持有状态。
 */
export default function DemoSection({
  title,
  middleware,
  href,
  description,
  children,
}: DemoSectionProps) {
  return (
    <section
      style={{
        border: '1px solid var(--border)',
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
        textAlign: 'left',
      }}
    >
      <h2 style={{ marginBottom: 4 }}>{title}</h2>
      <p style={{ fontSize: 14, marginBottom: 8 }}>
        <code>{middleware}</code> · 文档：
        <a href={href} target='_blank' rel='noreferrer'>
          {href}
        </a>
      </p>
      <p style={{ fontSize: 14, marginBottom: 12 }}>{description}</p>
      {children}
    </section>
  )
}
