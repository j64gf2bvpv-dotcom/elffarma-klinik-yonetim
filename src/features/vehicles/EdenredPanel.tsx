import * as React from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { format } from 'date-fns'
import { Archive, CheckCircle2, FileSpreadsheet, FileText, IdCard, Pencil, Phone, Trash2, Upload, Printer, Users, Wallet, X, XCircle } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ExportMenu } from '@/components/ExportMenu'
import { printRows } from '@/lib/exportData'
import { useAppSetting, useSaveAppSetting } from '@/features/appSettings/hooks'
import { useConfirmDialog } from '@/hooks/useConfirmDialog'
import { readWorkbookMatrices } from '@/features/stock/owedListImport'
import { useDeleteVehicle, useUpdateVehicle, useVehicles } from '@/features/vehicles/hooks'
import { VehicleDialog } from '@/features/vehicles/VehicleDialog'
import { createVehicle, vehicleUserName, type VehicleWithRelations } from '@/features/vehicles/api'
import { fetchPersonnelDocuments } from '@/features/personnel/api'
import { getDocumentUrl, isPdfPath, openDocument } from '@/lib/documentAttachments'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { usePersonnel } from '@/features/personnel/hooks'
import { personOfName } from '@/features/personnel/vehicleLink'
import { PersonPhoto } from '@/features/personnel/PersonPhoto'
import {
  cellDate,
  cellDisplay,
  createEdenredStatement,
  deleteEdenredStatement,
  detectColumns,
  extractTable,
  fetchEdenredStatements,
  formatPlate,
  trNumber,
} from '@/features/vehicles/edenred'
import type { EdenredStatement, Personnel } from '@/types/database'
import { cn, getErrorMessage } from '@/lib/utils'

/** Firma adı — Araçlar'daki kiralama firması, " — açıklama" kısmı atılır */
const firmLabel = (f: string | null | undefined) => (f?.trim() ? f.trim().toLocaleUpperCase('tr-TR').replace(/ — .*$/, '') : '')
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
 * yüklenir; (tablo yapıştırma kaldırıldı, 2026-12-01: "excelden örnek dosya yükle olsun") satırlar personel personel ayrılıp alt alta ayrı tablolar hâlinde gösterilir.
 */
