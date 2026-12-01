import * as React from 'react'
import { NavLink, Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import {
  Wifi,
  WifiOff,
  LogOut,
  Sun,
  Moon,
  Search,
  Bell,
  Settings as SettingsIcon,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Presentation,
  BellRing,
  ClipboardX,
  ClipboardList,
  Boxes,
  CheckSquare,
  Wallet,
  PackageOpen,
  CloudUpload,
  Pencil,
  Save,
  X,
  GripVertical,
  MessageSquare,
  MessageCircle,
  ChevronDown,
  Calculator as CalculatorIcon,
  Mail,
  Eye,
  EyeOff,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'

import { cn } from '@/lib/utils'
import { useAuth } from '@/lib/auth'
import { CLINIC_NAME } from '@/lib/supabaseClient'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'
import { useApplyBrandTheme } from '@/features/appSettings/useApplyBrandTheme'
import { useAutoBackupOnLaunch } from '@/features/backup/useAutoBackupOnLaunch'
import { useWhatsNewNotification } from '@/features/appUpdate/useWhatsNewNotification'
import { AIChatWidget } from '@/features/ai/AIChatWidget'
import { PresenceProvider, useOnlineStaff } from '@/features/presence/PresenceProvider'
import { StaffChatProvider, useStaffChat } from '@/features/staffChat/StaffChatProvider'
import { BillDuePopup } from '@/features/bills/BillDueBanner'
import { InstagramPostWatcher } from '@/features/instagramWatch/InstagramPostWatcher'
import { useStockRealtimeSync } from '@/features/stock/useStockRealtimeSync'
import { useUpdateStaff } from '@/features/staff/hooks'
import { useKeyboardSound } from '@/features/soundSettings/useKeyboardSound'
import { useNotificationSound } from '@/features/soundSettings/useNotificationSound'
import { useBackgroundMusic } from '@/features/soundSettings/useBackgroundMusic'
import { useAIChatOpen } from '@/features/ai/useAIChatOpen'
import { useColorMode } from '@/features/appSettings/useColorMode'
import { useAppSetting, useSaveAppSetting } from '@/features/appSettings/hooks'
import { getIconSet, type IconVariant, type NavKey } from '@/features/appSettings/iconSets'
import { useAlertsSummary } from '@/features/alerts/useAlertsSummary'
import { useDismissedAlerts } from '@/features/alerts/useDismissedAlerts'
import { useSnoozedAlerts } from '@/features/alerts/useSnoozedAlerts'
import { useDeleteReminder } from '@/features/reminders/hooks'
import { useOfflineSync } from '@/features/offline/useOfflineSync'
import { UpdateTopBarButton } from '@/features/appUpdate/UpdateTopBarButton'
import { getPaymentDueStatus } from '@/lib/paymentDue'
import { WEBMAIL_URL } from '@/lib/companyInfo'
import { tr } from '@/i18n/tr'
import { ElffarmaLogo } from '@/components/brand/ElffarmaLogo'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Calculator } from '@/components/Calculator'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const navItems: { to: string; label: string; key: NavKey; end?: boolean }[] = [
  { to: '/', label: tr.nav.dashboard, key: 'dashboard', end: true },
  { to: '/stok', label: tr.nav.stock, key: 'stock' },
  { to: '/kongreler', label: tr.nav.congresses, key: 'congresses' },
  { to: '/giderler', label: tr.nav.expenses, key: 'expenses' },
  { to: '/musteriler', label: tr.nav.customers, key: 'customers' },
  { to: '/doktor-ziyaretleri', label: tr.nav.doctorVisits, key: 'doctorVisits' },
  { to: '/gorevler', label: tr.nav.tasks, key: 'tasks' },
  { to: '/ajanda', label: tr.nav.agenda, key: 'agenda' },
  { to: '/instagram-doktor-listesi', label: tr.nav.instagramLeads, key: 'instagramLeads' },
  { to: '/personel', label: tr.nav.personnel, key: 'personnel' },
]

const navItemsByKey = new Map(navItems.map((item) => [item.key, item]))

interface NavLayoutItem {
  key: NavKey
  label: string
}

const defaultNavLayout: NavLayoutItem[] = navItems.map((item) => ({ key: item.key, label: item.label }))

// Kayıtlı menü düzeninde eski varsayılan adla kalanlar yeni adı alır (2026-11-19: "Personel Özlük" → "Personel Özlük Dosyası")
const RENAMED_LABELS: Record<string, string> = { 'Personel Özlük': tr.nav.personnel }

function sanitizeNavLayout(input: NavLayoutItem[]): NavLayoutItem[] {
  const known = input.filter((item) => navItemsByKey.has(item.key)).map((item) => ({ ...item, label: RENAMED_LABELS[item.label] ?? item.label }))
  const presentKeys = new Set(known.map((item) => item.key))
  const missing = defaultNavLayout.filter((item) => !presentKeys.has(item.key))
  return [...known, ...missing]
}

function iconBoxClasses(variant: IconVariant, isActive: boolean): string {
  if (variant === '3d') {
    return cn(
      'bg-gradient-to-br shadow-[0_1px_0_rgba(255,255,255,0.4)_inset,0_3px_8px_-1px_rgba(0,0,0,0.5)] ring-1 ring-white/10',
      isActive
        ? 'from-sidebar-accent to-sidebar-accent/60 text-sidebar-accent-foreground'
        : 'from-white/15 to-white/5 text-sidebar-foreground/80 group-hover:from-white/25 group-hover:to-white/10 group-hover:text-sidebar-foreground',
    )
  }
  if (variant === 'bold') {
    return cn(
      isActive
        ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-[0_1px_0_rgba(255,255,255,0.3)_inset]'
        : 'bg-white/8 text-sidebar-foreground/80 group-hover:bg-white/15 group-hover:text-sidebar-foreground',
    )
  }
  if (variant === 'duotone') {
    return cn(
      'ring-1',
      isActive
        ? 'bg-gradient-to-br from-primary/35 to-primary/10 text-primary ring-primary/30'
        : 'bg-gradient-to-br from-white/10 to-white/[0.03] text-sidebar-foreground/80 ring-white/5 group-hover:from-primary/20 group-hover:to-primary/5 group-hover:text-primary',
    )
  }
  if (variant === 'thin') {
    return cn(
      'bg-transparent',
      isActive ? 'text-sidebar-accent-foreground' : 'text-sidebar-foreground/60 group-hover:text-sidebar-foreground',
    )
  }
  return cn(
    isActive
      ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-[0_1px_0_rgba(255,255,255,0.3)_inset]'
      : 'bg-white/5 text-sidebar-foreground/70 group-hover:bg-white/10 group-hover:text-sidebar-foreground',
  )
}

function SidebarNavLink({
  navId,
  to,
  end,
  icon: Icon,
  label,
  variant = 'outline',
  strokeWidth = 1.9,
  collapsed = false,
}: {
  collapsed?: boolean
  navId: string
  to: string
  end?: boolean
  icon: React.ElementType
  label: string
  variant?: IconVariant
  strokeWidth?: number
}) {
  return (
    <NavLink
      id={navId}
      to={to}
      end={end}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        cn(
          'group relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-all duration-200',
          collapsed && 'justify-center px-0',
          isActive
            ? 'bg-sidebar-accent/60 text-sidebar-accent-foreground shadow-[0_1px_0_rgba(255,255,255,0.15)_inset,0_4px_10px_-2px_rgba(0,0,0,0.4)]'
            : 'text-sidebar-foreground/70 hover:bg-white/5 hover:text-sidebar-foreground',
        )
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={cn(
              'absolute top-1/2 left-0 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary transition-all duration-300',
              isActive ? 'opacity-100' : 'opacity-0',
            )}
          />
          <span
            className={cn(
              'flex size-9 shrink-0 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-110',
              iconBoxClasses(variant, isActive),
            )}
          >
            <Icon
              className="size-[1.15rem]"
              strokeWidth={strokeWidth}
              fill={variant === 'bold' || variant === 'duotone' ? 'currentColor' : 'none'}
              fillOpacity={variant === 'bold' ? 0.15 : variant === 'duotone' ? 0.3 : undefined}
            />
          </span>
          <span className={cn('truncate', collapsed && 'sr-only')}>{label}</span>
        </>
      )}
    </NavLink>
  )
}

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')
}

