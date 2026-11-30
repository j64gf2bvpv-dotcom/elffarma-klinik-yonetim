import * as React from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { format } from 'date-fns'
import { ClipboardPaste, FileSpreadsheet, Receipt, Trash2, Upload, Users, Wallet } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ExportMenu } from '@/components/ExportMenu'
import { useConfirmDialog } from '@/hooks/useConfirmDialog'
import { readWorkbookMatrices } from '@/features/stock/owedListImport'
import { useVehicles } from '@/features/vehicles/hooks'
import { vehicleUserName } from '@/features/vehicles/api'
import {
  cellDate,
  cellDisplay,
  createEdenredStatement,
  deleteEdenredStatement,
  detectColumns,
  extractTable,
  fetchEdenredStatements,
  pastedMatrix,
  trNumber,
} from '@/features/vehicles/edenred'
import type { EdenredStatement } from '@/types/database'
import { cn } from '@/lib/utils'

const money = (n: number) => n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₺'
const plateKey = (p: unknown) => String(p ?? '').replace(/\s+/g, '').toLocaleUpperCase('tr-TR')

/** Grid çizgili, başlığı şeffaf kırmızı tablo (Kongre borç listesiyle aynı görünüm) */
const GRID =
  '[&_th]:sticky [&_th]:top-0 [&_th]:z-10 [&_th]:bg-[color-mix(in_oklab,var(--primary)_9%,var(--card))] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:text-[11px] [&_th]:font-bold [&_th]:tracking-wider [&_th]:text-primary [&_th]:uppercase [&_th]:border-b [&_th]:border-border [&_th:not(:first-child)]:border-l [&_td]:h-10 [&_td]:border-b [&_td]:border-border [&_td]:px-3 [&_td]:text-sm [&_td:not(:first-child)]:border-l [&_tr:last-child_td]:border-b-0'

interface PersonGroup {
  name: string
  plates: string[]
  rows: { statement: EdenredStatement; cells: (string | number)[] }[]
  total: number
}

/**
 * Araçlar › Edenred (kullanıcı isteği, 2026-11-30): tarih seçilir, o güne ait Edenred dökümü Excel olarak yüklenir ya da
 * tablo olarak yapıştırılır; satırlar personel personel ayrılıp alt alta ayrı tablolar hâlinde gösterilir.
 */
