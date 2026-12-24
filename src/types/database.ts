export type StaffRole = 'admin' | 'staff'
export type MovementType = 'in' | 'out' | 'adjustment' | 'sample' | 'return' | 'disposal'
export type PaymentMethod = 'nakit' | 'kredi_karti' | 'havale' | 'pos'
export type DoctorType = 'sahis' | 'hastane'
/** Artık sabit 2 değerle sınırlı değil — admin `product_catalogs` tablosuna
 * yeni katalog ekleyebiliyor (bkz. StockPage.tsx "Tümü" sekmesi), geçerli
 * değer product_catalogs.name'e FK ile bağlı, TS tarafında serbest string. */
export type BrandLine = string

export interface ProductCatalog {
  id: string
  name: string
  sort_order: number
  created_at: string
}

export interface Staff {
  id: string
  full_name: string
  role: StaffRole
  phone: string | null
  is_active: boolean
  avatar_url: string | null
  job_title: string | null
  email: string | null
  address: string | null
  whatsapp_phone: string | null
  social_media: string | null
  /** Admin tarafından bu kullanıcı için gizlenen sol menü sekmeleri (NavKey değerleri). Boş = her şey görünür. */
  hidden_nav_items: string[]
  /** Admin tarafından bu kullanıcı için gizlenen mobil "Daha Fazla" panelleri (item key'leri). Boş = her şey görünür. */
  mobile_hidden_panels: string[]
  created_at: string
}

/** Kişisel Ana Panel görünüm tercihi — her kullanıcı kendi satırını okur/yazar (bkz. staff_ai_keys ile aynı desen). */
export interface StaffPreferences {
  staff_id: string
  dashboard_view: 'classic' | 'widgets' | null
  dashboard_layout: unknown | null
  color_mode: 'light' | 'dark' | null
  updated_at: string
}