/** Kenar çubuğundaki profil kartının altında, o an uygulamayı açık tutan DİĞER personeli listeler. */
function SidebarOnlineList() {
  const { staff } = useAuth()
  const online = useOnlineStaff()
  const others = online.filter((o) => o.staff_id !== staff?.id)
  const { openChat, unread } = useStaffChat()

  if (others.length === 0) return null

  return (
    <div className="relative z-10 mx-3 mb-2 grid gap-1">
      {others.map((o) => (
        <button
          type="button"
          key={o.staff_id}
          onClick={() => openChat(o.staff_id)}
          title={`${o.full_name} ile mesajlaş`}
          className="flex items-center gap-2 rounded-lg px-2 py-1 text-left text-xs text-sidebar-foreground/70 transition-colors hover:bg-white/10 hover:text-sidebar-foreground"
        >
          <span className="relative shrink-0">
            <Avatar className="size-6">
              {o.avatar_url && <AvatarImage src={o.avatar_url} alt={o.full_name} />}
              <AvatarFallback className="bg-white/10 text-[9px] text-sidebar-foreground">
                {initials(o.full_name)}
              </AvatarFallback>
            </Avatar>
            <span className="absolute -right-0.5 -bottom-0.5 size-1.5 rounded-full border border-sidebar bg-[oklch(0.72_0.16_150)]" />
          </span>
          <span className="min-w-0 flex-1 truncate">{o.full_name}</span>
          {unread[o.staff_id] ? (
            <span className="rounded-full bg-primary px-1.5 text-[10px] font-semibold text-primary-foreground">
              {unread[o.staff_id]}
            </span>
          ) : null}
        </button>
      ))}
    </div>
  )
}

function NotifIcon({ icon: Icon, tone = 'destructive' }: { icon: React.ElementType; tone?: 'destructive' | 'primary' }) {
  return (
    <span
      className={cn(
        'mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md',
        tone === 'primary' ? 'bg-primary/15 text-primary' : 'bg-destructive/15 text-destructive',
      )}
    >
      <Icon className="size-3.5" />
    </span>
  )
}

