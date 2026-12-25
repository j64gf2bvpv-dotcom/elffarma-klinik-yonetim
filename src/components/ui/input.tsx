import * as React from 'react'

import { cn } from '@/lib/utils'
import { formatPhoneTyping } from '@/lib/personFormat'

// Telefon kutuları (type="tel" ya da adı/id'si telefon olan) yazarken "0532 123 45 67" biçimine girer
const isPhoneField = (type?: string, name?: string, id?: string) => type === 'tel' || /phone|telefon/i.test(`${name ?? ''} ${id ?? ''}`)

// Sayı kutularında baştaki gereksiz sıfırlar atılır ("05" → "5", "007" → "7"; "0,5"/"0.5" korunur)
const stripLeadingZeros = (v: string) => v.replace(/^(-?)0+(?=\d)/, '$1')

/**
 * Sayı kutuları (type="number") programın her yerinde aynı davranır (kullanıcı isteği, 2026-12-15: "ürün girerken
 * başına sıfır koyuyor, koymasın; stoklarda, günlük ürünlerde her yerde aynı olmalı"): kutuya girilince içindeki
 * değer seçilir — yazılan rakam "0"ın yanına eklenmez, onun yerine geçer — ve baştaki sıfırlar silinir.
 */
const isZero = (v: unknown) => v === 0 || (typeof v === 'string' && /^-?0+([.,]0*)?$/.test(v.trim()))

/**
 * Programın hiçbir sayı kutusunda "0" yazmaz (kullanıcı isteği, 2026-12-15: "hiçbir yerinde sıfır yazmasın, - olsun"):
 * değer 0 ise kutu boş görünür ve soluk "–" gösterilir; kayıtlı değer yine 0'dır. Kutunun kendi açıklaması
 * (placeholder) varsa o korunur.
 */
function Input({ className, type, onChange, onFocus, value, defaultValue, placeholder, ...props }: React.ComponentProps<'input'>) {
  const phone = isPhoneField(type, props.name, props.id)
  // type="number" ya da sayı klavyeli metin kutusu (inputMode numeric/decimal — miktar, fiyat kutuları)
  const numeric = type === 'number' || props.inputMode === 'numeric' || props.inputMode === 'decimal'
  const zero = numeric && (isZero(value) || (value === undefined && isZero(defaultValue)))
  // Kutuya bilerek 0 yazıldıysa ve ipucu bir rakamsa (ör. günlük sayımda sistemdeki adet "3"), boş kutuda yine o
  // rakam görünüyor ve 0 girilmemiş sanılıyordu (kullanıcı raporu, 2026-12-25: "küçük kutu/flakonda 0 ya da –
  // çekemiyorum") — 0 girilince ipucu rakamı yerine "–" görünür.
  const numericHint = typeof placeholder === 'string' && /^-?\d+([.,]\d+)?$/.test(placeholder.trim())
  const ph = numeric && (isZero(placeholder) || (zero && numericHint)) ? '–' : (placeholder ?? (zero ? '–' : undefined))
  return (
    <input
      type={type}
      {...(value !== undefined ? { value: zero ? '' : value } : {})}
      {...(defaultValue !== undefined ? { defaultValue: zero ? '' : defaultValue } : {})}
      // Öneri yazısı (placeholder) da 0 ise "–" görünür — ör. günlük sayımda boş kutudaki sistem stoğu ipucu
      placeholder={ph}
      onFocus={
        numeric
          ? (e) => {
              const el = e.currentTarget
              // Tıklamanın imleci yerleştirmesinden sonra seç, yoksa seçim hemen kaybolur
              requestAnimationFrame(() => el.select())
              onFocus?.(e)
            }
          : onFocus
      }
      onChange={
        phone && onChange
          ? (e) => {
              const f = formatPhoneTyping(e.target.value)
              if (f !== e.target.value) e.target.value = f
              onChange(e)
            }
          : numeric && onChange
            ? (e) => {
                const f = stripLeadingZeros(e.target.value)
                if (f !== e.target.value) e.target.value = f
                onChange(e)
              }
            : onChange
      }
      data-slot="input"
      className={cn(
        'flex h-9 w-full min-w-0 rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors outline-none file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50',
        // Kutuya tıklanınca "–" kaybolur, kutu boş kalır (kullanıcı isteği, 2026-12-15)
        ph === '–' && 'focus:placeholder:text-transparent',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
