const COLS = [0, 25, 50, 75, 100]
const ROWS = [20, 50, 80]

export function HairlineGrid() {
  return (
    <div className="hairline-grid-overlay" aria-hidden="true">
      <div className="relative mx-auto h-full max-w-[1440px]">
        {/* 移动端仅保留左右两条极细边距线，桌面端显示完整 4 列 */}
        {COLS.map((pct) => {
          const isInner = pct !== 0 && pct !== 100
          return (
            <div
              key={pct}
              className={`absolute top-0 bottom-0 w-px bg-black/[0.065] ${
                isInner ? 'hidden md:block' : 'block'
              }`}
              style={{ left: `${pct}%` }}
            />
          )
        })}

        {/* 极细水平基准线 */}
        {ROWS.map((pct) => (
          <div
            key={pct}
            className="absolute right-0 left-0 hidden h-px bg-black/[0.045] lg:block"
            style={{ top: `${pct}%` }}
          />
        ))}

        {/* 交点 + 工程定位十字标 */}
        {COLS.map((vx) =>
          ROWS.map((hy) => (
            <span
              key={`${vx}-${hy}`}
              className="absolute hidden -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] leading-none text-black/25 select-none lg:block"
              style={{ left: `${vx}%`, top: `${hy}%` }}
            >
              +
            </span>
          ))
        )}
      </div>
    </div>
  )
}