/** Üst bardaki ikon-only butonların üzerine gelince adını gösteren küçük etiket
 * — tarayıcının varsayılan `title` tooltipi yerine, uygulamanın kendi diliyle
 * (koyu zemin, yumuşak geçiş) anında ve belirgin görünsün diye. */
function TopBarIconTooltip({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="group relative flex">
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute top-full left-1/2 z-50 mt-1.5 -translate-x-1/2 scale-95 rounded-md bg-foreground px-2 py-1 text-xs font-medium whitespace-nowrap text-background opacity-0 shadow-md transition-all duration-150 group-hover:scale-100 group-hover:opacity-100"
      >
        {label}
      </span>
    </div>
  )
}

function TopBar({ mode, toggleColorMode }: { mode: 'light' | 'dark'; toggleColorMode: () => void }) {
  const { staff } = useAuth()
  const isOnline = useOnlineStatus()
  const alerts = useAlertsSummary()
  const { dismissed, dismiss } = useDismissedAlerts()
  const { isSnoozed, snoozeMany } = useSnoozedAlerts()
  const deleteReminderMutation = useDeleteReminder()
  const { pendingCount, syncing, flush } = useOfflineSync()
  const [aiChatOpen, setAiChatOpen] = useAIChatOpen()
  const [bellOpen, setBellOpen] = React.useState(false)
  const bellSnoozeTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined)

  const visibleDueReminders = alerts.dueReminders.filter(
    (r) => !dismissed.has(`reminder:${r.id}`) && !isSnoozed(`reminder:${r.id}`),
  )
  const visibleCriticalStock = alerts.criticalStock.filter(
    (p) => !dismissed.has(`criticalStock:${p.id}`) && !isSnoozed(`criticalStock:${p.id}`),
  )
  const visibleExpiringProducts = alerts.expiringProducts.filter(
    (p) => !dismissed.has(`expiring:${p.id}`) && !isSnoozed(`expiring:${p.id}`),
  )
  const visibleExpiringLots = alerts.expiringLots.filter(
    (l) => !dismissed.has(`expiringLot:${l.id}`) && !isSnoozed(`expiringLot:${l.id}`),
  )
  const visiblePaymentDue = alerts.paymentDue.filter(
    (d) => !dismissed.has(`paymentDue:${d.id}`) && !isSnoozed(`paymentDue:${d.id}`),
  )
  const visibleDoctorsWithBalance = alerts.doctorsWithBalance.filter(
    (d) => !dismissed.has(`balance:${d.id}`) && !isSnoozed(`balance:${d.id}`),
  )
  const visiblePendingProducts = alerts.pendingProducts.filter(
    (p) => !dismissed.has(`pending:${p.id}`) && !isSnoozed(`pending:${p.id}`),
  )
  const visibleUpcomingCongresses = alerts.upcomingCongresses.filter(
    (c) => !dismissed.has(`congress:${c.id}`) && !isSnoozed(`congress:${c.id}`),
  )
  const visibleIncompleteChecklists = alerts.incompleteChecklists.filter(
    (c) => !dismissed.has(`checklist:${c.id}`) && !isSnoozed(`checklist:${c.id}`),
  )
  const visibleCongressStockShortfall = alerts.congressStockShortfall.filter(
    (c) => !dismissed.has(`shortfall:${c.id}`) && !isSnoozed(`shortfall:${c.id}`),
  )
  const visibleOverdueTasks = alerts.overdueTasks.filter(
    (t) => !dismissed.has(`task:${t.id}`) && !isSnoozed(`task:${t.id}`),
  )

  const visibleTotal =
    visibleDueReminders.length +
    visibleCriticalStock.length +
    visibleExpiringProducts.length +
    visibleExpiringLots.length +
    visiblePaymentDue.length +
    visibleDoctorsWithBalance.length +
    visiblePendingProducts.length +
    visibleIncompleteChecklists.length +
    visibleCongressStockShortfall.length +
    visibleOverdueTasks.length

  // Bildirim ziline tıklanıp açılan liste okunduktan sonra KAPATILINCA (zile
  // tekrar tıklayınca veya dışarı tıklayınca) o an görünen bildirimler geçici
  // olarak zilden kaldırılır — kalıcı silme değil, sorun (ör. hâlâ düşük stok)
  // devam ediyorsa bir süre sonra zil yeniden dolar (bkz. useSnoozedAlerts).
  // Açıkken bir süre beklemeyi gerektirmiyor: kapatma anı = "gördüm" anıdır.
  function handleBellOpenChange(open: boolean) {
    setBellOpen(open)
    if (open) return
    snoozeMany([
      ...visibleDueReminders.map((r) => `reminder:${r.id}`),
      ...visibleCriticalStock.map((p) => `criticalStock:${p.id}`),
      ...visibleExpiringProducts.map((p) => `expiring:${p.id}`),
      ...visibleExpiringLots.map((l) => `expiringLot:${l.id}`),
      ...visiblePaymentDue.map((d) => `paymentDue:${d.id}`),
      ...visibleDoctorsWithBalance.map((d) => `balance:${d.id}`),
      ...visiblePendingProducts.map((p) => `pending:${p.id}`),
      ...visibleIncompleteChecklists.map((c) => `checklist:${c.id}`),
      ...visibleCongressStockShortfall.map((c) => `shortfall:${c.id}`),
      ...visibleOverdueTasks.map((t) => `task:${t.id}`),
    ])
  }

  React.useEffect(() => () => clearTimeout(bellSnoozeTimer.current), [])

  return (
    <header className="bg-background/70 supports-[backdrop-filter]:backdrop-blur-xl sticky top-0 z-20 flex h-16 shrink-0 items-center gap-4 border-b border-border/60 px-6 md:px-8">
      <div className="relative flex-1 max-w-sm">
        <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
        <input
          type="search"
          placeholder="Ürün, doktor, fatura, kongre, cari, tahsilat ara..."
          className="border-input bg-muted/40 focus-visible:ring-ring/50 h-9 w-full rounded-lg border pl-9 pr-3 text-sm outline-none transition-colors focus-visible:ring-2"
        />
      </div>

      <div className="flex items-center gap-1.5">
        {pendingCount > 0 && (
          <button
            type="button"
            onClick={() => flush()}
            title={isOnline ? 'Bekleyen kayıtları şimdi gönder' : 'Bağlantı gelince otomatik gönderilecek'}
            className="border-warning/30 bg-warning/10 text-warning-foreground flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-warning/20"
          >
            <CloudUpload className={cn('size-3.5', syncing && 'animate-pulse')} />
            {pendingCount} bekleyen kayıt
          </button>
        )}
        <TopBarIconTooltip
          label={
            (isOnline ? 'Bağlantı var' : 'Bağlantı yok — kayıtlar yerelde bekletiliyor') +
            ' · WiFi ayarlarını açmak için tıklayın'
          }
        >
          <button
            type="button"
            onClick={() => window.electronAPI?.openNetworkSettings()}
            className="hover:bg-accent flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors"
          >
            {isOnline ? <Wifi className="size-4 text-success" /> : <WifiOff className="size-4 text-destructive" />}
          </button>
        </TopBarIconTooltip>

        <TopBarIconTooltip label="Hesap makinesi">
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <CalculatorIcon className="size-[1.1rem]" />
              </button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-auto p-3">
              <Calculator />
            </PopoverContent>
          </Popover>
        </TopBarIconTooltip>

        <TopBarIconTooltip label="WhatsApp Web'i aç">
          <a
            href="https://web.whatsapp.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <MessageCircle className="size-[1.1rem]" />
          </a>
        </TopBarIconTooltip>

        <TopBarIconTooltip label="Elffarma Webmail'i aç">
          <a
            href={WEBMAIL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <Mail className="size-[1.1rem]" />
          </a>
        </TopBarIconTooltip>

        <TopBarIconTooltip label={aiChatOpen ? 'Yapay zeka sohbetini kapat' : 'Yapay zeka sohbetini aç'}>
          <button
            type="button"
            onClick={() => setAiChatOpen((v) => !v)}
            className={cn(
              'flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-accent hover:text-accent-foreground',
              aiChatOpen ? 'bg-accent text-accent-foreground' : 'text-muted-foreground',
            )}
          >
            <MessageSquare className="size-[1.1rem]" />
          </button>
        </TopBarIconTooltip>

        <TopBarIconTooltip label="Bildirimler">
          <DropdownMenu open={bellOpen} onOpenChange={handleBellOpenChange}>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="relative flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <Bell className="size-[1.1rem]" />
                {visibleTotal > 0 && (
                  <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-semibold text-destructive-foreground animate-alert-glow-red">
                    {visibleTotal > 9 ? '9+' : visibleTotal}
                  </span>
                )}
              </button>
            </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 max-h-96 overflow-y-auto">
            <DropdownMenuLabel className="flex items-center justify-between">
              Bildirimler
              <Link to="/hatirlatmalar" className="text-primary text-xs font-normal hover:underline">
                Tümünü gör
              </Link>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {visibleTotal === 0 && (
              <p className="text-muted-foreground px-2 py-4 text-center text-sm">Yeni bildirim yok</p>
            )}
            {visibleDueReminders.slice(0, 3).map((r) => (
              <DropdownMenuItem key={r.id} asChild onSelect={() => deleteReminderMutation.mutate(r.id)}>
                <Link to="/hatirlatmalar" className="flex items-start gap-2">
                  <NotifIcon icon={BellRing} />
                  <span className="text-xs">
                    <span className="font-medium">{r.title}</span> hatırlatması
                  </span>
                </Link>
              </DropdownMenuItem>
            ))}
            {visibleCriticalStock.slice(0, 3).map((p) => (
              <DropdownMenuItem key={p.id} asChild onSelect={() => dismiss(`criticalStock:${p.id}`)}>
                <Link to="/stok" className="flex items-start gap-2">
                  <NotifIcon icon={AlertTriangle} />
                  <span className="text-xs">
                    <span className="font-medium">{p.name}</span> kritik stok seviyesinde ({p.current_quantity} Paket)
                  </span>
                </Link>
              </DropdownMenuItem>
            ))}
            {visibleExpiringProducts.slice(0, 3).map((p) => (
              <DropdownMenuItem key={p.id} asChild onSelect={() => dismiss(`expiring:${p.id}`)}>
                <Link to="/stok" className="flex items-start gap-2">
                  <NotifIcon icon={ClipboardX} />
                  <span className="text-xs">
                    <span className="font-medium">{p.name}</span> son kullanım tarihi{' '}
                    {p.expiry_date && new Date(p.expiry_date) < new Date() ? 'doldu' : 'yaklaşıyor'}
                  </span>
                </Link>
              </DropdownMenuItem>
            ))}
            {visibleExpiringLots.slice(0, 3).map((lot) => (
              <DropdownMenuItem key={lot.id} asChild onSelect={() => dismiss(`expiringLot:${lot.id}`)}>
                <Link to="/stok" className="flex items-start gap-2">
                  <NotifIcon icon={ClipboardX} />
                  <span className="text-xs">
                    <span className="font-medium">{lot.products?.name ?? 'Ürün'}</span>
                    {lot.lot_no ? ` (Lot: ${lot.lot_no})` : ''} SKT{' '}
                    {lot.status === 'expired' ? 'doldu' : `${lot.band} gün içinde doluyor`}
                  </span>
                </Link>
              </DropdownMenuItem>
            ))}
            {visiblePaymentDue.slice(0, 3).map((d) => (
              <DropdownMenuItem key={d.id} asChild onSelect={() => dismiss(`paymentDue:${d.id}`)}>
                <Link to={`/musteriler/${d.id}`} className="flex items-start gap-2">
                  <NotifIcon icon={CalendarClock} />
                  <span className="text-xs">
                    <span className="font-medium">{d.full_name}</span> için ödeme vadesi{' '}
                    {getPaymentDueStatus(d.next_payment_due) === 'overdue' ? 'geçti' : 'yaklaşıyor'}
                  </span>
                </Link>
              </DropdownMenuItem>
            ))}
            {visibleDoctorsWithBalance.slice(0, 3).map((d) => (
              <DropdownMenuItem key={d.id} asChild onSelect={() => dismiss(`balance:${d.id}`)}>
                <Link to={`/musteriler/${d.id}`} className="flex items-start gap-2">
                  <NotifIcon icon={Wallet} />
                  <span className="text-xs">
                    <span className="font-medium">{d.full_name}</span> için eksik bakiye var
                  </span>
                </Link>
              </DropdownMenuItem>
            ))}
            {visiblePendingProducts.slice(0, 3).map((p) => (
              <DropdownMenuItem key={p.id} asChild onSelect={() => dismiss(`pending:${p.id}`)}>
                <Link to={`/musteriler/${p.customer_id}`} className="flex items-start gap-2">
                  <NotifIcon icon={PackageOpen} />
                  <span className="text-xs">
                    <span className="font-medium">{p.customers?.full_name ?? 'Doktor'}</span> için eksik ürün:{' '}
                    {p.product_name}
                  </span>
                </Link>
              </DropdownMenuItem>
            ))}
            {visibleUpcomingCongresses.slice(0, 3).map((c) => (
              <DropdownMenuItem key={c.id} asChild onSelect={() => dismiss(`congress:${c.id}`)}>
                <Link to={`/kongreler/${c.id}`} className="flex items-start gap-2">
                  <NotifIcon icon={Presentation} tone="primary" />
                  <span className="text-xs">
                    <span className="font-medium">{c.name}</span> kongresi yaklaşıyor
                  </span>
                </Link>
              </DropdownMenuItem>
            ))}
            {visibleOverdueTasks.slice(0, 3).map((t) => (
              <DropdownMenuItem key={t.id} asChild onSelect={() => dismiss(`task:${t.id}`)}>
                <Link to="/gorevler" className="flex items-start gap-2">
                  <NotifIcon icon={CheckSquare} />
                  <span className="text-xs">
                    <span className="font-medium">{t.title}</span> görevinin vadesi geçti
                  </span>
                </Link>
              </DropdownMenuItem>
            ))}
            {visibleIncompleteChecklists.slice(0, 3).map((c) => (
              <DropdownMenuItem key={c.id} asChild onSelect={() => dismiss(`checklist:${c.id}`)}>
                <Link to={`/kongreler/${c.id}`} className="flex items-start gap-2">
                  <NotifIcon icon={ClipboardList} />
                  <span className="text-xs">
                    <span className="font-medium">{c.name}</span> kontrol listesi eksik (
                    {c.totalChecklistItems === 0
                      ? 'hiç madde yok'
                      : `${c.missingChecklistItems}/${c.totalChecklistItems} tamamlanmadı`}
                    )
                  </span>
                </Link>
              </DropdownMenuItem>
            ))}
            {visibleCongressStockShortfall.slice(0, 3).map((c) => (
              <DropdownMenuItem key={c.id} asChild onSelect={() => dismiss(`shortfall:${c.id}`)}>
                <Link to={`/kongreler/${c.congress_id}`} className="flex items-start gap-2">
                  <NotifIcon icon={Boxes} />
                  <span className="text-xs">
                    <span className="font-medium">{c.name}</span> bitti ama {c.productCount} üründe{' '}
                    {c.pendingQty} adet hâlâ "Götürüldü" durumunda — kullanıldı/döndü olarak işaretlenmedi
                  </span>
                </Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
          </DropdownMenu>
        </TopBarIconTooltip>

        <UpdateTopBarButton />

        <TopBarIconTooltip label={mode === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'}>
          <button
            type="button"
            onClick={toggleColorMode}
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            {mode === 'dark' ? <Sun className="size-[1.1rem]" /> : <Moon className="size-[1.1rem]" />}
          </button>
        </TopBarIconTooltip>

        {staff?.role === 'admin' && (
          <TopBarIconTooltip label="Ayarlar">
            <Link
              to="/ayarlar"
              className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <SettingsIcon className="size-[1.1rem]" />
            </Link>
          </TopBarIconTooltip>
        )}

        {staff?.role === 'admin' ? (
          <Link
            to="/ayarlar"
            className="ml-1 hidden items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent sm:flex"
          >
            {CLINIC_NAME}
            <ChevronDown className="size-3.5 text-muted-foreground" />
          </Link>
        ) : (
          <span className="ml-1 hidden items-center gap-1 px-2.5 py-1.5 text-sm font-medium text-foreground sm:flex">
            {CLINIC_NAME}
          </span>
        )}

      </div>
    </header>
  )
}

export function AppShell() {
  const { staff, signOut } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  useApplyBrandTheme()
  useAutoBackupOnLaunch(staff?.role === 'admin')
  useWhatsNewNotification()
  useKeyboardSound()
  useNotificationSound()
  useBackgroundMusic()
  useStockRealtimeSync()
  const { mode, toggle: toggleColorMode } = useColorMode()
  const { data: iconSetId } = useAppSetting<string>('sidebar_icon_set')
  const iconSet = getIconSet(iconSetId)
  const isAdmin = staff?.role === 'admin'

  const { data: savedNavLayout } = useAppSetting<NavLayoutItem[]>('sidebar_nav_layout')
  const saveNavLayoutMutation = useSaveAppSetting<NavLayoutItem[]>('sidebar_nav_layout')
  const updateStaffMutation = useUpdateStaff()
  const [navEditMode, setNavEditMode] = React.useState(false)
  // Sol menü açılıp kapanabilir; kapalıyken yalnız simgeler görünür, tercih bu bilgisayarda hatırlanır (kullanıcı isteği, 2026-12-01)
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(() => {
    try {
      return localStorage.getItem('sidebarCollapsed') === '1'
    } catch {
      return false
    }
  })
  const toggleSidebar = () => {
    const next = !sidebarCollapsed
    setSidebarCollapsed(next)
    try {
      localStorage.setItem('sidebarCollapsed', next ? '1' : '0')
    } catch {
      /* tarayıcı depolaması kapalıysa yalnız bu oturumda geçerli */
    }
  }
  const [draftNavLayout, setDraftNavLayout] = React.useState<NavLayoutItem[] | null>(null)
  const [draftHidden, setDraftHidden] = React.useState<string[] | null>(null)
  const navDragIndexRef = React.useRef<number | null>(null)

  const navLayout = sanitizeNavLayout(draftNavLayout ?? savedNavLayout ?? defaultNavLayout)
  // Admin, Ayarlar > Kullanıcı Panel İzinleri'nden her kullanıcı için hangi
  // sekmelerin gizleneceğini belirleyebiliyor (bkz. staff.hidden_nav_items) —
  // ayrıca "Menüyü düzenle" ile admin KENDİ menüsünde de aynı listeyi göz
  // ikonuyla açıp kapatabiliyor (staff_update_self RLS'i kendi satırını
  // güncellemesine izin veriyor). Düzenleme modunda tam liste (gizliler de
  // soluk) gösterilir ki kapatılan bir öğe tekrar açılabilsin; normal menü
  // görünümü sadece kullanıcının kendi gizli listesine göre filtrelenir.
  const hiddenForMe = new Set(draftHidden ?? staff?.hidden_nav_items ?? [])
  // Personel Özlük Dosyası menüsü herkese açık (içinde Araçlar da var); hassas "Personel" sekmesi sadece
  // yöneticilere — sekme düzeyinde gizleniyor (bkz. routes/hubs.tsx PersonelHub, 2026-11-19)
  const visibleNavLayout = navLayout.filter((item) => !hiddenForMe.has(item.key))

  // Sadece menüden gizlemek yetmez — sekmeye doğrudan URL ile gidilirse de
  // engellensin diye, mevcut sayfanın eşleştiği nav öğesi kullanıcı için
  // gizliyse Ana Panel'e yönlendiriliyor.
  React.useEffect(() => {
    if (!staff) return
    const matched = navItems.find((item) => item.to !== '/' && location.pathname.startsWith(item.to))
    if (matched && staff.hidden_nav_items?.includes(matched.key)) {
      navigate('/', { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, staff?.hidden_nav_items])

  function startNavEditing() {
    setDraftNavLayout(navLayout)
    setDraftHidden(staff?.hidden_nav_items ?? [])
    setNavEditMode(true)
  }

  function cancelNavEditing() {
    setDraftNavLayout(null)
    setDraftHidden(null)
    setNavEditMode(false)
  }

  async function saveNavLayout() {
    if (draftNavLayout) await saveNavLayoutMutation.mutateAsync(draftNavLayout)
    if (staff && draftHidden) await updateStaffMutation.mutateAsync({ id: staff.id, input: { hidden_nav_items: draftHidden } })
    setNavEditMode(false)
  }

  function toggleNavItemHidden(key: NavKey) {
    setDraftHidden((prev) => {
      const current = prev ?? staff?.hidden_nav_items ?? []
      return current.includes(key) ? current.filter((k) => k !== key) : [...current, key]
    })
  }

  function renameNavItem(key: NavKey, label: string) {
    setDraftNavLayout((prev) => (prev ?? navLayout).map((item) => (item.key === key ? { ...item, label } : item)))
  }

  function handleNavDrop(targetIndex: number) {
    const from = navDragIndexRef.current
    navDragIndexRef.current = null
    if (from === null || from === targetIndex) return
    setDraftNavLayout((prev) => {
      const list = [...(prev ?? navLayout)]
      const [moved] = list.splice(from, 1)
      list.splice(targetIndex, 0, moved)
      return list
    })
  }

  // Yukarı/aşağı ok tuşlarıyla sol menüde bir önceki/sonraki panele
  // (klavye ODAĞI) geçer — SAYFA DEĞİŞTİRMEZ, sadece hangi panelin üzerinde
  // olduğunuzu görsel olarak vurgular (tarayıcının doğal odak halkası).
  // Gerçekten o sayfaya gitmek isterseniz Enter'a basmanız yeterli (link
  // zaten odaklanmış durumda). Bir sayfa (ör. Stok) kendi ok-tuşu
  // gezinmesini capture aşamasında durdurursa bu hiç çalışmaz — yani sayfa
  // içi liste gezinmesi (varsa) her zaman önceliklidir.
  React.useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
      const target = e.target as HTMLElement | null
      if (target && (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable)) return
      if (navEditMode || visibleNavLayout.length === 0) return

      const activeEl = document.activeElement as HTMLElement | null
      const currentIndex = visibleNavLayout.findIndex((item) => document.getElementById(`sidebar-nav-${item.key}`) === activeEl)
      const nextIndex =
        currentIndex < 0
          ? 0
          : e.key === 'ArrowDown'
            ? Math.min(currentIndex + 1, visibleNavLayout.length - 1)
            : Math.max(currentIndex - 1, 0)
      const nextEl = document.getElementById(`sidebar-nav-${visibleNavLayout[nextIndex].key}`)
      if (!nextEl) return
      e.preventDefault()
      nextEl.focus()
      nextEl.scrollIntoView({ block: 'nearest' })
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [visibleNavLayout, navEditMode])

  return (
    <PresenceProvider>
    <StaffChatProvider>
    <div className="flex h-screen w-screen overflow-hidden bg-background">
      <aside
        className={cn(
          'bg-sidebar text-sidebar-foreground relative flex shrink-0 flex-col overflow-hidden border-r border-sidebar-border transition-[width] duration-200',
          sidebarCollapsed ? 'w-[4.5rem]' : 'w-64',
        )}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.06] via-transparent to-black/10"
          aria-hidden
        />
        <div className="relative z-10 flex h-16 shrink-0 items-center justify-center border-b border-sidebar-border/60 px-5">
          {!sidebarCollapsed && <ElffarmaLogo variant="premium" size="sm" />}
          <button
            type="button"
            onClick={toggleSidebar}
            title={sidebarCollapsed ? 'Menüyü aç' : 'Menüyü kapat'}
            className={cn(
              'flex size-8 items-center justify-center rounded-md text-sidebar-foreground/60 transition-colors hover:bg-white/10 hover:text-sidebar-foreground',
              !sidebarCollapsed && 'absolute top-1/2 right-2 -translate-y-1/2',
            )}
          >
            {sidebarCollapsed ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-4" />}
          </button>
        </div>

        {isAdmin && !sidebarCollapsed && (
          <div className="relative z-10 flex items-center justify-end gap-1 px-3 pt-2">
            {!navEditMode ? (
              <button
                type="button"
                onClick={startNavEditing}
                title="Menüyü düzenle"
                className="flex size-6 items-center justify-center rounded-md text-sidebar-foreground/50 transition-colors hover:bg-white/10 hover:text-sidebar-foreground"
              >
                <Pencil className="size-3.5" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={cancelNavEditing}
                  title="Vazgeç"
                  className="flex size-6 items-center justify-center rounded-md text-sidebar-foreground/50 transition-colors hover:bg-white/10 hover:text-sidebar-foreground"
                >
                  <X className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={saveNavLayout}
                  title="Kaydet"
                  className="flex size-6 items-center justify-center rounded-md text-sidebar-foreground/50 transition-colors hover:bg-white/10 hover:text-sidebar-foreground"
                >
                  <Save className="size-3.5" />
                </button>
              </>
            )}
          </div>
        )}

        <nav className="relative z-10 flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-3">
          {!navEditMode
            ? visibleNavLayout.map((item) => {
                const meta = navItemsByKey.get(item.key)!
                return (
                  <SidebarNavLink
                    key={item.key}
                    navId={`sidebar-nav-${item.key}`}
                    to={meta.to}
                    end={meta.end}
                    icon={iconSet.icons[item.key]}
                    label={item.label}
                    variant={iconSet.variant}
                    strokeWidth={iconSet.strokeWidth}
                    collapsed={sidebarCollapsed}
                  />
                )
              })
            : navLayout.map((item, index) => {
                const isHidden = hiddenForMe.has(item.key)
                return (
                  <div
                    key={item.key}
                    draggable
                    onDragStart={() => (navDragIndexRef.current = index)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleNavDrop(index)}
                    className={cn('flex items-center gap-2 rounded-lg bg-white/5 px-2 py-1.5', isHidden && 'opacity-45')}
                  >
                    <GripVertical className="text-sidebar-foreground/40 size-3.5 shrink-0 cursor-grab" />
                    <Input
                      value={item.label}
                      onChange={(e) => renameNavItem(item.key, e.target.value)}
                      className="h-7 border-white/15 bg-white/10 px-2 text-xs text-sidebar-foreground placeholder:text-sidebar-foreground/40"
                    />
                    <button
                      type="button"
                      onClick={() => toggleNavItemHidden(item.key)}
                      title={isHidden ? 'Menümde göster' : 'Menümde gizle'}
                      className="flex size-6 shrink-0 items-center justify-center rounded-md text-sidebar-foreground/50 transition-colors hover:bg-white/10 hover:text-sidebar-foreground"
                    >
                      {isHidden ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                    </button>
                  </div>
                )
              })}
          <SidebarNavLink
            navId="sidebar-nav-settings"
            to="/ayarlar"
            icon={iconSet.icons.settings}
            label={tr.nav.settings}
            variant={iconSet.variant}
            strokeWidth={iconSet.strokeWidth}
            collapsed={sidebarCollapsed}
          />
        </nav>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className={cn(
                'relative z-10 mx-3 mb-2 flex items-center gap-2.5 rounded-lg bg-white/5 px-3 py-2.5 text-left transition-colors hover:bg-white/10',
                sidebarCollapsed && 'justify-center bg-transparent px-0',
              )}
              title={sidebarCollapsed ? staff?.full_name : undefined}
            >
              <Avatar className="size-10 shrink-0">
                {staff?.avatar_url && <AvatarImage src={staff.avatar_url} alt={staff.full_name} />}
                <AvatarFallback className="bg-white/15 text-sidebar-foreground text-xs font-semibold">
                  {initials(staff?.full_name || '?')}
                </AvatarFallback>
              </Avatar>
              <div className={cn('min-w-0 flex-1', sidebarCollapsed && 'hidden')}>
                <p className="truncate text-sm font-semibold text-sidebar-foreground">{staff?.full_name}</p>
                <p className="truncate text-xs text-sidebar-foreground/55">{staff ? tr.staffRole[staff.role] : ''}</p>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[oklch(0.72_0.16_150)]">
                  <span className="size-1.5 shrink-0 rounded-full bg-[oklch(0.72_0.16_150)]" /> Çevrimiçi
                </p>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" side="top" className="w-52">
            <DropdownMenuItem asChild>
              <Link to="/ayarlar">
                <Pencil /> Profili Düzenle
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onSelect={() => signOut()}>
              <LogOut /> Çıkış Yap
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {!sidebarCollapsed && <SidebarOnlineList />}

        <p className={cn('relative z-10 mx-3 mb-3 text-center text-[10px] text-sidebar-foreground/40', sidebarCollapsed && 'hidden')}>
          © {new Date().getFullYear()} {CLINIC_NAME}
          <br />
          Tüm hakları saklıdır.
          <br />
          Sürüm v{__APP_VERSION__}
        </p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <TopBar mode={mode} toggleColorMode={toggleColorMode} />
        <main className="relative min-w-0 flex-1 overflow-x-hidden overflow-y-auto bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,var(--accent),transparent)]">
          <div className="mx-auto min-w-0 max-w-7xl p-6 md:p-8">
            <Outlet />
          </div>
        </main>
      </div>

      <AIChatWidget />
      {/* Açılışta fatura hatırlatma popup'ı (2026-10-21) */}
      <BillDuePopup />
      {/* @elffarma yeni Instagram paylaşımı popup'ı (2026-10-21) */}
      <InstagramPostWatcher />
    </div>
    </StaffChatProvider>
    </PresenceProvider>
  )
}

export function PageHeader({
  title,
  description,
  actions,
  showBack = true,
}: {
  title: React.ReactNode
  description?: React.ReactNode
  actions?: React.ReactNode
  /** Ana sayfa gibi "geri"nin anlamlı olmadığı sayfalarda false verin. */
  showBack?: boolean
}) {
  const navigate = useNavigate()

  function handleBack() {
    const idx = (window.history.state as { idx?: number } | null)?.idx
    if (typeof idx === 'number' && idx > 0) navigate(-1)
    else navigate('/')
  }

  function handleForward() {
    navigate(1)
  }

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div className="flex min-w-0 items-start gap-2">
        {showBack && (
          <div className="mt-0.5 flex shrink-0 items-center gap-0.5">
            <Button type="button" variant="ghost" size="icon" onClick={handleBack} title="Geri" className="size-8">
              <ArrowLeft className="size-4" />
            </Button>
            <Button type="button" variant="ghost" size="icon" onClick={handleForward} title="İleri" className="size-8">
              <ArrowRight className="size-4" />
            </Button>
          </div>
        )}
        <div className="min-w-0">
          <h1 className="flex flex-wrap items-center text-2xl font-semibold tracking-tight">{title}</h1>
          {description && <div className="text-muted-foreground mt-1 text-sm">{description}</div>}
        </div>
      </div>
      {actions && <div className="flex min-w-0 flex-wrap items-center gap-2 [&>div]:flex-wrap">{actions}</div>}
    </div>
  )
}
