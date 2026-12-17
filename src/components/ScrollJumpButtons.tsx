import * as React from 'react'
import { ArrowDownToLine, ArrowUpToLine } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Sağ kenarda, dikey ortada iki düğme: tek tıkla sayfanın EN BAŞINA / EN
 * SONUNA gider (kullanıcı isteği, 2026-12-17: "cari kartta yan çubukta bir
 * tıkla en sona gel, bir tıkla başa gel olmalı" — 3.400+ kayıtlık listede
 * kaydırmak zahmetli). Sayfa AppShell'in <main> öğesi üzerinden kayıyor;
 * düğmeler sadece sayfa gerçekten kaydırılabilir olduğunda görünür, en
 * baştayken "başa" / en sondayken "sona" düğmesi soluklaşır.
 */
export function ScrollJumpButtons() {
  const anchorRef = React.useRef<HTMLSpanElement>(null)
  const [scroller, setScroller] = React.useState<HTMLElement | null>(null)
  const [pos, setPos] = React.useState({ canScroll: false, atTop: true, atBottom: false })

  React.useEffect(() => {
    const el = anchorRef.current?.closest('main') as HTMLElement | null
    if (!el) return
    setScroller(el)
    const update = () =>
      setPos({
        canScroll: el.scrollHeight > el.clientHeight + 40,
        atTop: el.scrollTop < 20,
        atBottom: el.scrollTop + el.clientHeight >= el.scrollHeight - 20,
      })
    update()
    el.addEventListener('scroll', update, { passive: true })
    const ro = new ResizeObserver(update)
    ro.observe(el)
    if (el.firstElementChild) ro.observe(el.firstElementChild)
    return () => {
      el.removeEventListener('scroll', update)
      ro.disconnect()
    }
  }, [])

  const btn =
    'flex size-10 items-center justify-center rounded-full border border-border bg-card/95 text-foreground shadow-lg backdrop-blur transition-all hover:scale-105 hover:bg-red-500/15 hover:text-red-700 active:scale-95 dark:hover:text-red-300'

  return (
    <>
      <span ref={anchorRef} className="hidden" aria-hidden />
      {scroller && pos.canScroll && (
        <div className="fixed top-1/2 right-4 z-40 flex -translate-y-1/2 flex-col gap-2">
          <button
            type="button"
            title="En başa git"
            aria-label="En başa git"
            className={cn(btn, pos.atTop && 'pointer-events-none opacity-40')}
            onClick={() => scroller.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUpToLine className="size-5" />
          </button>
          <button
            type="button"
            title="En sona git"
            aria-label="En sona git"
            className={cn(btn, pos.atBottom && 'pointer-events-none opacity-40')}
            onClick={() => scroller.scrollTo({ top: scroller.scrollHeight, behavior: 'smooth' })}
          >
            <ArrowDownToLine className="size-5" />
          </button>
        </div>
      )}
    </>
  )
}