export function EdenredPanel() {
  const qc = useQueryClient()
  const { confirm, dialog } = useConfirmDialog()
  const deleteVehicleMutation = useDeleteVehicle()
  // İsme, plakaya ve işlem tarihine göre filtre (kullanıcı isteği, 2026-12-01)
  const [fName, setFName] = React.useState('')
  const [fPlate, setFPlate] = React.useState('')
  const [fFrom, setFFrom] = React.useState('')
  const [fTo, setFTo] = React.useState('')
  const filtered = !!(fName || fPlate || fFrom || fTo)
  const fileRef = React.useRef<HTMLInputElement>(null)
  const { data: vehicles = [] } = useVehicles()
  // Her yükleme öncekilere eklenir, hepsi tek listede (kullanıcı isteği, 2026-12-01: "her eklediğim diğerine eklensin,
  // devamı olsun, öncekini silmesin"); aynı işlem (aynı hücreler) ikinci kez eklenmez
  const { data: statements = [], isLoading } = useQuery({
    queryKey: ['edenred'],
    queryFn: () => fetchEdenredStatements(),
  })

  const save = useMutation({
    mutationFn: async ({ matrices, fileName }: { matrices: unknown[][][]; fileName: string }) => {
      const rowKey = (cells: (string | number)[]) => JSON.stringify(cells.map((c) => String(c ?? '').trim()))
      const seen = new Set(statements.flatMap((st) => st.rows.map(rowKey)))
      let saved = 0
      let dup = 0
      let found = 0
      for (const m of matrices) {
        const t = extractTable(m)
        if (!t || !t.rows.length) continue
        found += t.rows.length
        const fresh = t.rows.filter((r) => {
          const k = rowKey(r)
          if (seen.has(k)) return false
          seen.add(k)
          return true
        })
        dup += t.rows.length - fresh.length
        if (!fresh.length) continue
        await createEdenredStatement({ statement_date: format(new Date(), 'yyyy-MM-dd'), file_name: fileName, headers: t.headers, rows: fresh })
        saved += fresh.length
      }
      return { saved, dup, found }
    },
    onSuccess: ({ saved, dup, found }) => {
      void qc.invalidateQueries({ queryKey: ['edenred'] })
      if (!found) toast.error('Tabloda satır bulunamadı')
      else if (!saved) toast.info(`Yeni işlem yok — ${dup} satırın hepsi zaten listede`)
      else toast.success(`${saved} yeni işlem eklendi${dup ? ` · ${dup} satır zaten vardı, tekrar eklenmedi` : ''}`)
    },
    onError: (e) => toast.error(`Kaydedilemedi: ${getErrorMessage(e)}`),
  })

  const [archiveOpen, setArchiveOpen] = React.useState(false)
  const askDelete = async (st: EdenredStatement) => {
    if (await confirm(`${st.file_name ?? 'Yüklenen tablo'} (${st.rows.length} satır) ve işlemleri listeden silinsin mi?`)) remove.mutate(st.id)
  }
  const remove = useMutation({
    mutationFn: (id: string) => deleteEdenredStatement(id),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['edenred'] }),
  })

  async function onFile(file: File) {
    try {
      const sheets = await readWorkbookMatrices(file)
      save.mutate({ matrices: sheets.map((s) => s.rows), fileName: file.name })
    } catch (e) {
      toast.error(`Excel okunamadı: ${getErrorMessage(e)}`)
    }
  }

  // Personel Özlük Dosyası'ndaki tam ad (araçta çoğu zaman yalnız "Duygu" yazar) — yalnız yöneticiye açık, değilse araçtaki ad
  const { data: people = [] } = usePersonnel()
  const updateVehicleMut = useUpdateVehicle()
  const plateUser = React.useMemo(() => {
    const exact = new Map<string, PlateInfo>()
    const tail = new Map<string, PlateInfo[]>()
    for (const v of vehicles) {
      if (!v.plate_number) continue
      const user = vehicleUserName(v)
      const person = user ? personOfName(user, people) : undefined
      const info: PlateInfo = { name: person?.full_name || user || formatPlate(v.plate_number), vehicle: v, person }
      const k = plateKey(v.plate_number)
      exact.set(k, info)
      // İl kodu farklı yazılmışsa ("06 EYN 355" ↔ "34 EYN 355") harf + rakam kısmı tek araçla eşleşiyorsa o
      const t = k.replace(/^\d{2}/, '')
      tail.set(t, [...(tail.get(t) ?? []), info])
    }
    const info = (plate: string): PlateInfo | undefined => {
      const k = plateKey(plate)
      const hit = exact.get(k)
      if (hit) return hit
      const t = tail.get(k.replace(/^\d{2}/, ''))
      return t && t.length === 1 ? t[0] : undefined
    }
    return { info, get: (plate: string) => info(plate)?.name }
  }, [vehicles, people])

  // Plakaya tıklayınca aracı kullanan kişinin ehliyeti açılır (kullanıcı isteği, 2026-12-01)
  // Plakanın yanındaki "Ruhsat" düğmesi aracın ruhsat fotoğrafını açar (kullanıcı isteği, 2026-12-01)
  const [license, setLicense] = React.useState<DocView | null>(null)
  const openLicense = (plate: string) => setLicense({ plate, info: plateUser.info(plate), kind: 'ehliyet' })
  const openRuhsat = (plate: string) => setLicense({ plate, info: plateUser.info(plate), kind: 'ruhsat' })

  // Araçlar'da kaydı olmayan plakayı bir personele bağlar: Araçlar listesine o kişinin aracı olarak eklenir
  const assign = useMutation({
    mutationFn: ({ plate, person }: { plate: string; person: Personnel }) =>
      createVehicle({
        brand_model: 'Model girilmedi',
        year: null,
        plate_number: formatPlate(plate),
        registration_info: null,
        vendor_company: null,
        sales_rep_id: null,
        driver_name: person.full_name,
        monthly_rental_price: null,
        maintenance_date: null,
        has_utts: true,
        notes: 'Edenred dökümünden eklendi',
      }),
    onSuccess: (_d, { plate, person }) => {
      void qc.invalidateQueries({ queryKey: ['vehicles'] })
      toast.success(`${formatPlate(plate)} → ${person.full_name} (Araçlar'a eklendi)`)
    },
    onError: (e) => toast.error(`Eklenemedi: ${getErrorMessage(e)}`),
  })

  // Bütün dökümlerin satırları personele göre gruplanır
  const { groups, headers, hasDate, allNames, allPlates } = React.useMemo(() => {
    const map = new Map<string, PersonGroup>()
    let headers: string[] = []
    let hasDate = false
    const names = new Set<string>()
    const plates = new Set<string>()
    for (const s of statements) {
      const cols = detectColumns(s.headers)
      if (!headers.length) headers = s.headers
      if (cols.date >= 0) hasDate = true
      for (const cells of s.rows) {
        const plate = cols.plate >= 0 && String(cells[cols.plate] ?? '').trim() ? formatPlate(cells[cols.plate]) : ''
        const name =
          (cols.person >= 0 && String(cells[cols.person] ?? '').trim()) ||
          (plate && plateUser.get(plateKey(plate))) ||
          plate ||
          (cols.card >= 0 && String(cells[cols.card] ?? '').trim()) ||
          'Personel belirtilmemiş'
        names.add(name)
        if (plate) plates.add(plate)
        if (fName && name !== fName) continue
        if (fPlate && plate !== fPlate) continue
        if ((fFrom || fTo) && cols.date >= 0) {
          const d = cellDate(cells[cols.date])
          if (!d || (fFrom && d < fFrom) || (fTo && d > fTo)) continue
        }
        const key = name.toLocaleUpperCase('tr-TR')
        const g = map.get(key) ?? { name, plates: [], rows: [], total: 0 }
        if (plate && !g.plates.includes(plate)) g.plates.push(plate)
        g.rows.push({ statement: s, cells })
        g.total += cols.amount >= 0 ? (trNumber(cells[cols.amount]) ?? 0) : 0
        map.set(key, g)
      }
    }
    const groups = [...map.values()].sort((a, b) => a.name.localeCompare(b.name, 'tr'))
    const byTr = (a: string, b: string) => a.localeCompare(b, 'tr')
    return { groups, headers, hasDate, allNames: [...names].sort(byTr), allPlates: [...plates].sort(byTr) }
  }, [statements, plateUser, fName, fPlate, fFrom, fTo])

  // Süzülen bütün satırlar tek liste — Excel / PDF / PNG çıktısı (kullanıcı isteği, 2026-12-01)
  // Her kişinin altında toplam tutar, en sonda genel toplam (2026-12-01; litre yazılmaz — kullanıcı isteği)
  const { rows: exportRows, columns: exportCols } = React.useMemo(() => buildExport(groups, headers, true), [groups, headers])
  const exportTitle = ['Edenred Akaryakıt', fName, fPlate, fFrom || fTo ? `${fFrom ? fFrom.split('-').reverse().join('.') : '…'} – ${fTo ? fTo.split('-').reverse().join('.') : '…'}` : '']
    .filter(Boolean)
    .join(' — ')

  // Firma başına araç (plaka) sayısı — Araçlar › Firma; kayıtlı olmayan plakalar "Araç kaydı yok"
  // Araçlar listesinde olup bu dökümde hiç işlemi görünmeyen araçlar
  const idleVehicles = React.useMemo(() => {
    const seen = new Set(groups.flatMap((g) => g.plates.map((p) => plateKey(p))))
    return vehicles.filter((v) => v.plate_number && !seen.has(plateKey(v.plate_number)) && !seen.has(plateKey(formatPlate(v.plate_number))))
  }, [groups, vehicles])
  const idleName = (v: VehicleWithRelations) => {
    const user = vehicleUserName(v)
    return (user && personOfName(user, people)?.full_name) || user || '—'
  }
  // Dökümde işlemi olmayan araçların kişileri de boş kartla gösterilir (kullanıcı isteği, 2026-12-01: Atınç ŞENAY — Anaklıoğlu,
  // Hikmet Vergül ER — Zeplin); isim / plaka filtresine uyar
  const shownGroups: PersonGroup[] = [
    ...groups,
    ...idleVehicles
      .map((v) => ({ name: idleName(v), plates: [formatPlate(v.plate_number)], rows: [], total: 0 }))
      .filter((g) => (!fName || g.name === fName) && (!fPlate || g.plates[0] === fPlate)),
  ]
  // Bütün dökümde her satırda aynı olan sütunlar (Cihaz Tipi, Yakıt Tipi) hiçbir kartta gösterilmez; uzun yazılı
  // sütunlar (istasyon) kalan genişliği paylaşır — tablo kaydırmasız sayfaya tam sığar (kullanıcı isteği, 2026-12-01)
  const { globalConstant, wideCols } = React.useMemo(() => {
    const c = detectColumns(headers)
    const all = groups.flatMap((g) => g.rows.map((r) => r.cells))
    const keep = new Set([c.plate, c.amount, c.date])
    const constantSet = new Set<number>()
    const wide = new Set<number>()
    headers.forEach((_, i) => {
      if (keep.has(i) || !all.length) return
      const first = String(all[0][i] ?? '')
      if (first.trim() && all.every((r) => String(r[i] ?? '') === first)) constantSet.add(i)
      else if (all.some((r) => String(r[i] ?? '').length > 22)) wide.add(i)
    })
    return { globalConstant: constantSet, wideCols: wide }
  }, [groups, headers])
  const hasAmount = statements.some((s) => detectColumns(s.headers).amount >= 0)
  const grandTotal = groups.reduce((a, g) => a + g.total, 0)
  const dayLabel = format(new Date(), 'dd.MM.yyyy')

  return (
    <div className="space-y-4">
      <Card className="flex-row flex-wrap items-end gap-3 p-4">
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
          <Upload /> Excel'den yükle
        </Button>
        {/* Burada yalnız en son yüklenen Excel; öncekiler "Arşiv"de saklanır (kullanıcı isteği, 2026-12-01) */}
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {statements.length > 0 && <FileChip st={statements[statements.length - 1]} onDelete={askDelete} latest />}
          {statements.length > 1 && (
            <Button variant="outline" size="sm" onClick={() => setArchiveOpen(true)}>
              <Archive /> Arşiv ({statements.length - 1})
            </Button>
          )}
        </div>
        <Dialog open={archiveOpen} onOpenChange={setArchiveOpen}>
          <DialogContent className="sm:max-w-xl">
            <DialogHeader>
              <DialogTitle>Edenred arşivi</DialogTitle>
              <DialogDescription>Daha önce yüklenen Excel dosyaları — işlemleri listede kalmaya devam eder.</DialogDescription>
            </DialogHeader>
            <div className="grid max-h-[60vh] gap-2 overflow-y-auto">
              {statements
                .slice(0, -1)
                .reverse()
                .map((st) => (
                  <FileChip key={st.id} st={st} onDelete={askDelete} />
                ))}
            </div>
          </DialogContent>
        </Dialog>
      </Card>

      {statements.length > 0 && (
        <Card className="flex-row flex-wrap items-end gap-3 p-4">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-muted-foreground">İsim</label>
            <select value={fName} onChange={(e) => setFName(e.target.value)} className="h-9 w-56 rounded-md border bg-background px-2 text-sm">
              <option value="">Tümü</option>
              {allNames.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="block text-xs font-medium text-muted-foreground">Plaka</label>
            <select value={fPlate} onChange={(e) => setFPlate(e.target.value)} className="h-9 w-36 rounded-md border bg-background px-2 text-sm">
              <option value="">Tümü</option>
              {allPlates.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          {hasDate && (
            <>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-muted-foreground">İşlem tarihi — başlangıç</label>
                <Input type="date" value={fFrom} onChange={(e) => setFFrom(e.target.value)} className="w-44" />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-muted-foreground">Bitiş</label>
                <Input type="date" value={fTo} onChange={(e) => setFTo(e.target.value)} className="w-44" />
              </div>
            </>
          )}
          {filtered && (
            <Button
              variant="ghost"
              onClick={() => {
                setFName('')
                setFPlate('')
                setFFrom('')
                setFTo('')
              }}
            >
              <X /> Filtreyi temizle
            </Button>
          )}
          <div className="ml-auto flex flex-wrap gap-2">
            {/* Ayrı "Yazdır" düğmesi (kullanıcı isteği, 2026-12-01: "yazdır kısmı da olsun") — herkes, kişi altı toplamlarla */}
            <Button variant="outline" onClick={() => (exportRows.length ? printRows(exportTitle, exportCols, exportRows) : toast.error('Yazdırılacak veri yok'))}>
              <Printer /> Yazdır
            </Button>
            <ExportMenu<(typeof exportRows)[number]>
              title={exportTitle}
              filename={`edenred-akaryakit${fName ? `-${fName}` : ''}${fPlate ? `-${fPlate.replace(/\s/g, '')}` : ''}`}
              rows={exportRows}
              columns={exportCols}
              triggerLabel="Çıktı al (Excel / PDF / PNG)"
            />
          </div>
        </Card>
      )}

      {/* Dökümler silinse de Personel ve Araçlar tablosu kalır — araç kayıtlarından gelir (kullanıcı isteği, 2026-12-25:
          "sil yaptığımda sadece raporlar silinmeli, personel, araç, plaka, firma silinmesin") */}
      {(statements.length > 0 || vehicles.length > 0) && (
        <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {/* Kartlarda kim hangi plakayı kullanıyor, hangi firmadan kaç araç (kullanıcı isteği, 2026-12-01) */}
          {/* Personel kartı tablo düzeninde, kayıtsız araçlar (kişisi tanımlı olmayan plakalar) gösterilmez
              (kullanıcı isteği, 2026-12-25: "daha anlaşılır, profesyonel, tablo gibi olsun; kayıtsız araçları sil") */}
          {(() => {
            // Personel + Firma kartları tek tabloda (kullanıcı isteği, 2026-12-25: "bu ikisi birleşik olsun, araç firmalarını
            // araç kısmının başına koy") — Personel · Firma · Araç · Plaka
            const people = groups.filter((g) => !(g.plates.length === 1 && g.name === g.plates[0]))
            const rows = [
              ...people.map((g) => {
                const vs = g.plates.map((p) => plateUser.info(p)?.vehicle)
                return {
                  key: g.name,
                  name: g.name,
                  firm: [...new Set(vs.map((v) => firmLabel(v?.vendor_company)).filter(Boolean))].join(', '),
                  car: vs.map((v) => v?.brand_model?.trim()).filter(Boolean).join(', '),
                  year: vs.map((v) => v?.year).filter(Boolean).join(', '),
                  plate: g.plates.join(', '),
                  vehicle: vs.find(Boolean),
                  idle: false,
                }
              }),
              ...idleVehicles.map((v) => ({
                key: v.id,
                name: idleName(v),
                firm: firmLabel(v.vendor_company),
                car: v.brand_model?.trim() ?? '',
                year: v.year ? String(v.year) : '',
                plate: formatPlate(v.plate_number),
                vehicle: v as VehicleWithRelations | undefined,
                idle: true,
              })),
            ]
            const firmCount = new Set(rows.flatMap((r) => r.firm.split(', ')).filter(Boolean)).size
            const carCount = rows.reduce((a, r) => a + r.plate.split(', ').filter(Boolean).length, 0)
            return (
              <Summary
                icon={Users}
                label="Personel ve Araçlar"
                value={`${rows.length} personel · ${firmCount} firma · ${carCount} araç`}
                bare
                className="col-span-full"
              >
                <table className="w-full border-collapse text-sm [&_td]:whitespace-nowrap [&_td:not(:first-child)]:border-l [&_td:not(:first-child)]:border-border/60 [&_th:not(:first-child)]:border-l [&_th:not(:first-child)]:border-border/60">
                  <thead>
                    <tr className="border-b text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                      <th className="py-1.5 pr-2 text-left font-semibold">Personel</th>
                      <th className="px-2 py-1.5 text-left font-semibold">Firma</th>
                      <th className="px-2 py-1.5 text-left font-semibold">Araç</th>
                      <th className="px-2 py-1.5 text-center font-semibold">Model Yılı</th>
                      <th className="px-2 py-1.5 text-right font-semibold">Plaka</th>
                      <th className="w-20 py-1.5 pl-2 text-right font-semibold">İşlem</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr
                        key={r.key}
                        className="border-b border-border/60 font-semibold text-foreground last:border-b-0"
                        title={r.idle ? 'Bu dökümde işlemi yok' : undefined}
                      >
                        <td className="py-1.5 pr-2">{r.name}</td>
                        <td className="px-2 py-1.5">{r.firm || '–'}</td>
                        <td className="px-2 py-1.5">{r.car || '–'}</td>
                        <td className="px-2 py-1.5 text-center tabular-nums">{r.year || '–'}</td>
                        <td className="px-2 py-1.5 text-right font-mono">{r.plate}</td>
                        {/* Satır satır düzenle / sil — aracın kaydı (kullanıcı isteği, 2026-12-25) */}
                        <td className="py-0.5 pl-2 text-right">
                          {r.vehicle ? (
                            <div className="flex justify-end gap-0.5">
                              <VehicleDialog
                                vehicle={r.vehicle}
                                trigger={
                                  <Button variant="ghost" size="icon" className="size-7" title="Düzenle">
                                    <Pencil className="size-3.5" />
                                  </Button>
                                }
                              />
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-7 text-destructive hover:text-destructive"
                                title="Sil"
                                disabled={deleteVehicleMutation.isPending}
                                onClick={async () => {
                                  const v = r.vehicle!
                                  if (await confirm(`${r.name} — ${formatPlate(v.plate_number)} aracı silinsin mi? (Edenred dökümündeki işlemler silinmez)`))
                                    deleteVehicleMutation.mutate(v.id)
                                }}
                              >
                                <Trash2 className="size-3.5" />
                              </Button>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">–</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Summary>
            )
          })()}
          {hasAmount && (
            <Summary icon={Wallet} label="Toplam tutar" value={money(grandTotal)}>
              {groups.map((g) => (
                <li key={g.name} className="flex justify-between gap-2">
                  <span className="truncate">{g.plates.join(', ') || g.name}</span>
                  <span className="shrink-0 tabular-nums">{money(g.total)}</span>
                </li>
              ))}
            </Summary>
          )}
        </div>
      )}

      {isLoading ? (
        <p className="py-10 text-center text-sm text-muted-foreground">Yükleniyor…</p>
      ) : statements.length === 0 ? (
        <Card className="items-center gap-2 py-14 text-center">
          <FileSpreadsheet className="size-10 text-muted-foreground/60" />
          <p className="font-medium">Henüz Edenred dökümü yüklenmedi</p>
          <p className="max-w-md text-sm text-muted-foreground">
            Edenred'den aldığınız Excel dosyasını yükleyin; satırlar personel personel ayrılıp alt alta
            gösterilir.
          </p>
        </Card>
      ) : shownGroups.length === 0 ? (
        <Card className="items-center py-10 text-center text-sm text-muted-foreground">Filtreye uyan işlem yok</Card>
      ) : (
        <div className="space-y-4">
        {shownGroups.map((g, gi) => (
          <PersonCard
            key={g.name}
            group={g}
            index={gi + 1}
            headers={headers}
            hasAmount={hasAmount}
            dayLabel={dayLabel}
            onPlate={openLicense}
            onRuhsat={openRuhsat}
            hasRuhsat={(p) => !!plateUser.info(p)?.vehicle.registration_image_path}
            vendorOf={(p) => plateUser.info(p)?.vehicle.vendor_company?.trim().toLocaleUpperCase('tr-TR') || undefined}
            vehicleOf={(p) => plateUser.info(p)?.vehicle}
            toggleUtts={(v) => updateVehicleMut.mutate({ id: v.id, input: { has_utts: !v.has_utts } })}
            people={people}
            onAssign={(plate, person) => assign.mutate({ plate, person })}
            globalConstant={globalConstant}
            wideCols={wideCols}
          />
        ))}
        </div>
      )}

      <LicenseDialog value={license} onClose={() => setLicense(null)} />
      {dialog}
    </div>
  )
}

/** Araç kiralama firmalarının yetkili kişi / telefon bilgisi — app_settings'te firma adına göre tutulur */
type VendorContacts = Record<string, { name: string; phone: string }>
const VENDOR_CONTACTS_KEY = 'vehicle_vendor_contacts'

function VendorBlock({ vendor }: { vendor: string }) {
  const { data: contacts } = useAppSetting<VendorContacts>(VENDOR_CONTACTS_KEY)
  const save = useSaveAppSetting<VendorContacts>(VENDOR_CONTACTS_KEY)
  const contact = contacts?.[vendor]
  const [open, setOpen] = React.useState(false)
  const [name, setName] = React.useState('')
  const [phone, setPhone] = React.useState('')
  const edit = () => {
    setName(contact?.name ?? '')
    setPhone(contact?.phone ?? '')
    setOpen(true)
  }
  return (
    // Kısa ve tek satır: "ANAKLIOĞLU · Uğur Bey · 0532 …" (kullanıcı isteği, 2026-12-01: "uzun uzun yazmasın")
    <span className="flex flex-wrap items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
      <b className="text-foreground">{vendor}</b>
      <span className="flex items-center gap-1.5">
        <span>·</span>
        <Phone className="size-3 text-primary" />
        {contact?.phone ? (
          <span className="text-foreground">
            {contact.name ? `${contact.name} · ` : ''}
            <b className="tabular-nums">{contact.phone}</b>
          </span>
        ) : (
          <span className="italic">Yetkili numarası girilmedi</span>
        )}
        <button type="button" title="Yetkili kişi ve telefonu düzenle" onClick={edit} className="rounded p-0.5 hover:bg-background hover:text-primary">
          <Pencil className="size-3" />
        </button>
      </span>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Firma yetkilisi</DialogTitle>
            <DialogDescription>{vendor}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-muted-foreground">Yetkili adı soyadı</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="ör. Ahmet Yılmaz" />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-muted-foreground">Telefon</label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="ör. 0532 123 45 67" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Vazgeç
            </Button>
            <Button
              onClick={() => {
                const next = { ...(contacts ?? {}) }
                if (name.trim() || phone.trim()) next[vendor] = { name: name.trim(), phone: phone.trim() }
                else delete next[vendor]
                save.mutate(next, { onSuccess: () => setOpen(false) })
              }}
              disabled={save.isPending}
            >
              Kaydet
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </span>
  )
}

interface ExRow {
  name: string
  cells?: (string | number)[]
  total?: { label: string; amount: number; count: number }
}

/**
 * Dışa aktarma satırları: kişinin işlemleri, altında "TOPLAM" satırı (işlem sayısı + tutar); birden fazla kişi varsa
 * en sonda "GENEL TOPLAM".
 */
function buildExport(groups: PersonGroup[], headers: string[], withPerson: boolean) {
  const c = detectColumns(headers)
  const rows: ExRow[] = []
  let ga = 0
  let gc = 0
  for (const g of groups) {
    for (const r of g.rows) rows.push({ name: g.name, cells: r.cells })
    rows.push({ name: g.name, total: { label: `TOPLAM — ${g.name}`, amount: g.total, count: g.rows.length } })
    ga += g.total
    gc += g.rows.length
  }
  if (groups.length > 1) rows.push({ name: '', total: { label: 'GENEL TOPLAM', amount: ga, count: gc } })
  const cell = (r: ExRow, i: number): string | number => {
    if (r.total) {
      if (i === c.amount) return money(r.total.amount)
      if (i === (c.plate >= 0 ? c.plate : -1) && !withPerson) return r.total.label
      if (i === c.date) return `${r.total.count} işlem`
      return ''
    }
    const v = r.cells?.[i] ?? ''
    return i === c.plate ? (String(v).trim() ? formatPlate(v) : '') : cellDisplay(v, i === c.date)
  }
  const columns = [
    ...(withPerson ? [{ header: 'Personel', value: (r: ExRow) => (r.total ? r.total.label : r.name) }] : []),
    ...headers
      .map((h, i) => ({ h, i }))
      .filter((x) => x.i !== c.person)
      .map((x) => ({ header: x.h, value: (r: ExRow) => cell(r, x.i) })),
  ]
  return { rows, columns }
}

interface DocView {
  plate: string
  info?: PlateInfo
  kind: 'ehliyet' | 'ruhsat'
}

interface PlateInfo {
  name: string
  vehicle: VehicleWithRelations
  person?: Personnel
}

/** Aracı kullanan kişinin ehliyeti: önce Araçlar'daki ön/arka yüz, yoksa Personel Özlük Dosyası'ndaki ehliyet evrakı */
function LicenseDialog({ value, onClose }: { value: DocView | null; onClose: () => void }) {
  const info = value?.info
  const ruhsat = value?.kind === 'ruhsat'
  const docName = ruhsat ? 'Ruhsat' : 'Ehliyet'
  const { data: urls, isLoading } = useQuery({
    queryKey: ['edenred_doc', value?.kind, info?.vehicle.id, info?.person?.id],
    enabled: !!info,
    queryFn: async () => {
      if (ruhsat) {
        const p = info!.vehicle.registration_image_path
        return p ? [{ path: p, url: await getDocumentUrl(p) }] : []
      }
      let paths = [info!.vehicle.license_front_path, info!.vehicle.license_back_path].filter((p): p is string => !!p)
      if (!paths.length && info!.person) {
        const docs = await fetchPersonnelDocuments(info!.person.id)
        paths = docs.filter((d) => d.doc_type === 'ehliyet').flatMap((d) => d.attachment_paths)
      }
      return Promise.all(paths.map(async (path) => ({ path, url: await getDocumentUrl(path) })))
    },
  })
  return (
    <Dialog open={!!value} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>
            {docName} — {info?.name ?? 'Araç kaydı bulunamadı'} · {value?.plate}
          </DialogTitle>
          <DialogDescription>
            {info ? `${info.vehicle.brand_model}${!ruhsat && info.person?.license_class ? ` · Ehliyet sınıfı ${info.person.license_class}` : ''}` : "Bu plaka Araçlar'da kayıtlı değil; kartın başlığındaki \"Kişiye ata\" ile bağlayın."}
          </DialogDescription>
        </DialogHeader>
        {info &&
          (isLoading ? (
            <p className="py-10 text-center text-sm text-muted-foreground">Yükleniyor…</p>
          ) : !urls?.length ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              {ruhsat ? "Bu aracın ruhsat fotoğrafı yüklenmemiş (Araçlar › Ruhsat Tara ile eklenebilir)." : 'Bu kişinin ehliyet fotoğrafı yüklenmemiş (Araçlar › Ehliyet sütunundan eklenebilir).'}
            </p>
          ) : (
            <div className={cn('grid gap-3', urls.length > 1 && 'sm:grid-cols-2')}>
              {urls.map((u, i) =>
                isPdfPath(u.path) ? (
                  <Button key={u.path} variant="outline" className="h-40" onClick={() => void openDocument(u.path, `${docName} ${info.name}`)}>
                    <FileText /> {docName} PDF'ini aç
                  </Button>
                ) : (
                  <button
                    key={u.path}
                    type="button"
                    title="Büyük aç"
                    onClick={() => void openDocument(u.path, `${docName} ${info.name} ${i + 1}`)}
                    className="overflow-hidden rounded-lg border bg-muted/40"
                  >
                    <img src={u.url} alt={ruhsat ? 'Ruhsat' : `Ehliyet ${i === 0 ? 'ön' : 'arka'} yüz`} className="max-h-[70vh] w-full object-contain" />
                  </button>
                ),
              )}
            </div>
          ))}
      </DialogContent>
    </Dialog>
  )
}

function FileChip({ st, onDelete, latest }: { st: EdenredStatement; onDelete: (st: EdenredStatement) => void; latest?: boolean }) {
  return (
    <span className="flex items-center gap-1.5 rounded-full border bg-muted/40 py-0.5 pr-1 pl-3 text-xs">
      <FileSpreadsheet className="size-3.5 text-success" />
      {latest && <b className="text-primary">Son yüklenen:</b>}
      {st.file_name ?? 'Yüklenen tablo'} · {st.rows.length} satır
      <span className="text-muted-foreground">· {format(new Date(st.created_at), 'dd.MM.yyyy HH:mm')}</span>
      <Button variant="ghost" size="icon" className="size-6" title="Bu dökümü sil" onClick={() => onDelete(st)}>
        <Trash2 className="size-3 text-destructive" />
      </Button>
    </span>
  )
}

function Summary({ icon: Icon, label, value, children, bare, className }: { icon: React.ElementType; label: string; value: string; children?: React.ReactNode; bare?: boolean; className?: string }) {
  return (
    <Card className={cn('gap-2 p-4', className)}>
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-lg font-semibold tabular-nums">{value}</p>
        </div>
      </div>
      {children && (bare ? <div className="border-t pt-1">{children}</div> : <ul className="space-y-1 border-t pt-2 text-xs text-muted-foreground">{children}</ul>)}
    </Card>
  )
}

function PersonCard({
  group,
  index,
  headers,
  hasAmount,
  dayLabel,
  onPlate,
  onRuhsat,
  hasRuhsat,
  vendorOf,
  vehicleOf,
  toggleUtts,
  people,
  globalConstant,
  wideCols,
  onAssign,
}: {
  group: PersonGroup
  index: number
  headers: string[]
  hasAmount: boolean
  dayLabel: string
  onPlate: (plate: string) => void
  onRuhsat: (plate: string) => void
  hasRuhsat: (plate: string) => boolean
  /** Aracın kiralandığı firma (Araçlar › Firma) */
  vendorOf: (plate: string) => string | undefined
  vehicleOf: (plate: string) => VehicleWithRelations | undefined
  toggleUtts: (v: VehicleWithRelations) => void
  people: Personnel[]
  globalConstant: Set<number>
  wideCols: Set<number>
  onAssign: (plate: string, person: Personnel) => void
}) {
  // Personel sütunu başlıkta zaten yazıyor, tabloda tekrarlanmaz
  const cols = detectColumns(headers)
  // Satırlarda yalnız boşluklu plaka; kişinin adı kartın başlığında (kullanıcı isteği, 2026-12-01: "sadece plaka yazsın")
  const plateText = (v: unknown) => (String(v ?? '').trim() ? formatPlate(v) : '')
  const show = (v: string | number, i: number) => (i === cols.plate ? plateText(v) : cellDisplay(v, i === cols.date))
  const nameIsPlate = group.plates.length === 1 && group.name === group.plates[0]
  // Her satırda aynı olan sütunlar (ör. Cihaz Tipi "Taşıt Tanıma Birimi (UTTS)", Yakıt Tipi "KURŞUNSUZ") tabloda tekrar
  // edilmez, başlıkta bir kez yazılır — tablo genişler, yazılar sıkışmaz (kullanıcı isteği, 2026-12-01). Dışa aktarmada hepsi var.
  const constant = new Set(
    group.rows.length > 1
      ? headers
          .map((_, i) => i)
          .filter((i) => i !== cols.plate && i !== cols.amount && i !== cols.date && String(group.rows[0].cells[i] ?? '').trim() && group.rows.every((r) => String(r.cells[i] ?? '') === String(group.rows[0].cells[i] ?? '')))
      : [],
  )
  const shown = headers.map((h, i) => ({ h, i })).filter((c) => c.i !== cols.person && !constant.has(c.i) && !globalConstant.has(c.i))
  // Sabit sütun genişlikleri; uzun yazılı sütun kalan yeri alır ve kelime kelime alt satıra geçer
  const colWidth = (i: number) =>
    wideCols.has(i) ? '' : i === cols.plate ? 'w-24 xl:w-28' : i === cols.date ? 'w-28 xl:w-40' : i === cols.amount ? 'w-24' : 'hidden xl:table-column xl:w-24'
  // Dar pencerede önemi az sütunlar (Birim Fiyat, Miktar) gizlenir; Excel / PDF çıktısında hepsi var
  const minor = (i: number) => !wideCols.has(i) && i !== cols.plate && i !== cols.date && i !== cols.amount
  const personExport = buildExport([group], headers, false)
  const personPhoto = people.find((x) => x.full_name === group.name)
  return (
    <Card className="gap-0 overflow-hidden py-0 shadow-md">
      {/* Numara rozeti ismin hemen yanında sabit; uzun firma bilgisi kendi içinde alt satıra geçer (kullanıcı isteği, 2026-12-01) */}
      <div className="flex items-start gap-3 border-b bg-gradient-to-r from-primary/12 to-transparent px-4 py-3">
        <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{index}</span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-2 font-semibold">
            {/* Personel Özlük Dosyası'ndaki fotoğraf (kullanıcı isteği, 2026-12-01) */}
            {!nameIsPlate && personPhoto && <PersonPhoto path={personPhoto.photo_path} className="size-10 rounded-full shadow-sm ring-2 ring-background" />}
            {nameIsPlate ? <span className="text-muted-foreground">Araç kaydı bulunamadı</span> : group.name}
            {group.plates.map((p) => (
              <React.Fragment key={p}>
                <button
                  type="button"
                  title="Ehliyeti aç"
                  onClick={() => onPlate(p)}
                  className="rounded-md border border-foreground/20 bg-background px-2 py-0.5 font-mono text-sm tracking-wider hover:border-primary hover:text-primary"
                >
                  {p}
                </button>
                {hasRuhsat(p) && (
                  <Button variant="outline" size="sm" className="h-7 gap-1 px-2 text-xs font-medium" title="Aracın ruhsatını aç" onClick={() => onRuhsat(p)}>
                    <IdCard className="size-3.5" /> Ruhsat
                  </Button>
                )}
                {/* Ruhsat (belge) seri numarası, Ruhsat düğmesinin yanında (kullanıcı isteği, 2026-12-02) */}
                {vehicleOf(p) && (
                  <span className="rounded-md border border-dashed px-2 py-0.5 text-xs font-medium text-muted-foreground" title="Ruhsat belge seri no">
                    Ruhsat No:{' '}
                    {vehicleOf(p)!.document_serial ? (
                      <b className="font-mono text-foreground">{vehicleOf(p)!.document_serial}</b>
                    ) : (
                      <span className="italic">girilmedi</span>
                    )}
                  </span>
                )}
                {/* Ruhsatın yanında aracın alındığı firma (kullanıcı isteği, 2026-12-01) */}
                {/* Firma adı, altında yetkili kişi ve telefonu (kullanıcı isteği, 2026-12-01: "Google'dan görünmesin, yetkili
                    numarasını firma isminin altına ekle"); kalemle düzenlenir, aynı firmanın bütün araçlarında görünür */}
                {vendorOf(p) && <VendorBlock vendor={vendorOf(p)!} />}
              </React.Fragment>
            ))}
            {nameIsPlate && people.length > 0 && (
              <select
                className="h-8 rounded-md border bg-background px-2 text-sm font-normal"
                value=""
                onChange={(e) => {
                  const person = people.find((x) => x.id === e.target.value)
                  if (person) onAssign(group.plates[0], person)
                }}
              >
                <option value="">Kişiye ata…</option>
                {people.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.full_name}
                  </option>
                ))}
              </select>
            )}
          </p>
          {/* Firma bilgisinin altında yalnız UTTS var / yok — tıklayınca değişir, Araçlar › UTTS ile aynı kayıt
              (kullanıcı isteği, 2026-12-01: "sadece UTTS var ya da yok olarak işaretlensin, sonradan manuel var/yok yapabilelim") */}
          {group.plates.map((p) => {
            const v = vehicleOf(p)
            if (!v) return null
            return (
              <button
                key={p}
                type="button"
                onClick={() => toggleUtts(v)}
                title="Tıklayınca UTTS var / yok değişir"
                className={cn(
                  'mt-1 mr-2 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold',
                  v.has_utts ? 'border-success/30 bg-success/10 text-success' : 'border-destructive/30 bg-destructive/10 text-destructive',
                )}
              >
                {v.has_utts ? <CheckCircle2 className="size-3.5" /> : <XCircle className="size-3.5" />}
                UTTS {v.has_utts ? 'var' : 'yok'}
                {group.plates.length > 1 ? ` · ${p}` : ''}
              </button>
            )
          })}
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          {hasAmount && <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary tabular-nums">{money(group.total)}</span>}
          <ExportMenu<ExRow>
            title={`Edenred — ${group.name}${group.plates.length ? ` (${group.plates.join(', ')})` : ''} — Toplam ${money(group.total)}`}
            filename={`edenred-${group.name}-${dayLabel}`}
            rows={personExport.rows}
            triggerSize="sm"
            columns={personExport.columns}
          />
        </div>
      </div>
      <div>
        {/* Kaydırma çubuğu yok, tablo sayfaya tam sığar (kullanıcı isteği, 2026-12-01: "kaydırma çubuğu olmasın, vazgeçtim,
            sayfaya karışmadan tam sığsın") */}
        <table className={cn('w-full table-fixed border-separate border-spacing-0 [&_td]:px-2.5! [&_th]:px-2.5! [&_th]:whitespace-normal', GRID)}>
          <colgroup>
            <col className="w-11" />
            {shown.map((c) => (
              <col key={c.i} className={colWidth(c.i)} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th className="w-10 text-center!">#</th>
              {shown.map((c) => (
                <th key={c.i} className={cn(c.i === cols.amount && 'text-right!', minor(c.i) && 'hidden xl:table-cell')}>
                  {c.h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {group.rows.length === 0 && (
              <tr>
                <td colSpan={shown.length + 1} className="h-14! text-center text-muted-foreground">
                  Bu dökümde işlem yok
                </td>
              </tr>
            )}
            {group.rows.map((r, ri) => (
              <tr key={ri} className="hover:bg-muted/40">
                <td className="text-center text-muted-foreground tabular-nums">{ri + 1}</td>
                {shown.map((c) => (
                  <td key={c.i} className={cn(wideCols.has(c.i) || c.i === cols.date ? 'whitespace-normal break-words' : 'whitespace-nowrap', c.i === cols.amount && 'text-right font-semibold tabular-nums', minor(c.i) && 'hidden xl:table-cell')}>
                    {c.i === cols.plate && String(r.cells[c.i] ?? '').trim() ? (
                      <button type="button" title="Ehliyeti aç" onClick={() => onPlate(formatPlate(r.cells[c.i]))} className="underline-offset-4 hover:text-primary hover:underline">
                        {show(r.cells[c.i] ?? '', c.i)}
                      </button>
                    ) : (
                      show(r.cells[c.i] ?? '', c.i)
                    )}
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