export function EdenredPanel() {
  const qc = useQueryClient()
  const { confirm, dialog } = useConfirmDialog()
  const [date, setDate] = React.useState(() => format(new Date(), 'yyyy-MM-dd'))
  const [onlyDay, setOnlyDay] = React.useState(false)
  const [pasteOpen, setPasteOpen] = React.useState(false)
  const [pasted, setPasted] = React.useState('')
  const fileRef = React.useRef<HTMLInputElement>(null)
  const { data: vehicles = [] } = useVehicles()
  const { data: statements = [], isLoading } = useQuery({
    queryKey: ['edenred', date],
    queryFn: () => fetchEdenredStatements(date),
  })

  const save = useMutation({
    mutationFn: async ({ matrices, fileName }: { matrices: unknown[][][]; fileName: string }) => {
      let saved = 0
      for (const m of matrices) {
        const t = extractTable(m)
        if (!t || !t.rows.length) continue
        await createEdenredStatement({ statement_date: date, file_name: fileName, headers: t.headers, rows: t.rows })
        saved += t.rows.length
      }
      return saved
    },
    onSuccess: (n) => {
      void qc.invalidateQueries({ queryKey: ['edenred'] })
      if (n) toast.success(`${n} satır kaydedildi`)
      else toast.error('Tabloda satır bulunamadı')
    },
    onError: (e) => toast.error(`Kaydedilemedi: ${e instanceof Error ? e.message : String(e)}`),
  })

  const remove = useMutation({
    mutationFn: (id: string) => deleteEdenredStatement(id),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['edenred'] }),
  })

  async function onFile(file: File) {
    try {
      const sheets = await readWorkbookMatrices(file)
      save.mutate({ matrices: sheets.map((s) => s.rows), fileName: file.name })
    } catch (e) {
      toast.error(`Excel okunamadı: ${e instanceof Error ? e.message : String(e)}`)
    }
  }

  const plateUser = React.useMemo(() => {
    const m = new Map<string, string>()
    for (const v of vehicles) if (v.plate_number) m.set(plateKey(v.plate_number), vehicleUserName(v) ?? v.plate_number)
    return m
  }, [vehicles])

  // Bütün dökümlerin satırları personele göre gruplanır
  const { groups, headers, hasDate } = React.useMemo(() => {
    const map = new Map<string, PersonGroup>()
    let headers: string[] = []
    let hasDate = false
    for (const s of statements) {
      const cols = detectColumns(s.headers)
      if (!headers.length) headers = s.headers
      if (cols.date >= 0) hasDate = true
      for (const cells of s.rows) {
        if (onlyDay && cols.date >= 0 && cellDate(cells[cols.date]) !== date) continue
        const plate = cols.plate >= 0 ? String(cells[cols.plate] ?? '').trim() : ''
        const name =
          (cols.person >= 0 && String(cells[cols.person] ?? '').trim()) ||
          (plate && plateUser.get(plateKey(plate))) ||
          plate ||
          (cols.card >= 0 && String(cells[cols.card] ?? '').trim()) ||
          'Personel belirtilmemiş'
        const key = name.toLocaleUpperCase('tr-TR')
        const g = map.get(key) ?? { name, plates: [], rows: [], total: 0 }
        if (plate && !g.plates.includes(plate)) g.plates.push(plate)
        g.rows.push({ statement: s, cells })
        g.total += cols.amount >= 0 ? (trNumber(cells[cols.amount]) ?? 0) : 0
        map.set(key, g)
      }
    }
    const groups = [...map.values()].sort((a, b) => a.name.localeCompare(b.name, 'tr'))
    return { groups, headers, hasDate }
  }, [statements, plateUser, onlyDay, date])

  const hasAmount = statements.some((s) => detectColumns(s.headers).amount >= 0)
  const rowCount = groups.reduce((a, g) => a + g.rows.length, 0)
  const grandTotal = groups.reduce((a, g) => a + g.total, 0)
  const dayLabel = date.split('-').reverse().join('.')

  return (
    <div className="space-y-4">
      <Card className="flex-row flex-wrap items-end gap-3 p-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-muted-foreground">Tarih</label>
          <Input type="date" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} className="w-44" />
        </div>
        <input
          ref={fileRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) void onFile(f)
            e.target.value = ''
          }}
        />
        <Button onClick={() => fileRef.current?.click()} disabled={save.isPending}>
          <Upload /> Excel yükle
        </Button>
        <Button variant="outline" onClick={() => setPasteOpen(true)} disabled={save.isPending}>
          <ClipboardPaste /> Tablo yapıştır
        </Button>
        {hasDate && (
          <label className="flex h-9 items-center gap-2 text-sm">
            <Checkbox checked={onlyDay} onCheckedChange={(v) => setOnlyDay(!!v)} />
            Yalnız {dayLabel} tarihli işlemler
          </label>
        )}
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {statements.map((s) => (
            <span key={s.id} className="flex items-center gap-1 rounded-full border bg-muted/40 py-0.5 pr-1 pl-3 text-xs">
              <FileSpreadsheet className="size-3.5 text-success" />
              {s.file_name ?? 'Yapıştırılan tablo'} · {s.rows.length} satır
              <Button
                variant="ghost"
                size="icon"
                className="size-6"
                title="Bu dökümü sil"
                onClick={async () => {
                  if (await confirm(`${s.file_name ?? 'Yapıştırılan tablo'} (${dayLabel}) silinsin mi?`)) remove.mutate(s.id)
                }}
              >
                <Trash2 className="size-3 text-destructive" />
              </Button>
            </span>
          ))}
        </div>
      </Card>

      {statements.length > 0 && (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <Summary icon={Users} label="Personel" value={String(groups.length)} />
          <Summary icon={Receipt} label="İşlem" value={String(rowCount)} />
          {hasAmount && <Summary icon={Wallet} label="Toplam tutar" value={money(grandTotal)} />}
        </div>
      )}

      {isLoading ? (
        <p className="py-10 text-center text-sm text-muted-foreground">Yükleniyor…</p>
      ) : statements.length === 0 ? (
        <Card className="items-center gap-2 py-14 text-center">
          <FileSpreadsheet className="size-10 text-muted-foreground/60" />
          <p className="font-medium">{dayLabel} için Edenred dökümü yok</p>
          <p className="max-w-md text-sm text-muted-foreground">
            Edenred'den aldığınız Excel'i yükleyin ya da tabloyu kopyalayıp yapıştırın; satırlar personel personel ayrılıp alt alta
            gösterilir.
          </p>
        </Card>
      ) : (
        groups.map((g, gi) => <PersonCard key={g.name} group={g} index={gi + 1} headers={headers} hasAmount={hasAmount} dayLabel={dayLabel} />)
      )}

      <Dialog open={pasteOpen} onOpenChange={setPasteOpen}>
        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>Tablo yapıştır — {dayLabel}</DialogTitle>
            <DialogDescription>Excel'de ya da Edenred ekranında tabloyu başlıklarıyla birlikte seçip kopyalayın, buraya yapıştırın.</DialogDescription>
          </DialogHeader>
          <Textarea value={pasted} onChange={(e) => setPasted(e.target.value)} rows={14} className="font-mono text-xs" placeholder="Ad Soyad	Plaka	Tarih	Tutar…" />
          <DialogFooter>
            <Button variant="outline" onClick={() => setPasteOpen(false)}>
              Vazgeç
            </Button>
            <Button
              disabled={!pasted.trim() || save.isPending}
              onClick={() =>
                save.mutate(
                  { matrices: [pastedMatrix(pasted)], fileName: 'Yapıştırılan tablo' },
                  {
                    onSuccess: () => {
                      setPasted('')
                      setPasteOpen(false)
                    },
                  },
                )
              }
            >
              Kaydet
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {dialog}
    </div>
  )
}

