import * as React from 'react'
import { createPortal } from 'react-dom'

import { cn } from '@/lib/utils'

/**
 * Tablo pencereden (yatayda) taştığında, sayfada hiç aşağı inmeden ekranın
 * en altına sabit, gerçek scrollLeft ile iki yönlü senkronize bir kaydırma
 * çubuğu gösterir.
 *
 * ÖNEMLİ — önceki iki denemenin neden hiçbir zaman görünmediği: bu bileşen
 * her zaman bir `Card` (bkz. card.tsx) içine render ediliyor, ve `Card`'ın
 * kendisinde `backdrop-blur` var. CSS'te `backdrop-filter` (`filter` gibi),
 * `position: fixed` torunları için YENİ bir "containing block" oluşturur —
 * yani bu çubuk `position: fixed` ile "ekrana" değil, en yakın `backdrop-
 * filter`'lı ataya (Card'a) göre sabitleniyordu, gerçek viewport'a değil.
 * Çözüm: `createPortal` ile doğrudan `document.body`'ye render ediyoruz —
 * hiçbir atanın (Card'ın backdrop-blur'u dahil, gelecekte eklenebilecek
 * transform/filter/contain'ler dahil) containing-block etkisine girmiyor,
 * `position: fixed` gerçekten viewport'a göre sabitleniyor.
 */
const BAR_HEIGHT = 14

function FloatingScrollbar({
  containerRef,
  contentRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>
  contentRef: React.RefObject<HTMLElement | null>
}) {
  const floatingRef = React.useRef<HTMLDivElement>(null)
  const [rect, setRect] = React.useState<{ left: number; width: number; top: number } | null>(null)
  const [contentWidth, setContentWidth] = React.useState(0)
  const syncingRef = React.useRef(false)

  React.useEffect(() => {
    const container = containerRef.current
    if (!container) return

    function update() {
      const box = container!.getBoundingClientRect()
      const overflows = container!.scrollWidth > container!.clientWidth + 1
      const show = overflows && box.top < window.innerHeight && box.bottom > 0
      setContentWidth(container!.scrollWidth)
      // Tablonun altı ekrandaysa çubuk tablonun HEMEN ALTINDA durur (kullanıcı isteği,
      // 2026-10-23: "kaydırma çubuğu tablonun tam altında olsun, en altta değil");
      // tablo ekrandan uzunsa ekranın alt kenarında bekler, tablonun sonuna gelince ona oturur.
      // Kaydırma gerektiğinde tablonun altında çubuk kadar boşluk bırakılır, çubuk oraya oturur
      container!.style.paddingBottom = overflows ? `${BAR_HEIGHT}px` : ''
      const top = Math.min(box.bottom - (overflows ? BAR_HEIGHT : 0), window.innerHeight - BAR_HEIGHT)
      setRect(show ? { left: Math.max(box.left, 0), width: box.width, top } : null)
    }

    update()

    // Container'ın kendi kutusu `w-full` olduğu için tablo içeriği (sütun/veri)
    // async yüklenip genişleyince SADECE tablonun kendi genişliği değişir —
    // ikisini de ayrı ayrı gözlemliyoruz.
    const resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(container)
    if (contentRef.current) resizeObserver.observe(contentRef.current)

    // 'scroll' olayı bubble olmadığı için normal bir window dinleyicisi iç
    // içe kaydırılabilir elemanları (sayfanın kendisi, container'ın kendi
    // max-h + overflow-auto kaydırması, vb.) YAKALAYAMAZ. `capture: true` ile
    // dinlemek, hangi eleman kaydırılırsa kaydırılsın (hangi atada/torunda
    // olursa olsun) yakalanmasını sağlıyor — belirli bir "scroll parent"
    // bulmaya çalışmaya (kırılgan, önceki denemede başarısız oldu) gerek yok.
    window.addEventListener('scroll', update, { capture: true, passive: true })
    window.addEventListener('resize', update)

    function onContainerScroll() {
      update()
      if (syncingRef.current || !floatingRef.current) return
      syncingRef.current = true
      floatingRef.current.scrollLeft = container!.scrollLeft
      syncingRef.current = false
    }
    container.addEventListener('scroll', onContainerScroll, { passive: true })

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('scroll', update, { capture: true })
      window.removeEventListener('resize', update)
      container.removeEventListener('scroll', onContainerScroll)
    }
  }, [containerRef, contentRef])

  function onFloatingScroll() {
    if (syncingRef.current || !containerRef.current || !floatingRef.current) return
    syncingRef.current = true
    containerRef.current.scrollLeft = floatingRef.current.scrollLeft
    syncingRef.current = false
  }

  if (!rect) return null

  return createPortal(
    <div
      ref={floatingRef}
      data-testid="floating-scrollbar"
      onScroll={onFloatingScroll}
      style={{ position: 'fixed', left: rect.left, width: rect.width, top: rect.top, height: BAR_HEIGHT }}
      className="z-40 overflow-x-auto overflow-y-hidden rounded-b-md border-t border-border/60 bg-card/85 shadow-[0_-4px_14px_-6px_rgba(0,0,0,0.18)] backdrop-blur-md"
    >
      <div style={{ width: contentWidth, height: 1 }} />
    </div>,
    document.body,
  )
}