export interface Customer {
  id: string
  full_name: string
  phone: string
  email: string | null
  notes: string | null
  tags: string[]
  is_invoiced: boolean
  doctor_type: DoctorType
  province: string | null
  hospital_name: string | null
  next_payment_due: string | null
  total_debt: number | null
  tc_no: string | null
  address: string | null
  tax_number: string | null
  vat_rate: number | null
  preferred_payment_method: PaymentMethod | null
  doctor_code: string | null
  specialty: string | null
  clinic_id: string | null
  mobile_phone: string | null
  whatsapp_phone: string | null
  website: string | null
  instagram: string | null
  district: string | null
  tax_office: string | null
  assistant_info: string | null
  secretary_info: string | null
  referrer: string | null
  sales_rep_id: string | null
  region_id: string | null
  is_active: boolean
  is_vip: boolean
  photo_url: string | null
  birth_date: string | null
  sample_monthly_quota: number | null
  sample_yearly_quota: number | null
  latitude: number | null
  longitude: number | null
  geocoded_at: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export type StockUnitKind = 'paket' | 'flakon' | 'kucuk_kutu'

export interface Product {
  id: string
  name: string
  sku: string | null
  category: string | null
  unit: string
  critical_stock_threshold: number
  current_quantity: number
  /** Paket içinde kaç flakon var — null ise bu üründe flakon takibi kullanılmıyor. */
  flakon_per_package: number | null
  /** Bağımsız ikinci stok sayacı (flakon) — current_quantity (paket) ile aynı yönetişim: sadece RPC üzerinden değişir. */
  flakon_quantity: number
  /** Küçük kutu stoğu — Tam Paket ve Flakon'dan ayrı sayılır (2026-10-26) */
  small_box_quantity: number
  unit_cost: number | null
  unit_price: number | null
  /** Faturasız satış fiyatı (2026-10-02) */
  unit_price_uninvoiced: number | null
  /** Boyut / içerik, ör. "6 X 6 ML" (2026-10-02) */
  package_size: string | null
  campaign: string | null
  image_url: string | null
  expiry_date: string | null
  barcode: string | null
  brand_line: BrandLine | null
  is_active: boolean
  /** Elle sürükle-bırak sıralaması — null ise listenin sonunda görünür (bkz. fetchProducts). */
  sort_order: number | null
  created_at: string
  updated_at: string
}

export interface StockMovement {
  id: string
  product_id: string
  movement_type: MovementType
  quantity: number
  reason: string | null
  customer_id: string | null
  staff_id: string | null
  note: string | null
  lot_id: string | null
  unit_price: number | null
  unit_kind: StockUnitKind
  sales_rep_id: string | null
  /** manual|sale|sample|count|import|reset — bu hareketin hangi iş akışından geldiği. */
  source_type: 'manual' | 'sale' | 'sample' | 'count' | 'import' | 'reset'
  /** source_type'a göre değişen kaynak kaydın id'si (polimorfik, FK yok). */
  source_id: string | null
  /** Hareketin gerçekleştiği tarih — created_at'ten (kayıt anı) ayrı. */
  occurred_at: string
  created_at: string
}

export interface ProductLot {
  id: string
  product_id: string
  lot_no: string | null
  barcode: string | null
  qr_code: string | null
  production_date: string | null
  expiry_date: string | null
  warehouse: string | null
  shelf: string | null
  supplier: string | null
  quantity: number
  created_at: string
  updated_at: string
}

export interface Payment {
  id: string
  customer_id: string
  amount: number
  currency: string
  payment_method: PaymentMethod
  description: string | null
  staff_id: string | null
  sales_rep_id: string | null
  paid_at: string
  created_at: string
  invoice_number: string | null
  invoice_file_path: string | null
}

export interface WhatsAppTemplate {
  id: string
  name: string
  body: string
  created_at: string
  updated_at: string
}

export interface Congress {
  id: string
  name: string
  start_date: string | null
  end_date: string | null
  notes: string | null
  will_attend: boolean
  single_person_price: number | null
  two_person_price: number | null
  image_url: string | null
  city: string | null
  venue: string | null
  hotel: string | null
  capacity: number | null
  sponsorship_info: string | null
  speakers: string | null
  trainers: string | null
  meal_plan: string | null
  transfer_info: string | null
  stand_info: string | null
  budget: number | null
  campaign_info: string | null
  video_urls: string[]
  /** Kongrenin web sitesi — detayda bağlantı, formda "Siteden bilgileri getir" (2026-10-21) */
  website_url: string | null
  /** Kısa açıklama — web sitesinden çekilir (2026-10-21) */
  summary: string | null
  /** Katılım bilgileri görseli (fiyat/konaklama afişi) — 2026-10-28 */
  participation_image_url: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export type AttendanceStatus = 'registered' | 'attended' | 'no_show'

export interface CongressParticipant {
  id: string
  congress_id: string
  doctor_name: string
  flight_cost: number
  registration_cost: number
  accommodation_cost: number
  notes: string | null
  attendance_status: AttendanceStatus
  certificate_issued: boolean
  qr_code: string | null
  created_at: string
  updated_at: string
}

export interface CongressParticipantProduct {
  id: string
  participant_id: string
  product_name: string
  quantity: number
  unit_price: number
  sales_rep_id: string | null
  created_at: string
}

export type StockCountStatus = 'open' | 'completed'

export interface StockCount {
  id: string
  count_date: string
  status: StockCountStatus
  notes: string | null
  created_by: string | null
  created_at: string
  completed_at: string | null
}

export interface StockCountItem {
  id: string
  stock_count_id: string
  product_id: string
  expected_quantity: number
  counted_quantity: number | null
  expected_quantity_flakon: number
  counted_quantity_flakon: number | null
  expected_quantity_small_box: number
  counted_quantity_small_box: number | null
  note: string | null
  created_at: string
}

export interface DoctorVisit {
  id: string
  visit_date: string
  doctor_name: string
  phone: string | null
  email: string | null
  social_media: string | null
  notes: string | null
  sales_rep_id: string | null
  customer_id: string | null
  check_in_at: string | null
  check_out_at: string | null
  check_in_lat: number | null
  check_in_lng: number | null
  discussed_products: string | null
  competitor_products: string | null
  next_visit_date: string | null
  /** Ziyarette satılanlar: {items:[{text, amount}], total} (2026-11-19) */
  sale?: { items: { text: string; amount: number | null }[]; total: number | null; pending?: boolean; stock?: 'done' | 'skipped' } | null
  signature_data: string | null
  created_at: string
  updated_at: string
}

export interface SalesRep {
  id: string
  name: string
  is_active: boolean
  photo_url: string | null
  email: string | null
  vehicle_info: string | null
  license_info: string | null
  hire_date: string | null
  commission_rate: number | null
  salary: number | null
  bank_info: string | null
  sales_target: number | null
  region_id: string | null
  created_at: string
}

export interface Region {
  id: string
  name: string
  parent_region_id: string | null
  created_at: string
}

export interface Clinic {
  id: string
  name: string
  authorized_persons: string | null
  address: string | null
  phone: string | null
  tax_office: string | null
  tax_number: string | null
  employee_count: number | null
  branch_count: number | null
  sales_rep_id: string | null
  region_id: string | null
  category: string | null
  is_vip: boolean
  risk_limit: number | null
  discount_rate: number | null
  payment_method: string | null
  working_days: string[]
  maps_url: string | null
  notes: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export type AttachmentOwnerType =
  | 'customer'
  | 'clinic'
  | 'congress'
  | 'workshop'
  | 'doctor_visit'
  | 'product'
  | 'product_catalog'

export interface Attachment {
  id: string
  owner_type: AttachmentOwnerType
  owner_id: string
  file_path: string
  file_name: string
  uploaded_by: string | null
  created_at: string
}

export type CommissionScopeType = 'all' | 'product' | 'category' | 'brand' | 'sales_rep' | 'clinic' | 'customer'

export type CommissionBasis = 'satis' | 'tahsilat'

export interface CommissionRule {
  id: string
  name: string
  scope_type: CommissionScopeType
  scope_value: string | null
  basis: CommissionBasis
  rate_percent: number
  is_active: boolean
  created_by: string | null
  created_at: string
  updated_at: string
}

export type CommissionAdjustmentType = 'bonus' | 'ceza'

export interface CommissionAdjustment {
  id: string
  sales_rep_id: string
  adjustment_type: CommissionAdjustmentType
  amount: number
  period_start: string
  period_end: string
  note: string | null
  created_by: string | null
  created_at: string
}

export type SampleRequestStatus = 'pending' | 'approved' | 'rejected' | 'shipped' | 'delivered'

export interface SampleRequest {
  id: string
  customer_id: string
  sales_rep_id: string | null
  request_date: string
  status: SampleRequestStatus
  tracking_number: string | null
  shipped_at: string | null
  delivered_at: string | null
  delivered_to: string | null
  note: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface SampleItem {
  id: string
  sample_request_id: string
  product_id: string
  lot_no: string | null
  expiry_date: string | null
  quantity: number
  unit_price: number
  created_at: string
}

export interface PaymentInstallmentPlan {
  id: string
  customer_id: string
  total_amount: number
  installment_count: number
  late_fee_rate: number
  description: string | null
  created_by: string | null
  created_at: string
}

export interface PaymentInstallment {
  id: string
  plan_id: string
  installment_no: number
  due_date: string
  amount: number
  paid_payment_id: string | null
  created_at: string
}

export type CrmActivityType = 'arama' | 'whatsapp' | 'email' | 'toplanti' | 'video_gorusme' | 'not'

export interface CrmActivity {
  id: string
  customer_id: string
  activity_type: CrmActivityType
  subject: string | null
  note: string | null
  occurred_at: string
  follow_up_date: string | null
  sales_rep_id: string | null
  created_by: string | null
  created_at: string
}

export type CrmOpportunityStage = 'yeni' | 'teklif' | 'muzakere' | 'kazanildi' | 'kaybedildi'

export interface CrmOpportunity {
  id: string
  customer_id: string
  title: string
  stage: CrmOpportunityStage
  amount: number | null
  expected_close_date: string | null
  sales_rep_id: string | null
  notes: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface CongressRemainingProduct {
  id: string
  congress_id: string
  product_name: string
  quantity: number
  unit_price: number
  created_at: string
}

export type CongressStockItemStatus = 'goturuldu' | 'kullanildi' | 'sarf_edildi' | 'geri_dondu'

export interface CongressStockItem {
  id: string
  congress_id: string
  product_id: string | null
  product_name: string
  quantity: number
  status: CongressStockItemStatus
  unit_price: number | null
  note: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface CongressShipment {
  id: string
  congress_id: string
  product_id: string
  product_name: string
  quantity_taken: number
  quantity_returned_sealed: number
  quantity_returned_open: number
  note: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export type UtilityBillCategory = 'elektrik' | 'dogalgaz' | 'su' | 'internet' | 'telefon' | 'diger'

export interface UtilityBill {
  id: string
  category: UtilityBillCategory
  contract_number: string | null
  /** Abone numarası (2026-10-14) */
  subscriber_number: string | null
  /** Abone adı — faturadaki kişi/firma (2026-11-11) */
  subscriber_name: string | null
  /** Fatura resimleri/PDF'leri, documents bucket'ında utility-bills/ altında (2026-11-11) */
  attachment_paths: string[]
  /** Fatura dönemi YYYY-MM (2026-11-11) */
  period: string | null
  /** Faturanın üzerindeki fatura tarihi (2026-11-11) — tabloda son ödeme tarihi yerine görünür */
  bill_date: string | null
  amount: number
  due_date: string
  is_paid: boolean
  note: string | null
  reminder_id: string | null
  template_id: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

/** Faturalar'daki kalıcı abonelik başlığı (Elektrik, Su…) — silinemez (2026-11-11) */
export interface UtilitySubscription {
  id: string
  category: UtilityBillCategory
  /** Sözleşme numarası yoksa boş metin */
  contract_number: string
  subscriber_number: string | null
  subscriber_name: string | null
  created_at: string
  updated_at: string
}

export interface UtilityBillTemplate {
  id: string
  category: UtilityBillCategory
  contract_number: string | null
  /** Abone numarası (2026-10-14) */
  subscriber_number: string | null
  /** Abone adı — faturadaki kişi/firma (2026-11-11) */
  subscriber_name: string | null
  amount: number
  day_of_month: number
  note: string | null
  is_active: boolean
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface CongressConsumable {
  id: string
  congress_id: string
  name: string
  quantity: number
  is_used: boolean
  note: string | null
  created_by: string | null
  created_at: string
}

export interface CongressChecklistItem {
  id: string
  congress_id: string
  label: string
  is_done: boolean
  created_by: string | null
  created_at: string
}

/** Kongrede hocalara verilen ürünler (2026-11-27) — sadece kayıt; stoktan düşme ayrı bir düğmeyle */
export interface CongressGivenProduct {
  id: string
  congress_name: string
  group_no: number | null
  given_date: string | null
  /** Ör. "KAYIT KONAKLAMA ULAŞIM" */
  description: string | null
  doctor_name: string
  /** Excel'deki SATIŞÇISI */
  sales_rep_name: string | null
  customer_id: string | null
  product_name: string
  product_id: string | null
  ordered_quantity: number
  delivered_quantity: number
  owed_quantity: number
  note: string | null
  /** Teslim edilenden stoktan düşülmüş adet */
  stock_deducted_quantity: number
  stock_deducted_at: string | null
  sort_order: number
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface CustomerPendingProduct {
  id: string
  customer_id: string
  product_name: string
  /** Eksik kalan (gönderilecek) adet */
  quantity: number
  unit_price: number
  note: string | null
  /** Satışı yapan kişi — serbest metin (2026-11-24) */
  sales_rep_name: string | null
  /** Siparişin alındığı kongre / workshop / masterclass (2026-11-24) */
  event_name: string | null
  /** Sipariş tarihi (2026-11-24) — boşsa created_at */
  order_date: string | null
  /** Sipariş edilen toplam adet — boşsa quantity + delivered_quantity (2026-11-24) */
  ordered_quantity: number | null
  /** Şimdiye kadar verilen adet (2026-11-24) */
  delivered_quantity: number
  /** Aynı siparişten verilen ürünlerin adları (2026-11-24) */
  delivered_items: string | null
  created_at: string
}

/** Stok > Doktor Hesapları tablo hücrelerine elle girilen değerler — NULL ise otomatik hesaplanır (2026-10-21). */
export interface DoctorAccountOverride {
  customer_id: string
  bought_qty: number | null
  pending_qty: number | null
  total_amount: number | null
  paid_amount: number | null
  updated_by: string | null
  updated_at: string
}

export interface AppSetting<T = unknown> {
  key: string
  value: T
  updated_at: string
}

export type SaleType = 'sale' | 'return'
export type SaleStatus = 'bekleyen' | 'onaylandi' | 'tamamlandi'

export interface Sale {
  id: string
  type: SaleType
  customer_id: string
  sales_rep_id: string | null
  product_id: string | null
  product_name: string
  quantity: number
  unit_price: number
  sale_date: string
  note: string | null
  /** Bu satışın hangi kongre/workshop'ta yapıldığına dair serbest metin — Kongreler modülüne bağlı bir foreign key değil. */
  congress_name: string | null
  /** Kargoya verildiği an — null ise henüz verilmedi (Doktor Hesapları > Kalan Ürünler, 2026-10-21) */
  shipped_at: string | null
  /** Kargoya verilen adet — kalan (quantity - shipped_quantity) "Beklemede" görünür (2026-10-21) */
  shipped_quantity: number
  status: SaleStatus
  created_by: string | null
  created_at: string
}

export interface Invoice {
  id: string
  invoice_number: string
  customer_id: string
  amount: number
  issue_date: string
  note: string | null
  created_by: string | null
  created_at: string
}

export interface Reminder {
  id: string
  title: string
  note: string | null
  due_date: string
  is_done: boolean
  created_by: string | null
  created_at: string
}

export type CargoStatus = 'bekletiliyor' | 'gonderilecek' | 'gonderildi'

export interface CargoShipment {
  id: string
  customer_id: string | null
  recipient_name: string
  phone: string | null
  address: string | null
  product_id: string | null
  product_name: string
  quantity: number
  status: CargoStatus
  ship_date: string | null
  note: string | null
  reminder_id: string | null
  created_by: string | null
  shipped_at: string | null
  /** Hangi satış personeli (2026-12-22) */
  sales_rep_id: string | null
  /** Ödeme vadesi (2026-12-22) */
  payment_due: string | null
  /** Doktorun carisindeki bağlı satış kaydı — stok bunun üzerinden düşer (2026-12-22) */
  sale_id: string | null
  /** Kalemin birim fiyatı — elle girilir (2026-12-24) */
  unit_price: number | null
  /** Doluysa kalem ödendi: doktorun carisine işlenmiş tahsilat (2026-12-24) */
  payment_id: string | null
  /** Bağlı tahsilatın tutarı — kısmi ödeme (2026-12-24) */
  paid_amount: number | null
  /** Doktorun elle girilen önceki bakiyesi (2026-12-24) */
  previous_balance: number | null
  /** Vade hatırlatması — kargo başına tek (2026-12-24) */
  due_reminder_id: string | null
  created_at: string
  updated_at: string
}

export type IncomingShipmentStatus = 'siparis' | 'yolda' | 'teslim_alindi'

export interface IncomingShipment {
  id: string
  supplier: string | null
  waybill_no: string | null
  product_id: string | null
  product_name: string
  quantity: number
  lot_no: string | null
  expiry_date: string | null
  status: IncomingShipmentStatus
  expected_date: string | null
  received_at: string | null
  lot_id: string | null
  note: string | null
  reminder_id: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export type TaskStatus = 'bekliyor' | 'devam_ediyor' | 'tamamlandi' | 'iptal'
export type TaskPriority = 'dusuk' | 'normal' | 'yuksek'

export interface Task {
  id: string
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  due_date: string | null
  assigned_to: string | null
  customer_id: string | null
  completed_at: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface InstagramLead {
  id: string
  full_name: string
  phone: string | null
  email: string | null
  address: string | null
  instagram_username: string | null
  notes: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export type ExpenseCategory = 'hizmet_gideri' | 'diger'

export interface Expense {
  id: string
  category: ExpenseCategory
  amount: number
  description: string | null
  expense_date: string
  staff_id: string | null
  created_at: string
}

/** Giderler bölümleri (2026-11-11) — faturalı (abone/sözleşme no'lu) ve fişli giderler */
export type ExpenseEntryCategory =
  | 'elektrik'
  | 'su'
  | 'dogalgaz'
  | 'internet'
  | 'haberlesme'
  | 'ofis'
  | 'mutfak'
  | 'ofis_yemek'
  | 'yemek_mutfak'
  | 'akaryakit'
  | 'kargo'
  | 'hizmet'
  | 'kira'
  | 'reklam'
  | 'konaklama'
  | 'arac_kiralama'
  | 'arac_bakim'
  | 'danismanlik'
  | 'diger'

export interface ExpenseEntry {
  id: string
  category: ExpenseEntryCategory
  entry_date: string
  amount: number
  subscriber_number: string | null
  contract_number: string | null
  description: string | null
  /** documents bucket'ında fatura/fiş görüntüleri (resim .jpg ya da .pdf) */
  attachment_paths: string[]
  created_by: string | null
  created_at: string
  updated_at: string
}

/** Personel Özlük Dosyası (2026-11-12) — sadece yöneticiler görür */
export interface Personnel {
  id: string
  full_name: string
  tc_no: string | null
  birth_date: string | null
  birth_place: string | null
  gender: string | null
  marital_status: string | null
  blood_type: string | null
  phone: string | null
  email: string | null
  address: string | null
  emergency_contact_name: string | null
  emergency_contact_phone: string | null
  position: string | null
  department: string | null
  start_date: string | null
  end_date: string | null
  sgk_no: string | null
  iban: string | null
  education: string | null
  military_status: string | null
  license_class: string | null
  photo_path: string | null
  notes: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface PersonnelDocument {
  id: string
  personnel_id: string
  /** Standart evrak anahtarı (bkz. features/personnel/docTypes.ts) ya da 'diger' */
  doc_type: string
  title: string | null
  document_date: string | null
  valid_until: string | null
  attachment_paths: string[]
  note: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface BudgetTarget {
  id: string
  year: number
  month: number
  target_revenue: number
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface CustomerRevenueTarget {
  id: string
  customer_id: string
  year: number
  month: number
  target_revenue: number
  created_by: string | null
  created_at: string
  updated_at: string
}

export type AIMessageRole = 'system' | 'user' | 'assistant'

export interface AIConversation {
  id: string
  title: string
  provider: string | null
  model: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface AIMessageRow {
  id: string
  conversation_id: string
  role: AIMessageRole
  content: string
  created_at: string
}

export interface AIUsageLog {
  id: string
  provider: string
  model: string
  success: boolean
  duration_ms: number | null
  prompt_tokens: number | null
  completion_tokens: number | null
  error_message: string | null
  created_by: string | null
  created_at: string
}

/** Sadece sahibi tarafından okunabilir/yazılabilir — app_settings gibi paylaşılan değil. */
export interface StaffAIKeys {
  staff_id: string
  openai_api_key: string | null
  gemini_api_key: string | null
  anthropic_api_key: string | null
  updated_at: string
}

/** Tüm personelin okuyabildiği, sadece yöneticinin yazabildiği tek satırlık paylaşılan API anahtarları — kişisel anahtarı olmayan personel bunu kullanır. */
export interface SharedAIKeys {
  id: true
  openai_api_key: string | null
  gemini_api_key: string | null
  anthropic_api_key: string | null
  updated_at: string
}

export interface Vehicle {
  id: string
  brand_model: string
  year: number | null
  plate_number: string | null
  registration_info: string | null
  vendor_company: string | null
  sales_rep_id: string | null
  /** Kullanan kişi — elle yazılan (2026-10-14) */
  driver_name: string | null
  monthly_rental_price: number | null
  maintenance_date: string | null
  has_utts: boolean
  /** Ruhsat (Araç Tescil Belgesi) — fotoğraf (documents bucket yolu) ve okunan bilgiler (2026-10-21) */
  registration_image_path: string | null
  /** Arabanın küçük resmi (bağlantı) — 2026-11-19 */
  photo_url?: string | null
  owner_name: string | null
  owner_tax_id: string | null
  owner_address: string | null
  chassis_number: string | null
  engine_number: string | null
  first_registration_date: string | null
  registration_date: string | null
  vehicle_class: string | null
  vehicle_type: string | null
  color: string | null
  fuel_type: string | null
  engine_capacity: string | null
  engine_power: string | null
  seat_count: number | null
  usage_purpose: string | null
  document_serial: string | null
  inspection_valid_until: string | null
  issued_place: string | null
  registration_sequence_no: string | null
  model_type: string | null
  net_weight: string | null
  max_laden_weight: string | null
  train_weight: string | null
  trailer_max_weight: string | null
  standing_capacity: string | null
  power_weight_ratio: string | null
  type_approval_no: string | null
  rights_holders: string | null
  notary_sale_date: string | null
  notary_sale_no: string | null
  notary_name: string | null
  other_info: string | null
  /** Aracı kullanan personelin ehliyeti — ön/arka yüz (documents bucket yolu) */
  license_front_path: string | null
  license_back_path: string | null
  notes: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface VehicleFuelLog {
  id: string
  vehicle_id: string
  fill_date: string
  amount: number
  note: string | null
  created_by: string | null
  created_at: string
}

export type CompetitorStockStatus = 'in_stock' | 'limited' | 'out_of_stock'
export type CompetitorVisibility = 'good' | 'moderate' | 'poor'

export interface CompetitorReport {
  id: string
  customer_id: string | null
  doctor_name: string | null
  competitor_name: string
  product_name: string
  stock_status: CompetitorStockStatus | null
  price: number | null
  visibility: CompetitorVisibility | null
  notes: string | null
  reported_by: string | null
  created_at: string
}

export type QuoteStatus = 'taslak' | 'gonderildi' | 'goruldu' | 'kabul_edildi' | 'reddedildi' | 'suresi_doldu'

export interface Quote {
  id: string
  quote_number: string
  customer_id: string
  status: QuoteStatus
  valid_until: string | null
  note: string | null
  discount_rate: number
  vat_rate: number
  sales_rep_id: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface QuoteItem {
  id: string
  quote_id: string
  product_id: string | null
  product_name: string
  quantity: number
  unit_price: number
  created_at: string
}

export type AuditAction = 'insert' | 'update' | 'delete' | 'rpc'

export interface AuditLog {
  id: string
  staff_id: string | null
  staff_name: string
  action: AuditAction
  table_name: string
  record_id: string | null
  description: string
  payload: Record<string, unknown> | null
  created_at: string
}

export type VisitPlanStatus = 'bekliyor' | 'tamamlandi' | 'iptal'

export interface VisitPlan {
  id: string
  customer_id: string
  assigned_staff_id: string | null
  planned_date: string
  note: string | null
  status: VisitPlanStatus
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface StaffMessage {
  id: string
  sender_id: string | null
  body: string | null
  attachment_path: string | null
  attachment_name: string | null
  created_at: string
}

/** Personel mesajı — recipient_id doluysa kişiye özel, boşsa ortak "Ekip Sohbeti" (2026-10-14). */
export interface StaffMessage {
  id: string
  sender_id: string | null
  recipient_id: string | null
  body: string | null
  attachment_path: string | null
  attachment_name: string | null
  read_at: string | null
  created_at: string
}

/** Edenred dökümü (2026-11-30) — başlıklar ve satırlar olduğu gibi saklanır, personele ayırma ekranda yapılır */
export interface EdenredStatement {
  id: string
  statement_date: string
  file_name: string | null
  headers: string[]
  rows: (string | number)[][]
  created_by: string | null
  created_at: string
}