function Summary({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <Card className="flex-row items-center gap-3 p-4">
      <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary">
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-lg font-semibold tabular-nums">{value}</p>
      </div>
    </Card>
  )
}

function PersonCard({ group, index, headers, hasAmount, dayLabel }: { group: PersonGroup; index: number; headers: string[]; hasAmount: boolean; dayLabel: string }) {
  // Personel sütunu başlıkta zaten yazıyor, tabloda tekrarlanmaz
  const cols = detectColumns(headers)
  const shown = headers.map((h, i) => ({ h, i })).filter((c) => c.i !== cols.person)
  return (
    <Card className="gap-0 overflow-hidden py-0 shadow-md">
      <div className="flex flex-wrap items-center gap-3 border-b bg-gradient-to-r from-primary/12 to-transparent px-4 py-3">
        <span className="grid size-8 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{index}</span>
        <div className="min-w-0">
          <p className="font-semibold">{group.name}</p>
          <p className="text-xs text-muted-foreground">
            {group.rows.length} işlem{group.plates.length ? ` · ${group.plates.join(', ')}` : ''}
          </p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          {hasAmount && <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary tabular-nums">{money(group.total)}</span>}
          <ExportMenu<PersonGroup['rows'][number]>
            title={`Edenred — ${group.name} — ${dayLabel}`}
            filename={`edenred-${group.name}-${dayLabel}`}
            rows={group.rows}
            triggerSize="sm"
            columns={headers.map((h, i) => ({ header: h, value: (r) => cellDisplay(r.cells[i] ?? '', i === cols.date) }))}
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className={cn('w-full border-separate border-spacing-0', GRID)}>
          <thead>
            <tr>
              <th className="w-10 text-center!">#</th>
              {shown.map((c) => (
                <th key={c.i} className={cn(c.i === cols.amount && 'text-right!')}>
                  {c.h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {group.rows.map((r, ri) => (
              <tr key={ri} className="hover:bg-muted/40">
                <td className="text-center text-muted-foreground tabular-nums">{ri + 1}</td>
                {shown.map((c) => (
                  <td key={c.i} className={cn('whitespace-nowrap', c.i === cols.amount && 'text-right font-semibold tabular-nums')}>
                    {cellDisplay(r.cells[c.i] ?? '', c.i === cols.date)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
