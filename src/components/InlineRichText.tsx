import React from 'react'

export function InlineRichText({ text }: { text: string }) {
  // 优先匹配 **加粗**，再匹配 *斜体* 和 `行内代码`
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g)
  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          )
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <em key={idx} className="font-medium not-italic text-ink">
              {part.slice(1, -1)}
            </em>
          )
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              className="mx-0.5 rounded bg-black/[0.055] px-1.5 py-0.5 font-mono text-[0.86em] text-ink"
            >
              {part.slice(1, -1)}
            </code>
          )
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>
      })}
    </>
  )
}
