/**
 * Günlük Özet kartını (toplamlar + kalem kalem ürün/adet listesi) Canvas ile
 * çizip bir PNG dosyası olarak indirir — yeni bir kütüphane eklemeden,
 * doğrudan tarayıcının Canvas API'siyle.
 */
export function exportDailySummaryImage(
  countDateLabel: string,
  stats: { label: string; value: string }[],
  items: { label: string; value: string; cols?: string[] }[],
) {
  // Son Stok; Tam Paket / Küçük Kutu / Flakon ayrı sütunlarda, altında sadece
  // rakamlar (kullanıcı isteği, 2026-12-16). Sütun başlıkları sağa hizalı.
  const COLS = ['TAM PAKET', 'KÜÇÜK KUTU', 'FLAKON']
  const colRight = (k: number) => 760 - 32 - (COLS.length - 1 - k) * 120
  const width = 760
  const rowHeight = 30
  const headerHeight = 100
  const statsHeight = stats.length > 0 ? 80 : 0
  const itemsHeaderHeight = items.length > 0 ? 36 : 0
  // En altta Tam Paket / Küçük Kutu / Flakon toplamları ayrı ayrı (kullanıcı isteği, 2026-12-21)
  const withCols = items.filter((i) => i.cols)
  const totals = COLS.map((_, k) => withCols.reduce((t, i) => t + (Number(i.cols![k]) || 0), 0))
  const totalsHeight = withCols.length > 0 ? rowHeight + 16 : 0
  const height = headerHeight + statsHeight + itemsHeaderHeight + items.length * rowHeight + totalsHeight + 24

  // 3 kat çözünürlükte çiziliyor — 1x'te büyütünce kare kare (pikselli)
  // görünüyordu (kullanıcı raporu, 2026-12-16: "daha net çıktı versin").
  const SCALE = 3
  const canvas = document.createElement('canvas')
  canvas.width = width * SCALE
  canvas.height = height * SCALE
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.scale(SCALE, SCALE)
  ctx.imageSmoothingQuality = 'high'

  ctx.fillStyle = '#15121a'
  ctx.fillRect(0, 0, width, height)

  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 24px "Segoe UI", sans-serif'
  ctx.fillText(countDateLabel, 32, 46)

  ctx.strokeStyle = '#3a3542'
  ctx.beginPath()
  ctx.moveTo(32, 66)
  ctx.lineTo(width - 32, 66)
  ctx.stroke()

  let y = headerHeight

  if (stats.length > 0) {
    const colWidth = (width - 64) / stats.length
    stats.forEach((s, i) => {
      const x = 32 + i * colWidth
      ctx.fillStyle = '#a8a2b3'
      ctx.font = '13px "Segoe UI", sans-serif'
      ctx.fillText(s.label, x, y)
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 20px "Segoe UI", sans-serif'
      ctx.fillText(s.value, x, y + 26)
    })
    y += statsHeight
    ctx.strokeStyle = '#3a3542'
    ctx.beginPath()
    ctx.moveTo(32, y - 16)
    ctx.lineTo(width - 32, y - 16)
    ctx.stroke()
  }

  if (items.length > 0) {
    // Değer sütunu artık "(148 Paket - 1 Flakon)" gibi uzun metinler
    // içerebiliyor (kullanıcı isteğiyle "adet" yerine Paket/Flakon yazması,
    // 2026-08-22) — sabit bir x'ten değil sağa hizalı çiziliyor ki hücre
    // dışına taşıp kırpılmasın (canvas metni sarmıyor, taşan kısım kesiliyordu).
    ctx.fillStyle = '#a8a2b3'
    ctx.font = 'bold 13px "Segoe UI", sans-serif'
    ctx.fillText('ÜRÜN', 32, y)
    ctx.textAlign = 'center'
    COLS.forEach((c, k) => ctx.fillText(c, colRight(k) - 50, y))
    ctx.textAlign = 'left'
    y += itemsHeaderHeight

    for (const item of items) {
      ctx.fillStyle = '#ffffff'
      ctx.font = '15px "Segoe UI", sans-serif'
      ctx.fillText(item.label, 32, y)
      if (item.cols) {
        ctx.textAlign = 'center'
        item.cols.forEach((v, k) => {
          ctx.fillStyle = v === '–' ? '#6f6878' : '#ffffff'
          ctx.font = v === '–' ? '15px "Segoe UI", sans-serif' : 'bold 15px "Segoe UI", sans-serif'
          ctx.fillText(v, colRight(k) - 50, y)
        })
      } else if (item.value) {
        ctx.textAlign = 'right'
        ctx.fillText(item.value, width - 32, y)
      }
      ctx.textAlign = 'left'
      ctx.strokeStyle = '#25212b'
      ctx.beginPath()
      ctx.moveTo(32, y + 10)
      ctx.lineTo(width - 32, y + 10)
      ctx.stroke()
      y += rowHeight
    }

    if (withCols.length > 0) {
      y += 6
      ctx.strokeStyle = '#6f6878'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(32, y - 22)
      ctx.lineTo(width - 32, y - 22)
      ctx.stroke()
      ctx.lineWidth = 1
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 16px "Segoe UI", sans-serif'
      ctx.fillText('TOPLAM', 32, y)
      ctx.textAlign = 'center'
      totals.forEach((t, k) => ctx.fillText(t > 0 ? String(t) : '–', colRight(k) - 50, y))
      ctx.textAlign = 'left'
    }
  }

  canvas.toBlob((blob) => {
    if (!blob) return
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `gunluk-ozet-${countDateLabel.replace(/\s+/g, '-')}.png`
    a.click()
    URL.revokeObjectURL(url)
  }, 'image/png')
}