function Table({ className, scroll = true, ...props }: React.ComponentProps<'table'> & { scroll?: boolean }) {
  // Yatay kaydırma TEK bir kutuda ve kendi native çubuğu bilerek gizli
  // (`scrollbar-hide`) — aşağıya sabitlenen kayan çubuk (FloatingScrollbar)
  // zaten bu işi görüyor; ikisi aynı anda görününce tablonun altında üst
  // üste binmiş iki çubuk gibi görünüyordu. Dikey yönde bilerek bir
  // yükseklik sınırı YOK — tablo sayfayla birlikte doğal akışında büyüyor
  // (sayfanın kendisi `<main>` üzerinden kaydırılıyor); bir eksende overflow
  // 'auto', diğeri 'visible' olduğunda CSS otomatik olarak ikisini de 'auto'
  // yapıyor (browser'ın "overflow computed value" kuralı) — bu kutuya bir
  // yükseklik sınırı verilseydi bu kural yüzünden kendi (istenmeyen) dikey
  // çubuğu da çıkardı; sınır vermeyerek bunu zararsız kılıyoruz.
  const containerRef = React.useRef<HTMLDivElement>(null)
  const tableRef = React.useRef<HTMLTableElement>(null)
  // scroll={false}: tablo kendi kaydırmasını yapmaz, dıştaki ortak HorizontalScroll kaydırır (birden çok tablo tek çubuk)
  if (!scroll)
    return (
      <div data-slot="table-container" className="relative w-max rounded-md">
        <table
          data-slot="table"
          className={cn('w-full caption-bottom border-separate border-spacing-0 text-sm', className)}
          {...props}
        />
      </div>
    )
  return (
    <div
      ref={containerRef}
      data-slot="table-container"
      className="scrollbar-hide relative w-full overflow-x-auto rounded-md"
    >
      <table
        ref={tableRef}
        data-slot="table"
        className={cn('w-full caption-bottom border-separate border-spacing-0 text-sm', className)}
        {...props}
      />
      <FloatingScrollbar containerRef={containerRef} contentRef={tableRef} />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<'thead'>) {
  return (
    <thead
      data-slot="table-header"
      className={cn('bg-muted/40 supports-[backdrop-filter]:backdrop-blur-sm [&_tr]:border-b', className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
  return (
    <tbody
      data-slot="table-body"
      className={cn('[&_tr:last-child]:border-0', className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn('bg-muted/50 border-t font-medium [&>tr]:last:border-b-0', className)}
      {...props}
    />
  )
}

/**
 * `selected` — satıra tıklayınca kalıcı olarak vurgulanmasını sağlar (hover'ın
 * aksine fare pozisyonuna bağlı değil, kaydırırken de kaybolmaz). Sayfa, hangi
 * satırın seçili olduğunu kendi state'inde tutup buraya geçiyor; bu bileşen
 * sadece görsel vurgulamayı standartlaştırıyor. Sol çubuk BİLEREK `border-l`
 * değil `box-shadow: inset` — CSS tablo spesifikasyonu, `border-collapse:
 * separate` (varsayılan) modda `<tr>` üzerindeki sol/sağ border'ları
 * YOKSAYAR (üst/alt border'lar etkilenmiyor, bu yüzden fark edilmesi zor) —
 * gerçek tarayıcıda ölçülüp doğrulandı: `border-l-[6px]` computed genişliği
 * sessizce 0 kalıyordu, box-shadow ise bu kısıtlamaya tabi değil.
 */
function TableRow({ className, selected, ...props }: React.ComponentProps<'tr'> & { selected?: boolean }) {
  return (
    <tr
      data-slot="table-row"
      data-state={selected ? 'selected' : undefined}
      className={cn(
        'hover:bg-accent/40 border-b border-border/60 transition-colors duration-150',
        props.onClick && 'cursor-pointer',
        // bg-primary/25 bazı marka temalarında (primary açık/doygun az ise)
        // yeterince belirgin koyulaşmıyordu — sabit, temadan bağımsız güçlü
        // bir katman kullanılıyor ki seçili satır her zaman net görülsün.
        // Karanlık modda zemin zaten koyu (oklch ~0.16-0.2) olduğu için siyah
        // eklemek neredeyse görünmüyordu — orada beyaz katman kullanılıyor.
        selected && 'bg-black/15 dark:bg-white/12 shadow-[inset_6px_0_0_0_var(--primary)] font-medium',
        className,
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<'th'>) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        'text-muted-foreground h-10 px-3 text-left align-middle text-xs font-semibold tracking-wide uppercase whitespace-nowrap [&:has([role=checkbox])]:pr-0',
        className,
      )}
      {...props}
    />
  )
}

// Sıfır değer: "0", "0,00", "₺0", "0 TL", "%0", "0 Tam Paket"… — "0532 …" gibi 0 ile başlayan sayılar eşleşmez
const ZERO_TEXT = /^\s*[-+]?\s*(?:₺|\$|€|%)?\s*0(?:[.,]0+)?(?!\d)\s*(?:(?:₺|TL|USD|EUR|€|\$|%)|[A-Za-zÇĞİÖŞÜçğıöşüâî][^\d]*)?\s*$/

/** Hücre yalnız düz yazı/sayıdan oluşuyorsa metnini döndürür (öğe içeriyorsa null — rozet, düğme vb. olduğu gibi kalır) */
function plainText(children: React.ReactNode): string | null {
  if (typeof children === 'number' || typeof children === 'string') return String(children)
  if (Array.isArray(children) && children.every((c) => typeof c === 'number' || typeof c === 'string' || c == null || c === false))
    return children.filter((c) => c != null && c !== false).join('')
  return null
}

/**
 * Programın hiçbir tablosunda sıfır yazmaz, yerine "–" görünür (kullanıcı isteği, 2026-12-15: "0 olmasın tablonun
 * hiçbir yerinde - olsun"). Yalnız hücrenin tamamı sıfır değerse uygulanır; hesaplar ve dışa aktarılan dosyalar etkilenmez.
 */
function TableCell({ className, children, ...props }: React.ComponentProps<'td'>) {
  const text = plainText(children)
  const isZero = text !== null && ZERO_TEXT.test(text)
  return (
    <td
      data-slot="table-cell"
      className={cn(
        'p-3 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0',
        isZero && 'text-muted-foreground',
        className,
      )}
      {...props}
    >
      {isZero ? '–' : children}
    </td>
  )
}

function TableCaption({ className, ...props }: React.ComponentProps<'caption'>) {
  return (
    <caption
      data-slot="table-caption"
      className={cn('text-muted-foreground mt-4 text-sm', className)}
      {...props}
    />
  )
}

/**
 * Alt alta birden çok tabloyu TEK yatay kaydırma çubuğuyla birlikte kaydırır (kullanıcı isteği, 2026-11-27: "burada
 * iki kaydırma çubuğu var, tek kaydırma çubuğu olmalı"). İçindeki tablolar `scroll={false}` ile verilir; çubuk
 * tablolardaki gibi ekranın altına / alanın hemen altına sabitlenen FloatingScrollbar'dır.
 */
function HorizontalScroll({ className, children }: { className?: string; children: React.ReactNode }) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const contentRef = React.useRef<HTMLDivElement>(null)
  return (
    <div ref={containerRef} className={cn('scrollbar-hide relative w-full overflow-x-auto', className)}>
      <div ref={contentRef} className="w-max min-w-full">
        {children}
      </div>
      <FloatingScrollbar containerRef={containerRef} contentRef={contentRef} />
    </div>
  )
}

export {
  HorizontalScroll,
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}

/**
 * Sade, şık "premium" tablo görünümü (kullanıcı isteği, 2026-11-19: "tablo şeklinde olsun, sade şık premium"):
 * ince dikey/yatay çizgiler, hafif başlık zemini, satır arası zebra, başlıklar dar ekranda alt satıra geçer.
 * Kullanım: <Table className={PREMIUM_TABLE}>
 */
export const PREMIUM_TABLE =
  '[&_th]:whitespace-normal [&_thead_th]:h-11 [&_thead_th]:bg-muted/50 [&_thead_th]:border-b [&_thead_th]:border-border [&_tbody_td]:border-b [&_tbody_td]:border-border/50 [&_tbody_td]:py-2.5 [&_tbody_tr:last-child_td]:border-b-0 [&_tbody_tr:nth-child(even)]:bg-muted/20 [&_th:not(:first-child)]:border-l [&_th:not(:first-child)]:border-border/50 [&_td:not(:first-child)]:border-l [&_td:not(:first-child)]:border-border/40'
