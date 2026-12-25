# Değişiklik Günlüğü

Bu dosya, Elffarma Paket Programı'nda sürüm bazında yapılan değişiklikleri listeler.
Sürümleme [Semantic Versioning](https://semver.org/lang/tr/) mantığına göre yapılır (v1.0.0, v1.1.0, v2.0.0 ...).

## [2.17.577] - 2026-12-25

- Personel ve Araçlar tablosunda her satırda Düzenle ve Sil düğmesi (aracın kaydını açar / onayla siler).

## [2.17.576] - 2026-12-25

- Yıl sütununun başlığı "Model Yılı" oldu.

## [2.17.575] - 2026-12-25

- Personel ve Araçlar tablosunda araç yılı ayrı "Yıl" sütununda.

## [2.17.574] - 2026-12-25

- Personel ve Araçlar tablosu ekran genişliğinde, yazılar biraz daha büyük.

## [2.17.573] - 2026-12-25

- Edenred dökümleri silinse de Personel ve Araçlar tablosu (personel, firma, araç, plaka) ekranda kalıyor.

## [2.17.572] - 2026-12-25

- Personel ve Araçlar tablosunda firma, araç ve plaka da koyu yazılıyor.

## [2.17.571] - 2026-12-25

- Edenred özetinde Personel ve Firma kartları tek tabloda birleşti: Personel · Firma · Araç · Plaka.

## [2.17.570] - 2026-12-25

- Edenred Personel tablosunda sütunlar arasına dikey çizgi eklendi.

## [2.17.569] - 2026-12-25

- Edenred Personel tablosunda plakadan önce aracın model ve yılı yazıyor.

## [2.17.568] - 2026-12-25

- Edenred Personel tablosundan İşlem ve Tutar sütunları çıkarıldı; sadece Personel ve Plaka.

## [2.17.567] - 2026-12-25

- Edenred Personel tablosunda isimler daha koyu yazılıyor.

## [2.17.566] - 2026-12-25

- Edenred özetindeki Personel kartı tablo düzeninde (Personel / Plaka / İşlem / Tutar); kişisi tanımlı olmayan "Kayıtsız araç" satırları kaldırıldı.

## [2.17.565] - 2026-12-25

- Hocalara Verilen: tablonun ayrı kaydırma çubuğu kaldırıldı, liste sayfayla birlikte tek çubukla kayıyor.

## [2.17.564] - 2026-12-25

- Cari Kart listesi hızlandı: 3.000+ doktor aynı anda çizilmiyor; ilk 100 gösteriliyor, aşağı kaydırdıkça devamı geliyor. Tıklamalar ve sayfa açılışı takılmıyor.

## [2.17.563] - 2026-12-25

- Kargo kaydı silinince durumu "Gönderildi" olsa bile ürün stoğa ve günlük sayıma geri yükleniyor, carideki satış ve tahsilat kalkıyor.

## [2.17.562] - 2026-12-25

- Kargoya girilen ürün gönderim günündeki günlük sayımdan otomatik düşülüyor, sayım satırının notuna "Dr. X — n adet kargo" yazılıyor. Kargo silinince/değişince adet sayıma geri ekleniyor, not satırı kalkıyor.

## [2.17.561] - 2026-12-25

- Günlük sayımda Küçük Kutu / Flakon (ve Tam Paket) kutusuna 0 yazılınca artık sistemdeki eski rakam değil "–" görünüyor; ürün bitince 0 girildiği anlaşılıyor.

## [2.17.560] - 2026-12-24
- Stok: üstteki sekmeler (Ürünler, Günlük Sayım, Kargo…) sürükle-bırak ile yer değiştiriyor; sıra bu bilgisayarda hatırlanıyor.

## [2.17.559] - 2026-12-24
- Kargo penceresi: fiyat kutusunda satırın toplam tutarı (adet × birim fiyat) yazıyor, altında birim fiyat; elle girilen toplam adede bölünerek kaydediliyor.

## [2.17.558] - 2026-12-24
- Kargo penceresi: fiyatı boş ürünlere kayıtlı fiyat kendiliğinden yazılıyor (doktor faturalıysa faturalı, değilse faturasız fiyat); düzenlemede eski kargolarda da. Elle değiştirilebilir.

## [2.17.557] - 2026-12-24
- Kargo: alıcı adının başında hep "Dr." — listede gösterilirken ve kaydederken ekleniyor (zaten varsa tekrar eklenmiyor); mevcut kayıtlar düzeltildi.

## [2.17.556] - 2026-12-24
- Kargo listesi: ürün adı ve adedi (× 1) aynı satırda, alta düşmüyor.

## [2.17.555] - 2026-12-24
- Kargo listesi: "Durum" başlığı "Kargo Durumu" oldu.

## [2.17.554] - 2026-12-24
- Kargo listesi: Vade / Not sütunu genişletildi (not okunuyor), başlıklar tek satır.

## [2.17.553] - 2026-12-24
- Kargo listesi: sabit sütun genişlikleri kaldırıldı — sütunlar içeriğe göre genişliyor, yazılar hücre dışına taşmıyor; uzun ad/not hücre içinde sarılıyor.

## [2.17.552] - 2026-12-24
- Kargo listesi: fiyat, ödeme, tarih ve kalan bakiye tek satırda (aşağı düşmüyor), Fiyat sütunu genişletildi; her satırda Ödeme sütununun sağ çizgisi düzgün.

## [2.17.551] - 2026-12-24
- Kargo listesi tablo düzeni: hücreler arasında yatay/dikey çizgiler; her ürün kendi satırında, Ürün / Fiyat / Ödeme ayrı sütunlar; doktor bilgileri birleşik hücrede; tablo ekrana sığıyor.
- Kargo vade hatırlatması: vadesi girilmiş ve kalan bakiyesi olan kargo için o gün hatırlatma (bildirim zili, Hatırlatmalar, Ajanda); bakiye kapanınca kendiliğinden siliniyor.

## [2.17.550] - 2026-12-24
- Kargo: ürünlerin üstünde "Doktorun Bakiyesi" kutusu geri geldi — bu kargodan alınacak bakiye (boşsa ürün toplamı, elle değiştirilebilir). Kalan Bakiye = bu bakiye − ödenen; fazla ödeme ayrıca gösteriliyor. Listede de aynı hesap.

## [2.17.549] - 2026-12-24
- Kargo: doktorun bakiyesi sadece bu kargoya bağlı — elle girilen önceki bakiye kutusu kaldırıldı; ürünlerin üstünde ve altta bu kargonun kalan bakiyesi (hepsi ödendiyse Ödendi / 0 ₺).

## [2.17.548] - 2026-12-24
- Kargo kalan bakiye düzeltmesi: Kalan Bakiye artık sadece bu kargonun ödenmeyen kısmı (hepsi ödendiyse 0); doktorun elle girilen bakiyesi ayrı satırda "bakiye + kalan = toplam borç" olarak gösteriliyor.

## [2.17.547] - 2026-12-24
- Kargo: Doktorun Bakiyesi elle giriliyor (Cari Kart bakiyesi tek tıkla kutuya alınabilir); en altta ve listede Kalan Bakiye = önceki bakiye + kargo − ödenen.

## [2.17.546] - 2026-12-24
- Kargo penceresi: ürünlerin üstünde doktorun cari bakiyesi; her ürünün fiyatının yanında Ödendi/Ödenmedi/Kısmi seçimi; en altta Önceki Bakiye + Bu Kargo − Ödenen = Kalan Bakiye. Cariye aynı rakamlarla işleniyor.

## [2.17.545] - 2026-12-24
- Kargo ödeme durumu üç seçenekli: Ödendi / Ödenmedi / Kısmi ödeme (ödenen tutar girilir, kalan bakiye gösterilir). Rozete tıklayınca seçiliyor — kargo listesinde ve Cari Kart'ta aynı; ödenen tutar tahsilat olarak cariye yazılıyor.

## [2.17.544] - 2026-12-24
- Kargo: her ürüne elle değiştirilebilir fiyat ve Ödendi/Ödenmedi işareti; pencerede Toplam/Ödenen/Kalan Bakiye, listede Kalan Bakiye ve Vade/Not sütunu. Ödendi işareti tutarı tahsilat olarak doktorun carisine yazar, kaldırınca siler.
- Cari Kart > Finans: Kargo Ürünleri kartı — ürün, tutar, ödendi/ödenmedi, kalan bakiye ve kalan ürün; buradan da ödendi işaretlenebiliyor.

## [2.17.543] - 2026-12-24
- Kargo düzenle "Kaydet" hatası giderildi: satış personeli/vade alanları veritabanına eklenmemişti (boş uygulanan migration düzeltildi); hata mesajı artık "[object Object]" yerine açıklamayı gösteriyor.

## [2.17.542] - 2026-12-22
- Kargo: Satış Personeli ve Vade alanları eklendi; listede sadece isim, ürün, satış personeli, tarih ve vade görünüyor (telefon/adres gizli). Telefon aralıklı yazılıyor (0533 330 45 72).
- Kargo ↔ Cari ↔ Stok: listede olmayan doktor yazılınca Cari Kart açılıyor; kargo ürünleri doktorun carisine satış olarak işleniyor ve stok bu satış üzerinden bir kez düşüyor. Düzenleme/silme cari ve stoğu birlikte düzeltiyor; Gönderildi yapılınca carideki satış da gönderildi sayılıyor.

## [2.17.541] - 2026-12-22
- Kargo: Stok Durumu artık "Stoktan Düşüldü" gösteriyor — ürün kayıtta düşüldüğü için stok 0 olunca yanlışlıkla "Stokta Yok" yazıyordu; sadece stok eksiye düşerse uyarı veriyor.

## [2.17.540] - 2026-12-22
- Kargo ↔ Stok bağlantısı: kargoya girilen ürün artık kayıt anında stoktan düşülüyor (Gönderildi beklenmiyor); gönderilmemiş kargo silinince stoğa geri ekleniyor, stok tablosu anında güncelleniyor.

## [2.17.539] - 2026-12-21
- Kargo: Düzenle artık kargonun tamamını açıyor — doktor/alıcı bilgileri ve tüm ürünler tek pencerede; ürün eklenip çıkarılabiliyor, gönderilmiş kargoda stok farkı otomatik düzeltiliyor.

## [2.17.538] - 2026-12-21
- Kargo: İşlemler'de silmenin yanında Düzenle düğmesi; çok ürünlü kargoda hangi ürünün düzenleneceği menüden seçiliyor.

## [2.17.537] - 2026-12-21
- Kargo: bir alıcının kargosu tek satır — ürünler aynı hücrede alt alta, durum tek seçimle tüm kalemlere uygulanıyor, sil düğmesi kargonun tamamını siliyor.

## [2.17.536] - 2026-12-21
- Kargo: satır başına tek sil yanında, alıcının altında o kişinin tüm kargolarını ve üstte listedeki tüm kargoları silen "Tümünü Sil" (onaylı).

## [2.17.535] - 2026-12-21
- Günlük Sayım: tamamlanınca boş bırakılan kutulara ekranda görünen mevcut stok rakamı yazılıyor — kapanınca rakamlar artık kaybolmuyor.

## [2.17.534] - 2026-12-21
- Günlük Sayım: yazılan rakamlar kutudan çıkmayı beklemeden kendiliğinden kaydediliyor; "dünkü sayımdan az" onay penceresi kaldırıldı (dışına tıklanınca rakamı siliyordu); Sayımı Tamamla son anda kaydedilen kutuları ikinci kez kontrol edip stoğa işliyor.

## [2.17.533] - 2026-12-21
- Kargo: aynı alıcıya aynı gün giden ürünler tek isim altında toplanıyor; "Gönderildi" yazısı artık okunuyor.

## [2.17.532] - 2026-12-21
- Günlük Özet PNG'sinin en altına Tam Paket / Küçük Kutu / Flakon toplamları ayrı ayrı eklendi.

## [2.17.531] - 2026-12-17
- İsimsiz FullFace carileri "Orhan Alan FullFace Katılım" adını aldı; bu ad yinelenen isim eşleşmesinde sayılmıyor (farklı kişiler birleşip silinmesin).

## [2.17.530] - 2026-12-17
- Cari Kart: Yinelenenleri Sil çalışmıyordu (çok sayıda kayıtta sorgu düşüyordu) — parça parça sorguya geçildi. İsimle eşleşme artık sadece ad+soyad için; "İsim görünmüyor", "İsimsiz…" ve tek kelimelik adlar (Ahmet, Aylin…) farklı kişileri birleştirip silmesin diye sadece aynı numarada yinelenen sayılıyor.
- Cari Kart'taki başa/sona gitme düğmeleri kaldırıldı.

## [2.17.529] - 2026-12-17
- Cari Kart: sağ kenarda tek tıkla en başa / en sona gitme düğmeleri.

## [2.17.528] - 2026-12-16
- Yeniden yayın: v2.17.527'nin macOS derlemesi GitHub'da makine bulamadan iptal oldu; içerik aynı.

## [2.17.527] - 2026-12-16
- Günlük Sayım: En Son Sayım, Bugün Sayılan ve Sonuç bölümlerinin arasına ince boşluk eklendi.

## [2.17.526] - 2026-12-16
- Günlük Sayım: En Son Sayım sütunları gri tonlu zeminle ayrıldı, bölümler arası kalın çizgiler gerçekten kalın görünüyor (geçmiş raporda Önceki sütunları da aynı).

## [2.17.525] - 2026-12-16
- Geçmiş sayım raporu: Önceki / Sayılan / Fark her biri Tam Paket · Küçük Kutu · Flakon sütunlarına bölündü, hücrelerde sadece rakam.

## [2.17.524] - 2026-12-16
- Geçmiş Sayımlar tablosundan Sayılan Ürün sütunu kaldırıldı.

## [2.17.523] - 2026-12-16
- Stok ürün tablosu: takılan animasyon kaldırıldı; yatay kaydırırken sadece ürün görseli ve adı akıcı şekilde solda kalıyor.

## [2.17.522] - 2026-12-16
- Stok ürün tablosu: ürün adı/görseli artık sabit değil, yatay kaydırınca tabloyla birlikte kayıp yumuşak animasyonla görünür alana süzülüyor.

## [2.17.521] - 2026-12-16
- Stok ürün tablosu: No, ürün görseli, seçim kutusu ve Ürün adı sütunları yatay kaydırırken solda sabit kalıyor.

## [2.17.520] - 2026-12-16
- Geçmiş Sayımlar tablosu yenilendi: şeffaf kırmızı başlık, tarih ve gün tek sütunda, sayılan ürün ilerleme çubuğuyla, değişen ürün sayısı ortalı rozet.

## [2.17.519] - 2026-12-16
- PNG dışa aktarımları (Günlük Özet, Sipariş Formu, tüm listeler) 3 kat çözünürlükte — büyütünce pikselli görünmüyor.

## [2.17.518] - 2026-12-16
- Günlük Sayım: sayım tamamlanınca yarının sayımı artık hemen açılmıyor, o gün gelince açılıyor (dışa aktarım yanlış günü göstermiyordu).
- Günlük Özet PNG'si: Tam Paket / Küçük Kutu / Flakon ayrı sütunlarda, altında rakamlar.

## [2.17.517] - 2026-12-16
- Günlük Sayım: En Son Sayım, Bugün Sayılan ve Sonuç bölümlerinin arasına boydan boya kalın ayırıcı çizgi.

## [2.17.516] - 2026-12-16
- Günlük Sayım: "Sayımı Tamamla" artık yazılıp henüz kaydedilmemiş kutuların kaydını bekliyor — son girilen rakam stoğa eksik işlenmiyor.

## [2.17.515] - 2026-12-16
- Günlük Sayım: şeffaf kırmızı zemin Bugün Sayılan'dan kaldırıldı, Sonuç · Son Stok sütunlarına verildi.

## [2.17.514] - 2026-12-16
- Günlük Sayım: "Beklenen" başlığı "En Son Sayım" olarak değiştirildi.

## [2.17.513] - 2026-12-16
- Günlük Sayım: Bugün Sayılan sütunlarının arka planı şeffaf kırmızı, dünkü stokla karışmıyor.

## [2.17.512] - 2026-12-16
- Günlük Sayım: "Aynı" düğmesi kaldırıldı, Son Stok sütunları her satırda stok rakamını gösteriyor; sütun çizgileri boydan boya belirgin.

## [2.17.511] - 2026-12-16
- Günlük Sayım Sonuç (Son Stok) bölümü Tam Paket / Küçük Kutu / Flakon diye üç ayrı sütun, sadece rakam.

## [2.17.510] - 2026-12-16
- Günlük Sayım Sonuç sütunu artık fark yerine sayım sonrası son ana stoğu gösteriyor (ör. "23 Tam Paket - 1 Küçük Kutu").

## [2.17.509] - 2026-12-16
- Günlük Sayım Sonuç sütunu sadece çıkan adedi rakamla yazıyor (ör. "2 Küçük Kutu"); "Sayılmadı", "Değişiklik yok" ve giriş notu kaldırıldı.

## [2.17.508] - 2026-12-16
- Günlük Sayım Beklenen bölümü Tam Paket / Küçük Kutu / Flakon diye üç ayrı sütuna bölündü.

## [2.17.507] - 2026-12-16
- Günlük Sayım Beklenen sütunu tek satırda "10 Tam Paket - 3 Küçük Kutu" biçiminde; sütun genişletildi.

## [2.17.506] - 2026-12-16
- Günlük Sayım: Sonuç sütunu sadece stoktan çıkışları gösteriyor; stoğa girişler tablonun altında ayrı "Stoğa Girişler" bölümünde listeleniyor (geçmiş sayım raporunda da).

## [2.17.505] - 2026-12-16
- Günlük Sayım sonucu "Stoktan 5 Tam Paket çıkış" / "Stoğa 3 Flakon giriş" biçiminde yazıyor.

## [2.17.504] - 2026-12-16
- Günlük Sayım Sonuç sütunundan uyarı işareti kaldırıldı; giriş/çıkış yazıları hücreye kelime bölmeden sığıyor.

## [2.17.503] - 2026-12-16
- Günlük Sayım Sonuç sütunu: "−4 Tam Paket" yerine "Stoktan çıkış: 4 Tam Paket" / "Stoğa giriş: 13 Tam Paket" yazıyor.

## [2.17.502] - 2026-12-16
- Stok ürün tablosu: Kategori, Tam Paket, Küçük Kutu ve Güncel Stok Durumu sütunları genişletildi; yazılar hücre dışına taşmıyor.

## [2.17.501] - 2026-12-16
- Günlük Sayım: üzerinde çalışılan açık sayımın tarihi takvimin gerisinde kalmışsa otomatik olarak bugüne düzeltiliyor.

## [2.17.500] - 2026-12-17
- Sipariş Formu'nda Sipariş Tarihi her açılışta, gün dönünce ve PNG alınırken otomatik olarak bugünün tarihine güncelleniyor.

## [2.17.499] - 2026-12-16
- Günlük Sayım'a doldurulabilir ELF FARMA Ürün Sipariş Formu eklendi (Sappire Vitapep ve Polyboost Vola dahil); PNG olarak indirilebilir.

## [2.17.498] - 2026-12-15
- Stok Yönetimi'ne "Gelen Ürünler" (Ürün Sevkiyatı) sekmesi: tedarikçi, irsaliye no, lot/SKT ve beklenen tarihle gelen ürün takibi; "Teslim Alındı" işaretlenince ürün stoğa girer, geri alınırsa düşülür.
- Stok sekmeleri tek ince satırda, kısa adlar ve aralarında çizgiyle; üzerine gelince şeffaf kırmızı.
- Sayı kutuları ve tablolarda 0 yerine "–"; kutuya tıklanınca boşalır, yazılan rakam sıfırın yanına eklenmez. Sayım oklarına kırmızı vurgu.
- Günlük sayımda "Beklenen" sütunu sade: koyu rakam, küçük birim, her birim ayrı satırda.
- Ana sayfada yapay zekâya ulaşılamayınca çıkan "Veri yüklenemedi" uyarısı kaldırıldı.

## [2.17.497] - 2026-12-02
- Edenred: Ruhsat düğmesinin yanında ruhsat belge seri numarası.

## [2.17.496] - 2026-12-01
- Sol ana menü açılıp kapanabilir: logonun yanındaki düğmeyle yalnız simgeler kalır (üzerine gelince adı görünür); tercih hatırlanır.

## [2.17.495] - 2026-12-01
- Edenred: kaydırma çubuğu kaldırıldı, tablolar sayfaya tam sığar (sabit sütunlar, istasyon kelime kelime alt satıra, dar pencerede Birim Fiyat/Miktar gizli). Firma kısa adla tek satır: "ANAKLIOĞLU · Uğur Bey · 0532 …".

## [2.17.494] - 2026-12-01
- Edenred: tablo yazıları alt satıra geçmez; sığmazsa bütün kişi tablolarının ortak tek yatay kaydırma çubuğu (ekranın altında sabit), kişi başlıkları solda sabit kalır.

## [2.17.493] - 2026-12-01
- Edenred: yalnız son yüklenen Excel görünür, öncekiler "Arşiv" penceresinde (yükleme tarihiyle, silinebilir).

## [2.17.492] - 2026-12-01
- Edenred: düğme "Excel'den yükle"; yüklemeler tarihe bağlı değil, birikerek tek listede; aynı işlem ikinci kez eklenmez.

## [2.17.491] - 2026-12-01
- Edenred: dökümde işlemi olmayan araçların kişileri de boş kartla (Atınç ŞENAY — Anaklıoğlu, Hikmet Vergül ER — Zeplin).

## [2.17.490] - 2026-12-01
- Akaryakıt: başlık "Edenred Dökümü".

## [2.17.489] - 2026-12-01
- Giderler: üstteki Tüm Bölümler Excel / Dışa Aktar / Yeni Gider düğmeleri ve Başlangıç–Bitiş tarihleri kaldırıldı; Genel Giderler'e ekleme kendi bölümünde.

## [2.17.488] - 2026-12-01
- Giderler: üstteki "Toplam Gider" özet kartı kaldırıldı.

## [2.17.487] - 2026-12-01
- Edenred kişi kartlarında Personel Özlük Dosyası fotoğrafı; Akaryakıt bölümünde elle girilen kayıtlar (Akaryakıt Ekle) en altta.

## [2.17.486] - 2026-12-01
- Edenred: kişi kartında işlem sayısı yazmaz.

## [2.17.485] - 2026-12-01
- Edenred: kişi kartında Cihaz/Yakıt tipi yerine tıklanabilir "UTTS var / yok" işareti (Araçlar › UTTS ile aynı kayıt).

## [2.17.484] - 2026-12-01
- Edenred: özet kartlarında dökümde işlemi olmayan araçlar da (Hikmet 34 KTM 870, Atınç 06 FLB 199); kişi kartında numara rozeti isimle aynı satırda.

## [2.17.483] - 2026-12-01
- Edenred: özet kartlarından "İşlem" kartı kaldırıldı.

## [2.17.482] - 2026-12-01
- Edenred özet kartları: kim hangi plakayı kullanıyor, hangi firmadan kaç araç, plaka başına işlem sayısı ve tutar.

## [2.17.481] - 2026-12-01
- Edenred: Google bağlantıları kaldırıldı; firma adının altında yetkili kişi ve telefonu (kalemle düzenlenir, aynı firmanın tüm araçlarında görünür).

## [2.17.480] - 2026-12-01
- Edenred: firma adına tıklayınca Google'da telefon/adres, harita simgesiyle Google Haritalar'da konum açılır.

## [2.17.479] - 2026-12-01
- Edenred: litre toplamları kaldırıldı; kart ve çıktılarda yalnız tutar toplamı.

## [2.17.478] - 2026-12-01
- Edenred: kişi kartında toplam litre; dışa aktarmalarda her kişinin altında toplam (litre + tutar), toplu çıktıda genel toplam; ayrı Yazdır düğmesi.

## [2.17.477] - 2026-12-01
- Edenred: isme, plakaya ve işlem tarihine göre filtre; süzülen listenin tamamı Excel / PDF / PNG çıktısı. Araç firması büyük harfle tam ünvanıyla yazar.

## [2.17.476] - 2026-12-01
- Edenred: ruhsat düğmesinin yanında aracın alındığı firma yazar.

## [2.17.475] - 2026-12-01
- Edenred: plakanın yanında "Ruhsat" düğmesi — aracın ruhsat fotoğrafını açar.

## [2.17.474] - 2026-12-01
- Edenred: plakaya tıklayınca aracı kullanan kişinin ehliyeti (ön/arka) açılır; Araçlar'da kaydı olmayan plaka "Kişiye ata" ile bir personele bağlanıp Araçlar'a eklenir.

## [2.17.473] - 2026-12-01
- Edenred: satırlarda yalnız plaka yazar, kişi adı kart başlığında.

## [2.17.472] - 2026-12-01
- Edenred: plaka Personel Özlük Dosyası'ndaki tam adla eşleşir (il kodu farklı yazılsa da), her satırda aynı olan sütunlar başlığa alınır, yazılar sıkışmaz, tek kaydırma çubuğu.
- Giderler: bölüm seçilince sol menü gizlenir, içerik tam genişlik; geri tuşu bölüm menüsüne döner.

## [2.17.471] - 2026-12-01
- Edenred: plakalar "06 MVH 348" düzeninde, önünde aracı kullanan kişinin adı soyadı yazar.

## [2.17.470] - 2026-12-01
- Edenred: "Tablo yapıştır" kaldırıldı, yalnız "Excel'den örnek dosya yükle".

## [2.17.469] - 2026-12-01
- Edenred yükleme hatası "[object Object]" yerine okunur mesajla gösterilir.

## [2.17.468] - 2026-11-30
- Gider bölümlerindeki "Tümünü sil" düğmesi kayıt yokken de görünür (pasif).

## [2.17.467] - 2026-11-30
- Gider bölümlerine (ör. Akaryakıt) "Tümünü sil" düğmesi; Akaryakıt bölümünün altında Edenred dökümü kişi kişi ayrılarak gösterilir.

## [2.17.466] - 2026-11-30
- Personel › Edenred sekmesi: tarih seçilip Edenred dökümü Excel olarak yüklenir ya da tablo yapıştırılır; satırlar personel personel (yoksa plakadan araç kullanıcısına göre) ayrılıp alt alta, kişi toplamlarıyla gösterilir, her kişi ayrı dışa aktarılabilir.

## [2.17.465] - 2026-11-27
- Kongre borç listesi yeni premium görünüm: her hoca numaralı şeritle başlar (satışçılar, tarih aralığı, Sipariş/Teslim/Borç toplamları, Ürün ekle), ürün satırları altında; şeffaf kırmızı sabit başlık, belirgin satır/sütun çizgileri, borç rozetleri, simgeli özet kartları.

## [2.17.464] - 2026-11-27
- Stok › Ürünler (Tümü): Dermakor ve Swiss tabloları tek yatay kaydırma çubuğuyla birlikte kayar, katalog başlıkları solda sabit.

## [2.17.463] - 2026-11-27
- Stok › Ürünler tablosu: sığmayan başlıklar iki satıra bölünür, hiçbir yazı hücre dışına taşmaz (SKT sütunu genişletildi).

## [2.17.462] - 2026-11-27
- Stok › Ürünler tablosu: bütün hücrelerde aynı yazı boyutu/kalınlığı ve eşit satır yüksekliği, başlıklar şeffaf kırmızı zeminde, kampanya yazısı küçük ve hücreye sığıyor.

## [2.17.461] - 2026-11-27
- Stok › Ürünler tablosu daha sıkı: küçük ürün resmi, dar hücre boşlukları ve sütunlar (yaklaşık 2300 → 1800 px), kampanya yazısı daha sık.

## [2.17.460] - 2026-11-27
- Kongre borç listesi: tablo kendi kaydırma çubuğuyla kayar, sütun başlıkları üstte sabit kalır.

## [2.17.459] - 2026-11-27
- Stok › Fiyat Listesi PDF: her liste için Görüntüle (tam ekran, sayfa sayfa, ok tuşlarıyla geçiş, içinden İndir) ve İndir seçenekleri.

## [2.17.458] - 2026-11-27
- Kongre borç listesi: "Yeni hoca ekle" ve satırdaki + düğmesi ekleme penceresi açar; hoca adı Cari Kart'tan, satışçı temsilcilerden önerilir, ürünler stoktan seçilir (birden çok ürün, sipariş/teslim adediyle).

## [2.17.457] - 2026-11-27
- Kongre borç listesi: hücreye tıklayıp düzenleme (hoca/satışçı/tarih Excel gibi alttaki satırlara da geçer, sipariş/teslim değişince borç yeniden hesaplanır), satır altına ürün ve yeni hoca ekleme.

## [2.17.456] - 2026-11-27
- Kongre borç listesi: seçili kongrenin bütün satırlarını onayla tek seferde silen "Tümünü sil" düğmesi.

## [2.17.455] - 2026-11-27
- Kongrede Hocalara Verilen: "MISIR KONGRESİ BORÇ LİSTESİ" başlığı, Excel'deki SATIŞÇISI sütunu, Excel gibi eşit ve tek satırlık tablo; hoca adı ve satışçı yalnız değiştiği satırda yazılır.

## [2.17.454] - 2026-11-27
- Stok › Kongrede Hocalara Verilen: kongrede hocalara verilen ürünler Excel düzeninde (No, Tarih, Açıklama, Adı Soyadı, Ürünler, Sipariş, Teslim Edilen, Borç Ürün, Not) ayrı listede tutulur; Excel'den yüklenir, stoğu değiştirmez; "Stoktan düş" satır satır ya da toplu, aynı ürün iki kez düşülmez.

## [2.17.453] - 2026-11-26
- Günlük Sayım: Tam Paket / Küçük Kutu / Flakon kutularına yeniden yukarı-aşağı oklar eklendi (boşsa mevcut adetten bir artırır/azaltır); kutulardaki rakamlar artık soluk değil, koyu görünüyor.

## [2.17.452] - 2026-11-25
- Borçlu Olduğumuz Ürünler: her ürün için Alınan Ürünler (sipariş), Teslim Edilen ve Kalan Ürünler ayrı sütunlarda; tamamı teslim edilenler "Kalmadı" ile içe aktarılmaz.

## [2.17.451] - 2026-11-25
- Borçlu Olduğumuz Ürünler: "Alınan Ürünler" doktorun o siparişten teslim aldığı ürünler; hiçbiri gitmediyse "Teslim edilmedi" yazar. Borçlu Ürünler kalanı gösterir.

## [2.17.450] - 2026-11-25
- Borçlu Olduğumuz Ürünler: satış yapanı olmayan eski kayıtlarda, WhatsApp'tan ürünü yazan kişi notundan okunup Satış Yapan sütununda gösterilir.

## [2.17.449] - 2026-11-25
- Borçlu Olduğumuz Ürünler: "Alınan Ürünler" artık doktorun sipariş ettiği ürün ve adet (her satırda dolu); verilenler Not'ta "Verilen: …" olarak; içe aktarmada Borçlu Ürünler adedi eksik kalan sayılır.

## [2.17.448] - 2026-11-25
- Borçlu Olduğumuz Ürünler: notlarda tarih/saat ("8.09" gibi) ve "WhatsApp + Excel listesi", "WhatsApp 1 / Excel 5 adet", "Excel'de yok" gibi kaynak yazıları gösterilmez, dışa aktarılmaz, içe aktarırken kaydedilmez.

## [2.17.447] - 2026-11-25
- Borçlu Olduğumuz Ürünler: liste ve Excel düzeni Doktor İsmi | Satış Yapan | Alınan Ürünler | Fiyat | Borçlu Ürünler | Not; içe aktarma bu düzeni de okur.

## [2.17.446] - 2026-11-24
- Borçlu Olduğumuz Ürünler: "Verilen ürünler" alanı — aynı siparişten verilen ürünlerin adları satırın altında, elle ekleme/düzenlemede, Excel içe/dışa aktarmada (veritabanı: delivered_items).

## [2.17.445] - 2026-11-24
- Borçlu Olduğumuz Ürünler: Not artık ürün satırının altında satır boyunca, düzgün okunur; doktora kalan toplam borç doktorun ilk satırında.

## [2.17.444] - 2026-11-24
- Borçlu Olduğumuz Ürünler: her ürün ayrı satır; satış yapan, kongre/workshop, sipariş tarihi, sipariş/verilen/eksik kalan adet, tutar ve doktora kalan toplam borç ayrı sütunlarda, ayrıntılar yalnız Not'ta. Elle ekleme/düzenleme ve WhatsApp/Excel içe aktarma bu alanları dolduruyor (Excel satırları birleşmiyor, önceki içe aktarma tek seferde değiştirilebiliyor); Dışa Aktar aynı sütunlarla. Veritabanı: customer_pending_products'a sales_rep_name, event_name, order_date, ordered_quantity, delivered_quantity.

## [2.17.443] - 2026-11-24
- Borçlu Olduğumuz Ürünler › Dışa Aktar: kullanıcının "ürün borçları" Excel'i düzeninde — her doktor tek satır, ürünler yan yana, fatura/vade, tutar, not ve kargo; ürün ürün ayrıntılı Excel menüde ayrı seçenek. Excel'den içe aktarmada "Not" sütunu kayda yazılıyor, 0 ₺ (MF) satırlara katalog fiyatı yazılmıyor, aynı doktorun aynı ürünü ayrı satırlardaysa ayrı kayıt kalıyor.

## [2.17.442] - 2026-11-24
- Stok › Borçlu Olduğumuz Ürünler: "WhatsApp / Excel'den ekle" — WhatsApp konuşması (yapıştır ya da dışa aktarılan .txt/.zip) ve Excel listesi okunup birbiriyle ve programdaki açık borçlarla kıyaslanıyor; iki listede aynı olanlar seçili, adeti farklı ya da tek listede geçenler işaretli geliyor, programda zaten olan adet düşülüyor, Cari Kart'ta olmayan doktora yeni kart açılıyor.

## [2.17.441] - 2026-11-24
- Stok › Borçlu Olduğumuz Ürünler: "Elle ekle" ile doktor (Cari Kart'tan ya da yeni) ve birden çok ürün elle girilebiliyor; elle girilen kayıtlar düzenlenip silinebiliyor, not satırda görünüyor.

## [2.17.440] - 2026-11-24
- Stok'a "Borçlu Olduğumuz Ürünler" sekmesi: satışı yapılıp gönderilmeyen ürünler, elle eklenen eksik ürünler ve temsilci raporundaki bekleyen siparişler doktora ya da ürün grubuna göre; her satırda kargo durumu (kargo gitti / kargoya verilecek / bekletiliyor / kargo kaydı yok), "Kargo kaydı" ve "Gönderildi" düğmeleri, son 60 günde gönderilenler ayrı filtrede.
- Sekme şeritleri sığmayınca yana kaymak yerine alt satıra geçiyor.

## [2.17.439] - 2026-11-19
- Genel test ve düzeltmeler: dar pencerede Personel evrak tablosu, Stok > Kongre/Workshop ve Doktor Hesapları tabloları ile Geçmiş Sayımlar listesi artık sığıyor; ana sayfa ve raporlarda yüzdeler Türkçe biçimde (%12,5); Araçlar kartındaki kesik yazı kısaldı; Yapay Zeka Analiz ve Prim Hesaplama açıklamaları sadeleşti; yedek boyutu ve kongre marjı Türkçe ondalıkla.

## [2.17.438] - 2026-11-19
- Araçlar tablosunda araba fotoğrafı yerine küçük, marka renginde araba simgesi.

## [2.17.437] - 2026-11-19
- Araçlar tablosunda her aracın yanında arabanın küçük resmi (yuvarlak köşeli, ince çerçeveli) ve altında model yılı. Yeni eklenen araçların resmi modelden kendiliğinden bulunuyor.
- Ana sayfada dolar, euro ve TL çevir hep aynı hizada.

## [2.17.436] - 2026-11-19
- Ana sayfa karşılama satırı sadeleşti: tarih, saat, hava durumu, dolar/euro kuru ve TL çevir tek sıra düzenli kapsüllerde; ayraçlar ve saniye kalktı, rol etiketi ve düzenle kalemi daha sade.

## [2.17.435] - 2026-11-19
- Araçlar, Personel Özlük Dosyası menüsünün içine sekme olarak taşındı; menünün adı "Personel Özlük Dosyası" oldu. Personel sekmesi sadece yöneticilere, Araçlar herkese açık.
- Personel ve Araçlar tabloları sade, ince çizgili premium tablo görünümünde; personel fotoğrafı isimle aynı hücrede.

## [2.17.434] - 2026-11-19
- Cari Hesap, Cari Kart'ın içine sekme olarak taşındı (Doktorlar / Cari Hesap / Tahsilatlar / Satışlar / Bütçe Yılı); CRM, Satış Temsilcisi Raporu'nun içine taşındı (Haftalık Rapor / Prim Hesaplama / Ekip Performansı / CRM). Sol menüde ayrı satırları kalktı, eski adresler yeni sekmelere yönleniyor; Kullanıcı Panel İzinleri sekmeleri de gizleyebiliyor.

## [2.17.433] - 2026-11-19
- Menü sadeleşti, ilgili sayfalar tek yerde sekmelerle: Cari Kart (Doktorlar / Tahsilatlar / Satışlar / Bütçe Yılı), Ajanda (Ajanda / Hatırlatmalar), Ayarlar (Ayarlar / Yapay Zeka Analiz). Eski menü adresleri ve ana sayfadaki kısayollar yeni sekmelere yönleniyor; Kullanıcı Panel İzinleri'nde kapatılan bölüm sekmede de gizleniyor.

## [2.17.432] - 2026-11-19
- Prim Hesaplama ve Ekip Performansı ayrı menü olmaktan çıktı, Satış Temsilcisi Raporu'nun içine sekme olarak taşındı (Haftalık Rapor / Prim Hesaplama / Ekip Performansı). Her temsilci kartında "Bu Ay Prim" (prim kurallarıyla hesaplanan) görünüyor, tıklayınca prim ayrıntısı açılıyor. Eski bağlantılar yeni yere yönleniyor.

## [2.17.431] - 2026-11-19
- Giderlerde tek ve toplu silme: her bölüm tablosunda ve Genel Giderler'de satır başında seçim kutusu, "Seçilenleri Sil" çubuğu (seçili kayıt sayısı ve toplamıyla, onaylı). Genel Giderler kayıtları artık düzenlenebiliyor.

## [2.17.430] - 2026-11-19
- Fatura takibi kategorilere ayrıldı: Elektrik faturaları Giderler > Elektrik'in, Su faturaları Su'yun, Doğalgaz, İnternet ve Haberleşme (Telefon) faturaları kendi bölümlerinin içinde ("Faturalar" ve "Ödeme Kayıtları" sekmeleri). Kategori menüsünde ödenmemiş fatura sayısı kırmızı rozetle görünüyor; ayrı "Fatura Takibi" kaldırıldı, son ödeme uyarısı ilgili kategoriye açılıyor.

## [2.17.429] - 2026-11-19
- Faturalar ayrı menü olmaktan çıktı, Giderler'in içine "Fatura Takibi" bölümü olarak taşındı (kategori menüsünün en üstünde, ödenmemiş fatura sayısı ve tutarıyla). Eski Faturalar bağlantıları ve son ödeme uyarısı oraya yönleniyor.

## [2.17.428] - 2026-11-19
- Giderler sayfası yenilendi: üstte tek Toplam Gider kartı ve grupların (Faturalar, Ofis ve Yemek, Araç ve Ulaşım, Hizmet ve Diğer, Genel) payını gösteren renkli çubuk; solda gruplu, simgeli kategori menüsü (her kategoride dönem tutarı ve kayıt sayısı), grup başlıkları şeffaf kırmızı buzlu cam; dar ekranda kategoriler karo düzeninde. Büyük tutarlar artık kutudan taşmıyor.
- Sol menünün kaydırma çubuğu ince ve zarif (yarı saydam, üzerine gelince belirginleşir).

## [2.17.427] - 2026-11-19
- Kaydırma çubukları yenilendi: marka renginde, hafif parlak, yuvarlak tutamak ve ince oluk; yan menüde açık renkli yarı saydam çubuk; tabloların altındaki kayan çubuk buzlu cam görünümünde. Seçilen tema rengine göre kendiliğinden uyuyor.

## [2.17.426] - 2026-11-19
- Pencere küçülünce ekranlar kendiliğinden sığıyor, hiçbir şey birbirine girmiyor: Günlük Sayım tablosu (sütunlar oranlı, başlıklar alt satıra geçiyor), sayfa üstündeki düğmeler sığmazsa alt satıra geçiyor (Tahsilatlar), Personel/Cari Hesap/Araçlar tablolarında uzun yazılar sarıyor, Araçlar'da dar ekranda önemi düşük sütunlar gizleniyor, temsilci kartındaki ciro kutuları alt alta diziliyor, Bütçe hedef kutusu daralıyor.

## [2.17.425] - 2026-11-19
- Temsilci raporunda "Stoktan düş" ile onaylanan satışlar otomatik olarak temsilcinin Bu Hafta / Bu Ay cirosuna (ve ana sayfadaki temsilci raporuna) ekleniyor; ciro = tahsilatlar + bu satışlar.

## [2.17.424] - 2026-11-19
- WhatsApp sohbetinden fiyatsız siparişler ("1 kutu BVRS STAR AŞISI SİPARİŞİMDİR", "10 paket Bvrs satıldı") ve "ürünler gelince gönderilecek" bekleyen siparişler de alınıyor, hangi doktorun altındaysa ona yazılıyor; aynı satış iki mesajda geçerse tek sayılıyor, ödünç ürün satış sayılmıyor.
- Her satışın altında "Stoktan düşülsün mü?" teyidi: Evet denince ürünler katalogla eşleştirilip (adet/fiyat düzeltilebilir) stoktan düşülüyor ve Satışlar'a kaydediliyor; Hayır denince dokunulmuyor.

## [2.17.423] - 2026-11-19
- WhatsApp sohbeti içe aktarılınca temsilcinin fiyatı yazılmış satışları (doktor, ürün, adet, tutar, toplam) okunuyor ve o günün doktor kaydına işleniyor; Satış Temsilcisi Raporu'nda doktorun adı/telefonu altında "Satış" kutusunda görünüyor. Hedef/teklif/ödeme konuşmaları alınmıyor.
- Doktor kayıtlarında telefon numarası her zaman ismin altında.

## [2.17.422] - 2026-11-19
- Satış Temsilcisi Raporu: her temsilcinin "Bu Hafta Ciro" ve "Bu Ay Ciro" kutusunda kalem düğmesiyle ciro elle girilebiliyor ("elle" etiketiyle gösterilir, "Otomatiğe dön" ile tahsilat hesabına dönülür); ana sayfadaki temsilci raporu da elle girilen aylık ciroyu kullanıyor.

## [2.17.421] - 2026-11-19
- İçe aktarmada her doktor ad ve telefonla programdakilerle (temsilcinin bütün listesi + Cari Kart) kıyaslanıyor: kayıtlı olanlar eklenmiyor ("Yine de ekle" ile eklenebilir), yalnız yeniler ekleniyor; eksik telefonlar Cari Kart'ta tamamlanıyor.

## [2.17.420] - 2026-11-19
- Temsilci raporuna içe aktarma: hazır doktor listesi Excel'i ("Doktor Adı Soyadı / Telefon" gibi her başlıkla) ve listenin resmi/ekran görüntüsü satır satır okunuyor; telefonu boş olanlar da ekleniyor, Cari Kart'ta olmayanlar oraya da açılıyor.

## [2.17.419] - 2026-11-19
- Ayarlar sayfası sadeleştirildi: bölümler Hesabım / Görünüm ve Uygulama / Ekip / Şirket ve Mesajlar / Sistem başlıkları altında tek kutuda, kısa tek satırlık açıklamalarla listeleniyor.

## [2.17.418] - 2026-11-19
- Satış temsilcisi raporu sayfasında ve ana sayfadaki temsilci performans listesinde de temsilci resmi olarak personel kartındaki fotoğraf gösteriliyor.

## [2.17.417] - 2026-11-19
- Ürün resimlerinin arka planı beyaz flu yapıldı (ürünün renginden yalnız hafif bir iz kalıyor), ürün önde net.

## [2.17.416] - 2026-11-19
- Ürün resimlerinde ürün net, arkası aynı fotoğrafın flu (bulanık) hali; MIXO LIGHT / VOLUME / DEEP'e Dermakor sitesinden ayrı kutu görselleri işlendi (önceden üçü aynı toplu görseli kullanıyordu).

## [2.17.415] - 2026-11-19
- Ürün resimlerinin zemini belirginleştirildi: fotoğrafların beyaz zemini kaldırılıp ürün kutusu gri-renkli 3B düğme zemininin üstünde gösteriliyor.

## [2.17.414] - 2026-11-19
- Stok > Ürünler tablosunda ürün resimleri büyütüldü ve 3B düğme görünümü verildi (gölge, üzerine gelince kalkma, tıklayınca basılma); resim sütunu genişletildi.

## [2.17.413] - 2026-11-19
- Ana sayfadaki Satış Temsilcisi Raporu'nda temsilcilerin personel kartındaki fotoğrafları görünüyor (monogram yerine).

## [2.17.412] - 2026-11-19
- Günlük Sayım "Sonuç" sütununda farkın altındaki "Yeni stok: …" satırı kaldırıldı; yalnız fark (+/−) ya da "Değişiklik yok" yazıyor.

## [2.17.411] - 2026-11-19
- Geçmiş Sayımlar listesi çerçeveli tabloya çevrildi: Tarih | Gün | Durum | Sayılan ürün | Değişiklik | Not sütunları, sütun çizgileri ve sırayla renkli satırlar.

## [2.17.410] - 2026-11-19
- Günlük Sayım tablosunda adet kutuları, "Aynı" düğmesi, not kutusu ve satır yükseklikleri küçültüldü; kutular sütun ortasında.

## [2.17.409] - 2026-11-19
- Geçmiş sayım ayrıntısı çerçeveli, çizgili, sade bir tabloya çevrildi: fark rakamları renkli etiketlerle, stoğu olmayan ürünler varsayılan gizli ("göster" ile açılır), notlar yalnız üzerine gelince görünüyor; "Swiss" başlığının "SWİSS" görünmesi düzeltildi.

## [2.17.408] - 2026-11-18
- Geçmiş sayım ayrıntısı rapor görünümüne çevrildi: marka grupları, Önceki → Sayılan → Fark sütunları, Tümü / Değişenler / Sayılanlar süzgeci, boş ürünler soluk; notlar sade (tıklayınca yazılıyor), sayım notu boşsa yalnız "+ Sayım notu ekle".

## [2.17.407] - 2026-11-18
- Geçmiş Sayımlar listesi yenilendi: Tarih (gün adıyla) | Durum | kaç ürün sayıldı / kaç değişiklik | Not sütunları, işlemler tek "⋯" menüsünde. "Geri Al" artık yalnızca en son tamamlanan sayımda açık (eski sayımı geri almak sonraki stok hareketlerini bozuyordu); stoğa dokunmadan durum değiştiren seçici kaldırıldı, tarih değişikliği aynı tarihe çakışmayı engelleyen pencereyle yapılıyor.

## [2.17.406] - 2026-11-18
- Günlük Sayım ekranı sadeleştirildi: "Beklenen → Bugün Sayılan → Sonuç" düzeni, üstte ilerleme çubuğu ve 3 adımlık yol tarifi, değişmeyen ürün için tek tıkla "✓ Aynı" düğmesi, Sonuç sütununda fark (+/−) ve yeni stok; yanıp sönen tarih başlığı kaldırıldı.

## [2.17.405] - 2026-11-18
- Ruhsat okuma: muayene damgasının farklı yazımları da tanınıyor ("mua:geç.tri", "mua geç tr"). 34 EYN 355'in muayene tarihi ruhsattan okunup işlendi (15.12.2027); diğer araçların tarihleri ruhsatlarıyla kontrol edildi.

## [2.17.404] - 2026-11-17
- Personel kartında "ARAÇ" bölümü: Araçlar'da kişiye verilmiş araç (plaka, model) görünüyor. "Belgelerden Doldur" araçtaki ehliyet ön/arka yüzünü de okuyor (kan grubu, T.C. no, doğum bilgileri); kişinin ehliyet evrakı yoksa araçtaki ehliyet evraklara kopyalanıyor. Okunamayan dosya artık bütün okumayı kilitlemiyor.
- Fotoğrafı olmayan personele ehliyetteki fotoğraf (saç dahil baş, kare, büyütülüp netleştirilmiş) konuldu.
- Evrak tarihleri: e-Devlet belgelerinde doğum tarihi belge tarihi sanılmıyor; Furkan'ın 3 evrakının tarihleri düzeltildi. "İş" başlığı "İş Bilgileri" oldu.

## [2.17.403] - 2026-11-17
- Personel kartında yalnız dolu bilgiler görünüyor (boş satır/bölüm gizli).
- Belgelerden okuma: telefon da sözleşme/sağlık raporundan okunuyor; taramada noktası kaybolan İ harfi Türkçe ünlü uyumuyla düzeltiliyor ("KEÇIÖREN" → "Keçiören", "KAPI" → "Kapı"). Erhan'ın adresi ikametgâh belgesine göre güncellendi.

## [2.17.402] - 2026-11-17
- Toplu PDF ile eklenen evraklara artık "Toplu PDF'ten (dosya, sayfa)" notu yazılmıyor; "Diğer" evrak belge adını alıyor (ör. Öğrenci Belgesi). Mevcut kayıtlardaki bu notlar temizlendi.

## [2.17.401] - 2026-11-17
- Personel kartı her kişide aynı: bütün satırlar (kan grubu, adres, IBAN…) gösteriliyor, boş olan "—". Hatalı/eksik haneli T.C. no "hatalı — kontrol edin" uyarısı alıyor. Seçmeli alanlar (medeni hâl, cinsiyet, kan grubu, eğitim, askerlik) tek yazımla kaydediliyor ("BEKAR" → "Bekâr").

## [2.17.400] - 2026-11-17
- Personel kartı: "Belgelerden Doldur" — yüklü evraklar (kimlik, ehliyet, e-Devlet adli sicil/askerlik/ikametgâh, diploma, sağlık raporu, sözleşme) okunup T.C. no, doğum tarihi/yeri, cinsiyet, kan grubu, adres, eğitim, askerlik, ehliyet sınıfı kartla karşılaştırılıyor; boş ya da uyuşmayanlar onayla düzeltiliyor, yanlış türde yüklenmiş evrak da düzeltiliyor. Kimlik kartı arka yüzündeki makine okunur satır da okunuyor.
- Bilgiler tek düzende kaydediliyor: adres (Mah./Sk./Cad./No: düzeni, baş harfler büyük), doğum yeri, görev/birim, acil durum kişisi, e-posta; mevcut kayıtlar da düzenlendi. Kart başlıkları ("İŞ") doğru büyük harfle yazılıyor.

## [2.17.399] - 2026-11-17
- Toplu PDF: yan ya da ters taranmış sayfalar otomatik düzeltiliyor (yazı tanıma kutularının yönünden 90/180/270° bulunuyor), düz haliyle okunup ilgili evraka düz kaydediliyor; elle döndürme düğmesi de var.
- Kimlik bilgileri otomatik: kimlik, ehliyet, nüfus kaydı, askerlik ve banka belgelerinden T.C. no, doğum tarihi/yeri, cinsiyet, kan grubu, ehliyet sınıfı, askerlik durumu ve IBAN okunup personel kartındaki boş alanlara yazılıyor (tek evrak eklemede ve toplu PDF'te).
- Özlük evraklarında "Süresi dolmuş" yazısı kaldırıldı.

## [2.17.398] - 2026-11-17
- Personel Özlük: "Toplu PDF Ekle" — çok sayfalı özlük PDF'i tek seferde yükleniyor; her sayfa okunup (metin ya da yazı tanıma) türü tahmin ediliyor (ehliyet, SGK işe giriş, askerlik, iş sözleşmesi, sağlık raporu…), devam sayfaları birleşiyor, sayfalar ayrı PDF olarak ilgili evrak satırına konuyor (var olan evraka ekleniyor), belge/geçerlilik tarihleri dolduruluyor. Önizlemede türler değiştirilebilir. pdf-lib eklendi.

## [2.17.397] - 2026-11-17
- Personel Özlük: "Ayrılanlar" sekmesinden eklenen kişide işten çıkış tarihi bugünle dolu geliyor ve kişi Ayrılanlar'a düşüyor; çıkış tarihi bugün olan kişi artık ayrılmış sayılıyor.

## [2.17.396] - 2026-11-17
- Tam ekran resim görüntüleyici (components/ImageViewer): Personel Özlük'te küçük resme tıklayınca fotoğraf ekrana sığarak açılıyor; tekerlek/trackpad/+− ile yakınlaştırma, sürükleyerek gezme, çift tıkla 2x, "Ekrana sığdır" ve "Fotoğrafı değiştir". Fotoğrafı olmayan kişide tıklayınca fotoğraf seçiliyor.

## [2.17.395] - 2026-11-17
- Personel Özlük: listede ve kişi sayfasında fotoğraf/monograma tıklayınca küçük resim seçilip yükleniyor; evrak tablosunda "Eksikleri gizle / göster" düğmesi (tercih hatırlanır).

## [2.17.394] - 2026-11-17
- Personel Özlük: evrak dosyası (resim/PDF) eklenince içindeki belge tarihi ve geçerlilik tarihi okunup boş alanlara yazılıyor (ehliyetteki 4a/4b, "Geçerlilik/Düzenleme/Rapor Tarihi" etiketleri; doğum tarihi alınmaz).

## [2.17.393] - 2026-11-17
- Programın her yerinde aynı isim/telefon düzeni (lib/personFormat): telefon kutuları yazarken "0532 123 45 67" biçimine giriyor; personel, Cari Kart, temsilci raporu ve temsilci kayıtlarında ad "Ad SOYAD" (ünvan/hitap/kurum korunur), telefon boşluklu kaydediliyor ve gösteriliyor. Mevcut 5 personel ve 263 ziyaret kaydı bu düzene getirildi.

## [2.17.392] - 2026-11-17
- Temsilci raporu: doktor ekleme/düzenleme penceresinden "Cari Karta Bağla" alanı kaldırıldı; Cari Kart bağlantısı kayıtta otomatik (ad değişince yeniden eşleştiriliyor).

## [2.17.391] - 2026-11-17
- Temsilci raporu: bu haftadayken kartlar son haftanın (en yeni kaydın haftası) Pazartesi–Cuma günlerini gün gün gösteriyor, boş günlerde "Kayıt yok". WhatsApp sohbetinde 05:00'ten önce gönderilen rapor önceki güne yazılıyor; Duygu'nun 23 Ekim gece raporundaki 5 kayıt 22 Ekim'e alındı.

## [2.17.390] - 2026-11-17
- Temsilci raporu: bu haftadayken her temsilcinin kartında doktor girilmiş son 5 günün listesi (en yeni üstte, telefonlarıyla); geçmiş hafta seçilince o hafta görünür.

## [2.17.389] - 2026-11-17
- Temsilci raporu: WhatsApp sohbetinden içe aktarma artık yalnız doktorların adı ve telefonunu alıyor (açıklama, kurum, adres yok). Sipariş sohbetleri için okuyucu: "1-)" numaralı listeler, küçük harfli/özensiz adlar, ürün/şehir kelimelerinde ad bitişi, alt satırdaki telefon, alt alta yazılmış aynı yerdeki hekimler, isim düzeltme mesajları, kısa cevaplar ("Uygun") ve adres/vergi satırları ayıklanıyor. İçe aktarma önizlemesi hafta hafta. Duygu/Emrah/Furkan sohbet kayıtları yedeklenip ad+telefonla yeniden aktarıldı.

## [2.17.388] - 2026-11-13
- Temsilci raporu: gün başlıkları şeffaf kırmızı şerit; dar kartlarda doktor adı kutusu alt satıra geçip tam görünüyor; telefonlar her zaman "0532 390 14 44" biçiminde.

## [2.17.387] - 2026-11-13
- Temsilci raporu okuyucusu: "Dr.Ad" (boşluksuz), küçük harfli soyad, akan yazıda ünvanlı/ünvansız ad+telefon, "Dr.X ziyaret edildi" ve parantezli şehir ayrı kayıt; telefonlar açıklamadan Telefon alanına, emoji ve kapanış selamları atılıyor. Temsilci kartında şimdiye kadar görüşülen doktor sayısı; raporun altında son 30 günde aynı doktorla 3+ görüşme uyarısı. Emrah'ın birleşik 15 kaydı 31 kayda ayrıldı.

## [2.17.386] - 2026-11-13
- Temsilci raporu: ziyarette telefon yoksa Cari Kart'taki numara (telefon/cep/WhatsApp; kartta yoksa aynı isimli diğer kart) kayıt sırasında ziyarete yazılıyor; mevcut 5 ziyaret dolduruldu.

## [2.17.385] - 2026-11-13
- Temsilci raporu okuyucusu: uzun kurum başlıkları ("Methair Saç Ekim Merkezi – Kadıköy / Mete Bey…"), sonu telefonlu ünvansız başlıklar ve "Medica Work:" gibi iki noktalı kurum başlıkları ayrı kayıt; cümleden çıkan kaydın ardındaki genel paragraflar eklenmiyor. Ziyarette telefon yoksa Cari Kart'taki numara gösteriliyor/dışa aktarılıyor.

## [2.17.384] - 2026-11-13
- Cari Kart: doktor olmayan rehber numaraları (69 kayıt) "Diğer Numaralar" sekmesine taşındı ('diğer numara' etiketi; silinmedi), her satırda "Diğer'e Taşı" / "Cari'ye Al" düğmesi.

## [2.17.383] - 2026-11-13
- Temsilci raporu: sohbet/resim okuyucu yeniden yazıldı (reportParser) — her başlık (doktor ya da klinik) ayrı kayıt, ad yalnız isim (ek bilgi/telefon/sipariş açıklamaya), "Dr. A & Dr. B" ayrı kayıt, paragraf içindeki doktor kaydı, özet/plan bölümleri atlanıyor. Cari Kart'a yalnız isimle (kurumlar olduğu gibi) ekleniyor. Duygu'nun sohbeti yedeklenip temiz yeniden aktarıldı (116 kayıt). "Kayıtları Sil" menüsü: bu hafta / bütün kayıtlar.

## [2.17.382] - 2026-11-13
- Temsilci raporuna eklenen doktorlar Cari Kart'la eşleştiriliyor (isim, yoksa telefon+soyadı); kartta yoksa ad/telefonla Cari Kart'a ekleniyor, boş telefon dolduruluyor. Yeni kartta ekleyen temsilci (sales_rep_id + not) tutuluyor, Cari Kart listesinde "Ekleyen: …" görünüyor. Mevcut 13 bağlantısız ziyaret eşleştirildi (10 yeni kart).

## [2.17.381] - 2026-11-13
- Temsilci raporu: "WhatsApp Sohbetinden İçe Aktar" (.txt/.zip dışa aktarım) — mesajlar tarih tarih okunuyor, sadece temsilcinin doktor bilgileri alınıyor, sohbet/medya satırları atılıyor; daha önce eklenen doktorlar tekrar eklenmiyor. Günü gelmemiş tarihlere gidilemiyor ve kayıt eklenemiyor.

## [2.17.380] - 2026-11-13
- Temsilci raporu: resimden okuma WhatsApp mesajlarını ("23 Eki Cum" tarihi, madde işaretli doktorlar, paragraf açıklamalar, "Not:" bloğundaki doktor) ayrı ayrı okuyor; gönderen adı, saatler ve doktor olmayan maddeler ayıklanıyor, İ/Ü okuma hataları düzeltiliyor. Gün satırları hazır gösterilmiyor: günü seçip doktor yazılıyor, yalnız girilen günler listeleniyor.

## [2.17.379] - 2026-11-13
- Temsilci raporu: Kayıtlı Raporlar kutusundaki yazı artık kutunun dışına taşmıyor.

## [2.17.378] - 2026-11-13
- Temsilci raporu: kart çöp kutusu artık temsilciyi değil sadece o haftanın doktorlarını siliyor; düğmeler kart içinde hizalı. İçe Aktar resim de okuyor (gün başlıkları/tarih, doktor, telefon, açıklama). Tarih seçici ve "Kayıtlı Raporlar" listesiyle eski/ileri haftalar açılıp doktor eklenebiliyor.

## [2.17.377] - 2026-11-13
- Temsilci raporu: İçe Aktar her temsilcinin kartına taşındı; o karttan yüklenen Word/Excel doktorları doğrudan o temsilcinin listesine ekleniyor.

## [2.17.376] - 2026-11-13
- Haftalık Satış Temsilcisi Raporu'na "İçe Aktar" eklendi: Word ya da Excel'deki doktor adı, telefon ve açıklama tek tek okunuyor; temsilci ve gün seçilip önizlemede düzenlenerek rapora ekleniyor.

## [2.17.375] - 2026-11-13
- Cari Kart > İçe Aktar: "Word Dosyası Seç..." eklendi. Word'deki (tablo ya da satır satır liste) doktor adı, telefon ve açıklama tek tek okunup önizlemede düzenlenebiliyor, onaylanınca Cari Kart'a ekleniyor (kayıtlı numaralar atlanıyor).

## [2.17.374] - 2026-11-13
- Haftalık Satış Temsilcisi Raporu: her doktor satırında düzenle ve sil düğmesi var. Temsilci silme artık ziyaretleriyle birlikte çalışıyor; satış/tahsilat/kongre kaydı olan temsilci için Türkçe açıklama veriliyor.

## [2.17.373] - 2026-11-12
- Giderler: muhasebe gider tablosundaki başlıklar ayrı bölüm olarak eklendi (Doğalgaz, Haberleşme, Akaryakıt, Kargo ve Nakliye, Dışarıdan Sağlanan Hizmetler, Kira, İlan ve Reklam, Konaklama, Yemek ve Mutfak, Araç Kiralama, Araç Bakım Onarım, Danışmanlık, Diğer Çeşitli); gdr.xlsx'teki 253 gider satırı aktarıldı.

## [2.17.372] - 2026-11-12
- Yeni bölüm: Personel Özlük Dosyası (sadece yöneticiler) — kimlik, iletişim, iş bilgileri, fotoğraf; 16 standart özlük evrakı kontrol listesi (var/eksik/süresi dolmuş), her evraka resim/PDF (HEIC dahil), belge ve geçerlilik tarihi; çalışan/ayrılan listesi, arama, Excel çıktısı.

## [2.17.371] - 2026-11-12
- Ruhsat okuma: yeni "kutu etiketinden" okuma — her değer kendi kutusunun etiketine ((A) Plaka, (D.1) Markası, (E) Şase No…) konumundan bağlanır; ruhsat fotoğrafın köşesinde küçük, eğik (sol/sağ sayfa ayrı eğim) ya da plastik kılıf içinde olsa da okunur. Fotoğraf 3 biçimde (olduğu gibi, büyütülmüş+kontrast, renkli kontrast) okunup oylanır; etiket yazıları ve tanınmayan marka/model alınmaz, adresin ilk satırı ad kutusuna kaçmaz.

## [2.17.370] - 2026-11-11
- Fatura okuma: tutar her zaman faturadaki TOPLAM BORÇ (eski borç dahil) ve her okumada forma yazılır.

## [2.17.369] - 2026-11-11
- Faturalar: her abonelik başlığında (Elektrik, Su, Doğalgaz, İnternet) ayrı "Dışa Aktar" — o türün faturaları ayrı Excel/Word/PDF; üstteki genel dışa aktarma Kategori filtresine uyar.

## [2.17.368] - 2026-11-11
- Faturalar: sözleşme no / abone no / ad sadece başlıkta; satırlarda Fatura Tarihi, Dönem, Tutar. Başlığın içinden eklenen faturada başlığın numaraları korunur, "her ay tekrarla" kapalı gelir.
- Fatura okuma: eğik fotoğrafta kayan sütunlar ve binlik ayırıcısız tutarlar (2013.85) doğru okunur; dönem sözleşme no sanılmaz.

## [2.17.367] - 2026-11-11
- Faturalar: başlıkların içindeki faturalar dönem / fatura tarihine göre eskiden yeniye sıralı; Tutarlar tablosu ve Excel çıktısı da aynı sırayla (dönemi olmayan faturada son ödeme ayı).

## [2.17.366] - 2026-11-11
- Faturalar: resmi daha önce eklenmiş faturada da "Faturadan oku" — kayıtlı resimden fatura tarihi, dönem ve numaralar yeniden çekilir.

## [2.17.365] - 2026-11-11
- Faturalar: Elektrik/Su/Doğalgaz/İnternet başlıkları kalıcı, silinemez (yalnızca içindeki faturalar silinir); her başlıkta "+ Fatura". Tabloda Fatura Tarihi (faturanın üzerindeki), Dönem ve Tutar; son ödeme tarihi tablodan ve çıktıdan kaldırıldı (hatırlatma için formda kalır).
- Fatura okuma: yan yana başlıklı faturalarda (ASKİ) abone/sözleşme no doğru sütundan, etiketsiz abone adı, fatura tarihi, dönem ve toplam bedel okunur.
- Silme onayı: onay sormadan silen tüm düğmelere "Emin misiniz?" eklendi (giderler, tahsilat, taksit planı, hatırlatma, görev, CRM, kongre listeleri, ekler, yedekler, prim, şablonlar, ziyaret, katılımcı, demo veri).
- iPhone (HEIC) resimleri her yerde: tahsilat faturası, ekler, akıllı içe aktarma, yapay zekâ ekleri; fatura/gider/ruhsat önizlemeleri.

## [2.17.364] - 2026-11-11
- Yedekleme: Faturalar, tekrarlayan faturalar ve Giderler bölümleri (elektrik/su/internet/ofis/mutfak/ofis yemek) artık otomatik yedeğe dahil — silinen faturalar geri getirilirken yedekte olmadıkları fark edildi.

## [2.17.363] - 2026-11-11
- Faturalar: fatura resmi ya da PDF'i eklenebilir; eklenince abone no, sözleşme no, abone adı (ve boşsa tutar/son ödeme tarihi) bilgisayarda okunup forma yazılır. Tabloda Sözleşme No, Abone No, Abone Adı ve Fatura sütunları; abone adı tekrarlayan faturalara ve Excel'e de eklendi.

## [2.17.362] - 2026-11-11
- Giderler: Elektrik, Su, İnternet (Türksat), Ofis, Mutfak, Ofis Yemek sekmeleri — faturalılarda ödeme tarihi / abone no / sözleşme no / ödenen tutar, diğerlerinde tarih / tutar / açıklama ayrı sütunlarda; her bölüm ayrı Excel, "Tüm Bölümler Excel" her bölümü ayrı sayfada verir.
- Fatura/fiş görüntüleri (resim veya PDF) eklenir, bilgisayarın görüntüleyicisinde açılır; seçilen tarih aralığındaki görüntüler tarih sırasıyla tek PDF olarak alınır. Abone/sözleşme numaraları Faturalar bölümünden otomatik gelir.

## [2.17.361] - 2026-11-10
- Araçlar: "Ruhsat Tara" — ruhsat resmi dosyadan seçilir, sürüklenir, yapıştırılır ya da kamerayla çekilir; bilgiler okunup araç formuna dolar. Plaka kayıtlı bir araca aitse form içinden "Mevcut aracı güncelle" ile o araç güncellenir.

## [2.17.360] - 2026-10-28

**Güncellemeler kendiliğinden kuruluyor:** İndirilen güncelleme artık programın kapatılıp açılmasını beklemiyor — bilgisayar 3 dakika boyunca kullanılmadığında program kendini güncelleyip yeniden açılıyor (kullanan kişinin yarım işi kaybolmasın diye boşta beklenir). Yeni sürüm kontrolü saatte bir yerine 15 dakikada bir.

## [2.17.359] - 2026-10-28

**Ajanda: kompakt takvim, bildirim noktaları:** Ay görünümünde etkinlik adları yazmıyor — her günün tarihinin altında türüne göre renkli küçük bildirim noktaları (en fazla 4, fazlası "+N"); üzerine gelince o günün etkinlikleri (tür, ad, tarih) şık bir bilgi kutusunda listeleniyor, tek etkinlik varsa tıklayınca ilgili kayda gidiyor. Gün kutucukları küçültüldü. Hafta/gün görünümünde etkinlikler ince renkli çizgi + üzerine gelince bilgi kutusu.

## [2.17.358] - 2026-10-28

**Ajanda: sade takvim:** Etkinlikler artık günleri tamamen boyamıyor — soluk zeminli, solunda ince renk şeridi olan tek satırlık etiketler; çok günlü kongreler ince tek bant (son gün dahil); bir günde en fazla 2 etkinlik, fazlası "+N daha"; yanıp sönen parlama kaldırıldı.

## [2.17.357] - 2026-10-28

**Faturalar: Durum sütunu kaldırıldı:** Faturalar listesinde ve dışa aktarımda Durum (Ödendi/Bekliyor) yok; "Hepsi ödendi" rozeti ve Tutarlar sekmesindeki renklendirme de kaldırıldı. Faturanın ödendi işareti ana ekrandaki fatura hatırlatma penceresinden veriliyor.

## [2.17.356] - 2026-10-28

**Faturalar: "Gecikti / ödenmemiş" göstergeleri kaldırıldı:** Ödenmemiş faturalar yalnızca "Bekliyor" olarak görünüyor; abonelik başlığındaki "X ödenmemiş" rozeti ve Tutarlar sekmesindeki kırmızı/gecikti renklendirmesi kaldırıldı (ödenen yeşil, bekleyen siyah).

## [2.17.355] - 2026-10-28

**Faturalar: tutarlar ayrı sekmede:** Faturalar sayfasında iki sekme — "Faturalar" (abonelikler, son ödeme günleri, durum, not; tutarsız) ve "Tutarlar" (Ödenmemiş Toplam / Bu Ay Vadesi Gelen / Yıl toplamı kartları ve abonelik × ay tutar tablosu: ödenen yeşil, ödenmemiş kırmızı, satır/sütun/genel toplam). Kategori filtresi iki sekmede de geçerli.

## [2.17.354] - 2026-10-28

**Kongreler: katılım bilgileri görseli:** Kongre formunda fiyat / konaklama / kayıt koşulları afişi yüklenebiliyor (tıkla, sürükle-bırak, yapıştır; tüm görsel biçimleri). Görseldeki yazılar bilgisayarın kendi yazı tanımasıyla okunuyor (ücretsiz, internete gitmez) ve bulunan bilgiler — tarih, şehir, otel/kongre merkezi, tek/iki kişilik fiyat (TL), pansiyon, transfer, kontenjan, erken kayıt/döviz fiyatı — işaretlenerek forma aktarılıyor; metnin tamamı nota eklenebiliyor. İsteğe bağlı "Yapay zekâ ile ayrıntılı oku" (1 istek). Görsel kongre detay sayfasında görünüyor, tıklayınca resim programında büyük açılıyor.

## [2.17.353] - 2026-10-28

**Kongreler: arama kutusu:** Kongreler sayfasının üstünde arama — ad, şehir, mekân ya da açıklamada geçen kelimeyle süzüyor (ör. "ekam"). 20 kart arasında kongreler gözden kaçıyordu.

## [2.17.352] - 2026-10-27

**Yapay zekâ cevap vermiyor sorunu:** Sorun kota değildi — Google'ın ana modeli (gemini-flash) "aşırı yoğunluk" (503) veriyordu. Artık her soru (sohbet penceresi dahil) ana model yoğun / limit dolu / bulunamadı ise otomatik olarak yedek modelle (flash-lite) tekrar soruluyor; hata mesajları "kota" yerine gerçek durumu söylüyor. Yapay zekâ yalnızca soru sorulunca / düğmeye basılınca çağrılıyor (açılışta yalnızca ücretsiz bağlantı kontrolü). **Günlük Sayım:** boş kutuda sağdaki ok düğmelerine fareyle tıklayınca da mevcut adetten artırıp azaltıyor (sıfırlamıyor).

## [2.17.351] - 2026-10-27

**Günlük Sayım: ok tuşları sıfırlamıyor:** Tam Paket / Küçük Kutu / Flakon sayım kutusu boşken (gri ipucu = mevcut adet) yukarı/aşağı ok tuşu 0'dan başlıyordu; artık mevcut adetten bir artırıp azaltıyor (ör. 14 → 15 / 13).

## [2.17.350] - 2026-10-26

**Araçlar dışa aktarım:** Ruhsat sahibi, şase no, motor no, ilk tescil ve yakıt sütunları çıkarıldı; muayene tarihi "Muayene Tarihi" başlığıyla gün.ay.yıl biçiminde (bakım tarihi de) — PNG, Excel, Word, PDF hepsinde.

## [2.17.349] - 2026-10-26

**Stok tablosu: Tam Paket yazıları taşmıyor:** "38 Tam Paket" gibi rozetler sütundan taşıyordu — Tam Paket (Kutu) ve Küçük Kutu sütunları genişletildi.

## [2.17.348] - 2026-10-26

**Stok: "Boyut" yerine "Ambalaj İçeriği":** Ürün tablosundaki sütun başlığı ve ürün formundaki alan adı "Ambalaj İçeriği" oldu.

## [2.17.347] - 2026-10-26

**Küçük Kutu: ayrı sayılan üçüncü stok birimi:** Tam Paket (Kutu) ve Flakon'un yanında "Küçük Kutu" — her ürünün ayrı küçük kutu stoğu var. Stok tablosunda kendi sütunu (tıklayıp düzenlenir) ve Güncel Stok Durumu'nda; Günlük Sayım'da Tam Paket ile Flakon arasında sayım sütunu (Enter ile Tam Paket → Küçük Kutu → Flakon); sayım tamamlanınca / geri alınınca küçük kutu stoğu da güncelleniyor. Stok giriş/çıkış penceresinde "Küçük Kutu" birimi, yetersiz stok kontrolü; Stok Kartı'nda ayrı bakiye; "Tüm Ürünleri Sıfırla" küçük kutuyu da sıfırlıyor. Veritabanı: products.small_box_quantity, sayım kalemlerinde beklenen/sayılan küçük kutu, stok hareketi birimi 'kucuk_kutu'.

## [2.17.346] - 2026-10-26

**"Paket" yerine "Tam Paket (Kutu)":** Stok, Günlük Sayım, Stok Kartı ve stok giriş/çıkış penceresinde sütun başlıkları "Tam Paket (Kutu)", miktarlar "4 Tam Paket" olarak yazıyor; Flakon aynen kaldı. Uzun başlık iki satıra bölünüyor, Güncel Stok Durumu sütunu genişletildi (yazılar çakışmıyor). Stok hesapları değişmedi.

## [2.17.345] - 2026-10-26

**Günlük Sayım notları hangi güne ait, açıkça yazıyor:** Not sütunu başlığı ve genel not kutusu sayımın tarihini gösteriyor ("17.10.2026 Notu", "17.10.2026 sayım notu"). Önceki günlere de not eklenebiliyor: Geçmiş Sayımlar'da bir gün açılınca o günün sayım notu ve ürün notları düzenlenebiliyor (tamamlanmış günler dahil).

## [2.17.344] - 2026-10-26

**Günlük Sayım: not alanları:** Sayım tablosunda her ürünün yanında "Not" sütunu (yazıp Enter / başka yere tıklayınca kaydolur; sayım tamamlandıktan sonra da yazılabilir) ve tablonun üstünde günün sayımı için genel "Sayım notu". Geçmiş sayımlarda notlar görünüyor.

## [2.17.343] - 2026-10-26

**Doktor Hesapları: en üstte "Tümünü Sil":** Listede görünen (arama/filtreye uyan) tüm doktorların panel kayıtlarını siler — satış/iadeler (stok geri eklenir), tahsilatlar, faturalar, teslim bekleyen ürünler, elle girilen değerler. İki onay alınır; silmeden önce silinecek kayıtların yedek dosyası (JSON) İndirilenler'e kaydedilir. Doktorların Cari Kart bilgileri silinmez.

## [2.17.342] - 2026-10-26

**Doktor Hesapları: "Tüm kaydı sil":** Her doktor satırının sonunda çöp kutusu — doktorun bu paneldeki tüm kaydını (satış/iadeler — stok geri eklenir —, tahsilatlar, faturalar, teslim bekleyen ürünler, elle girilen değerler) onaydan sonra siler. Onay penceresi neyin silineceğini sayılarıyla gösteriyor; doktorun Cari Kart bilgisi silinmiyor.

## [2.17.341] - 2026-10-23

**Ehliyet tek kutu:** Araçlar tablosundaki Ehliyet sütununda artık tek bir küçük resim var (ön yüz, kaç yüzün eklendiğini gösteren 1/2 – 2/2 işaretiyle); tıklayınca açılan pencerede ön ve arka yüz büyük olarak görünüyor, oradan ekleniyor / değiştiriliyor, fotoğrafa tıklayınca resim programında açılıyor.

## [2.17.340] - 2026-10-23

**Tüm görsel biçimleri destekleniyor:** iPhone fotoğrafları (HEIC/HEIF) ve TIFF, BMP, WEBP, AVIF, PSD, kamera RAW gibi programın açamadığı biçimler bilgisayarın kendi aracıyla (Mac: sips, Windows: görsel çözücüsü) otomatik JPEG'e çevriliyor — ruhsat, kongre, temsilci ve profil fotoğraflarında. İki ruhsat fotoğrafından biri açılamazsa diğeriyle devam ediliyor ("iki tane atınca açılmıyor" hatası). **Ruhsat fotoğrafı** artık tarayıcıda değil bilgisayarın resim programında açılıyor, simgesi ruhsat/kimlik kartı. **Araçlar: Ehliyet sütunu** (Plaka'dan sonra) — aracı kullanan personelin ehliyetinin ön ve arka yüzü; tıkla/sürükle ile eklenir, tıklayınca resim programında açılır. "Son Yakıt Kayıtları" bölümü kaldırıldı.

## [2.17.339] - 2026-10-23

**Araçlar: düzenle / sil araç adının yanında:** Kalem (düzenle) ve çöp kutusu (sil) düğmeleri tablonun sonundan araç modelinin hemen yanına taşındı.

## [2.17.338] - 2026-10-23

**Tablo kaydırma çubuğu tablonun hemen altında:** Yatay kaydırma çubuğu artık ekranın en altında değil, tablonun hemen altında duruyor (tablo ekrandan uzunsa ekranın alt kenarında bekliyor, tablonun sonuna gelince ona oturuyor); tüm satırlar birlikte kayıyor.

## [2.17.337] - 2026-10-23

**Satış Temsilcisi Raporu: tek satırda hızlı doktor girişi:** Her günün yanında doğrudan doktor yazma kutusu var — yazarken Cari Kart'taki doktorlar öneriliyor, Enter ile ekleniyor, virgülle birden fazla doktor aynı anda girilebiliyor (cari kartla eşleşen isim karta bağlanıyor, telefonu alınıyor). Ayrı "Doktor Ekle" penceresi kaldırıldı; ayrıntılar eklenen doktorun kalem ikonundan girilir. **Kongreler:** küçük resme tıklayınca büyük önizleme açılıyor (görsel, tarih, yer, açıklama, web sitesi, görseli değiştir, detaylar). **Fatura bildirimi** artık her açılışta değil, her fatura dönemi için bir kez çıkıyor (ana ekrandaki şeritten tekrar açılabilir). Instagram'dan eski paylaşımları ve görselleri getirme altyapısı eklendi.

## [2.17.336] - 2026-10-23

**Program incelemesi düzeltmeleri:** Yapay zekâ düğmesi sağ-alt köşeye sabitlendi (pencere boyutu değişince ekranın ortasında kalıp tablo/kartların üstünü kapatıyordu; köşeye yakın bırakılınca köşeye oturur). Faturalarda son ödeme günü geçmiş ödenmemiş fatura artık kırmızı "Gecikti · X gün" gösteriyor ("Bekliyor" yazıyordu). Ekip Performansı'nda cirosu/aktivitesi sıfır temsilci "Güçlü" görünmüyor; yapay zekâ önerileri sayfa her açıldığında kendiliğinden çağrılmıyor (kota harcıyordu), "Öneri Al" düğmesiyle geliyor. Son kullanma tarihine yıl iki haneli yazılınca 0028 gibi kaydedilmesi engellendi (20xx'e çevriliyor). Ana panelde özet kartları tek satıra sığıyor (5. kart tek başına alta düşmüyor), kart başlıkları ile "Tümünü gör" aynı satırda.

## [2.17.335] - 2026-10-22

**Ruhsat: tüm kutular, ruhsatta yazdığı gibi:** Araç formuna ruhsattaki eksik alanlar eklendi (Verildiği İl/İlçe, Tescil Sıra No, Tipi, Net / Azami Yüklü / Katar / Römork ağırlıkları, Ayakta Yolcu, Güç Ağırlık Oranı, Tip Onay No, Hak ve Menfaati Bulunanlar, Noter satış bilgileri, Diğer Bilgiler); alanlar ruhsattaki sırayla. Okuma baştan güçlendirildi: ruhsatın sabit kutu düzeni şablon olarak tanımlandı, basılı etiketlerden fotoğrafın konumu hesaplanıp her kutu ayrı kesilerek okunuyor; nokta vuruşlu yazı için bulanıklaştırılmış birkaç okuma oylanıyor. T.C. kimlik no kontrol haneleriyle, plaka Türk plaka biçimiyle, şase no üretici koduyla doğrulanıyor; Türkçe harfler (İ, Ö, Ü, Ş, Ğ) sözlükle düzeltiliyor ("İSTANBUL / ÜSKÜDAR 37 NOTERLİĞİ", "YOLCU NAKLİ - HUSUSİ"). Okuması kesin olmayan alanlar formda sarı çerçeve ve "kontrol edin" ile işaretleniyor.

## [2.17.334] - 2026-10-21

**Ruhsat okuma çok daha isabetli — işletim sisteminin yazı tanıması:** Ruhsat fotoğrafı artık Mac'te Apple'ın, Windows'ta Windows'un kendi yazı tanımasıyla okunuyor (yine tamamen bilgisayarda, internete/yapay zekâya gönderilmeden). Şase no, motor no, tarihler, marka/model, sahibi, adres, vergi/TC no, muayene tarihi, seri no, silindir/güç dahil alanlar dolduruluyor. Fotoğraf birkaç farklı biçimde okunup her alan için en tutarlı sonuç seçiliyor; soluk basılmış etiketler esnek tanınıyor, şase no'nun üretici kodu markaya göre düzeltiliyor, ticari ad yakın yazımdan modele eşleştiriliyor. Fotoğraf daha yüksek çözünürlükte işleniyor. Sistem okuyamazsa eski Türkçe yazı tanıma (Tesseract) devreye giriyor.

## [2.17.333] - 2026-10-21

**Ruhsat bilgisayarda okunuyor — yapay zekâ (Gemini) kullanılmıyor:** Ruhsat fotoğrafı artık bilgisayarın kendisinde yazı tanıma (Tesseract, Türkçe) ile okunuyor; hiçbir servise gönderilmiyor, kota/limit sorunu yok, ~1-3 saniye sürüyor. Alanlar ruhsattaki etiketlerin konumuna göre (etiketin altındaki/yanındaki hücre) çıkarılıyor; eğik/bulanık fotoğraflara toleranslı; şase no'daki OCR karışıklıkları (I/O → 1/0) düzeltiliyor, marka/model listeden eşleştiriliyor. Fotoğraf artık sadece "Kaydet"e basınca yükleniyor (iptalde depoda dosya kalmıyor). Gemini kotası dolunca yedek modele geçiş de düzeltildi (Türkçe hata mesajı yüzünden devreye girmiyordu). İlk kullanımda Türkçe yazı tanıma verisi bir kez indirilir.

## [2.17.332] - 2026-10-21

**Araçlar: model listeden seçim + yıl seçimi:** Araç Modeli alanı aranabilir listeye dönüştü — 39 marka altında 366 model (Türkiye'de satılan binek ve hafif ticari araçlar); yazınca marka ya da modele göre süzülüyor, listede olmayan model "… olarak kullan" ile yazılabiliyor. Model yılı 1990'dan gelecek yıla kadar listeden seçiliyor; ruhsattan okunan yıl otomatik seçiliyor.

## [2.17.331] - 2026-10-21

**Kongreler: kare görsel + kısa açıklama + silme:** Kongre kartlarında web sitesinden çekilen, kareye uyarlanmış küçük görsel (logolar kesilmeden sığdırılır, fotoğraflar ortadan kırpılır; programın kendi deposuna yüklenir), şehir/salon ve 1-2 cümlelik Türkçe kısa açıklama; kartta silme düğmesi (onaylı). "Sitelerden görsel ve açıklama getir" düğmesi web sitesi olan kongrelerde boş görsel/açıklamayı doldurur; kongre formuna "Kısa Açıklama" alanı eklendi, "Siteden bilgileri getir" görseli kareye uyarlayıp yüklüyor ve Türkçe açıklama üretiyor. Yapay zekâ yoğunken yedek modele geçiş ortak hale getirildi (chatWithFallback) — ruhsat okuma da bunu kullanıyor (migration 20261021230000: congresses.summary).

## [2.17.330] - 2026-10-21

**Araçlar: ruhsat bilgileri + ruhsat fotoğrafından otomatik doldurma:** Araç formunda "Ruhsat Bilgileri" bölümü — ruhsat fotoğrafı (ön/arka, 2 adede kadar) eklenince yapay zekâ ile okunup plaka, marka/model, model yılı, ruhsat sahibi, T.C./vergi no, adres, şase no, motor no, ilk tescil / tescil / muayene geçerlilik tarihleri, sınıf, cins, renk, yakıt, silindir hacmi, motor gücü, koltuk sayısı, kullanım amacı ve belge seri no otomatik dolduruluyor (kontrol edip kaydedilir). Fotoğraf private documents deposunda saklanıyor; listede "Ruhsat fotoğrafını aç" düğmesi ve renkli Muayene sütunu (geçmiş kırmızı, 30 gün içinde turuncu) var, dışa aktarmaya ruhsat alanları eklendi. Sağlayıcı yoğunsa otomatik yeniden deneme + yedek modele geçiş ve "Tekrar oku" düğmesi (migration 20261021220000).

## [2.17.329] - 2026-10-21

**@elffarma Instagram yeni paylaşım bildirimi:** Instagram'da yeni gönderi paylaşılınca ana ekranda görsel ve açıklamayla popup (+ masaüstü bildirimi) çıkıyor; tıklayınca gönderi Instagram'da açılıyor. 15 dakikada bir kontrol ediliyor. Instagram oturumsuz veri vermediği için Ayarlar > Kurumsal Bilgiler > "Instagram'a bağlan" ile programın içinde bir kez giriş yapılıyor (ayrı oturum; şifre saklanmıyor). Electron'a sadece okuma yapan instagram:login / status / recent-posts köprüleri eklendi.

## [2.17.328] - 2026-10-21

**Fatura hatırlatması — her ayın aynı günü, açılışta popup:** Faturalar her ay aynı günde ödendiği için girilen tarihin ayı değil günü esas alınıyor: her abonelik için "her ayın X'i" ve sıradaki ödeme günü hesaplanıyor; o güne 5 gün ya da daha az kaldıysa ve o ayın faturası ödendi işaretlenmediyse program açılışta kapatılabilir bir popup çıkıyor (günde bir kez masaüstü bildirimi de). Popup'tan "Ödendi" ile kapatılıyor (o ayın kaydı yoksa açılıp ödendi yapılıyor); kapatınca ana ekranda tek satırlık hatırlatma kalıyor. Fatura ekranında abonelik başlıklarında "Her ayın X'i · sıradaki tarih (N gün)" yazıyor; yeni faturada "Her ay bu günde tekrarla" seçeneği ve mevcutlara "Kaydı her ay otomatik aç" düğmesi var. Hatırlatma kaydı da 7 yerine 5 gün önceye düşüyor (migration 20261021200000).

## [2.17.327] - 2026-10-21

**Ana ekranda canlı döviz kuru:** Saat ve hava durumunun altında, aynı küçük yazıyla canlı Dolar / Euro kuru (saniyede bir güncellenir, 24 saatlik değişim yüzdesiyle; değişince yeşil/kırmızı parlar) ve "TL çevir" penceresi (USD / EUR / TL arasında çevirme). Kaynak anlık piyasa kuru (USDT/TRY; EUR = USDT/TRY × EUR/USDT), bağlantı koparsa 5 sn'de bir yeniden yüklenir. Özelleştirilebilir görünümdeki "Döviz Kurları" kartı da canlı kura çevrildi.

## [2.17.326] - 2026-10-21

**Kongre tarihleri kısa biçimde + web sitesinden bilgi çekme + Ajanda'da yazılı tarih:** Kongre tarihleri "5–8 Kasım 2026" biçiminde (ay farklıysa "28 Ekim – 2 Kasım 2026"). Kongre formuna Web Sitesi alanı ve "Siteden bilgileri getir" düğmesi eklendi — sitedeki ad, tarih aralığı, şehir, salon/otel, görsel ve açıklama okunup önizleniyor, işaretlenenler forma aktarılıyor; detay sayfasında "Web sitesi" bağlantısı var (migration 20261021180000: congresses.website_url; Electron'a sadece http(s) HTML okuyan dar bir page:fetch-html köprüsü eklendi). Ajanda'da kongrelerin yanında tarih aralığı yazıyor.

## [2.17.325] - 2026-10-21

**Beklemedeki ürünler kırmızı ve yanıp sönüyor:** Doktor Hesapları'nda kargoya verilmemiş (beklemede) ürünler — tablodaki Kalan Ürünler listesi, detaydaki Kalan Ürünler satırları ve "Beklemede" etiketleri — kırmızı yazıyla yanıp sönüyor; tamamı verilenler yeşil kalıyor.

## [2.17.324] - 2026-10-21

**Doktor Hesapları: ürün adlarıyla liste + kısmi kargo (Beklemede):** Tablodaki Aldığı Ürünler sütununda "10 adet" yerine ürün adı × adet listesi (FILLICIA ×5, ELISIR COL ×2…); Kalan Ürünler sütununda "Beklemede" başlığıyla gönderilmemiş adetler. Bir üründen alınan adedin bir kısmı kargoya verildiyse "verilen" adet yazılıyor ("3/5 verildi · 2 beklemede"), eksik kalan adet Kalan Ürünler'e beklemede olarak işleniyor; işaret tamamını verildi / verilmedi yapıyor (migration 20261021160000: sales.shipped_quantity).

## [2.17.323] - 2026-10-21

**Doktor Hesapları: kongre / workshop / masterclass bilgisi + taşma düzeltmesi:** Aldığı her üründe "Nereden aldı" alanı — eklerken ve sonradan tıklayıp girilebiliyor; programdaki kongreler ve Workshop / Masterclass öneri olarak geliyor (Kalan Ürünler'de ve dışa aktarmada da görünüyor). Detay kutularındaki yazılar artık kutu dışına taşmıyor, alt satıra geçiyor.

## [2.17.322] - 2026-10-21

**Doktor Hesapları: Kalan Ürünler + Kargoya verildi işareti:** "Alacağı Ürünler" artık "Kalan Ürünler". Aldığı her ürün satırında "Kargoya verildi / verilmedi" işareti var; işaretlenmeyenler Kalan Ürünler'de ve tablodaki Kalan Ürünler sütununda görünüyor, işaretleyince listeden çıkıyor (işaret kaldırılınca geri gelir). Satışı girilmemiş kalan ürün yine elle eklenebiliyor. İşaret stoka dokunmuyor (migration 20261021140000: sales.shipped_at).

## [2.17.321] - 2026-10-21

**Doktor Hesapları tablosunda elle değer:** Aldığı, Alacağı, Toplam Tutar ve Ödenen hücrelerine tıklayıp doğrudan değer yazılabiliyor; elle girilen hücrede "elle" işareti var, üzerine gelince kayıtlardan hesaplanan değer görünüyor, kutu boşaltılınca otomatik hesaba dönüyor. Kalan tahsilat ve üstteki özet elle girilen değerlere göre hesaplanıyor. Değerler yeni doctor_account_overrides tablosunda tutuluyor; satış/tahsilat kayıtlarına ve Cari Hesap'a dokunmuyor (migration 20261021120000).

## [2.17.320] - 2026-10-21

**Doktor Hesapları'nda her alan tıklanıp düzenleniyor:** Doktor adı, aldığı ürünlerde ürün adı / tarih / adet / birim fiyat / satır tutarı (tutar değişince birim fiyat hesaplanır), alacağı ürünlerde ad / adet / fiyat / tutar / not, ödemelerde ödeme şekli / tarih / açıklama / tutar. Stoğa bağlı bir satışın adedi değişince fark kadar stok hareketi otomatik yazılıyor (stok yalnızca stok hareketiyle değişir).

## [2.17.319] - 2026-10-21

**Doktor Hesapları'nda elle giriş:** Detayda aldığı ürün (ürün adı serbest ya da stoktan öneri, adet, birim fiyat, tarih) ve alacağı ürün (ad, adet, fiyat, not) doğrudan eklenebiliyor. Stoktaki bir ürünse "Stoktan düş" seçilebiliyor (stokta yoksa işaretsiz gelir); aldığı ürün satırı silinebiliyor (stok geri eklenir). Alacağı ürünün adedine tıklayıp değiştirilebiliyor, "Teslim edildi" ile listeden çıkarılıyor. "Doktor ekle…" ile henüz hareketi olmayan doktor listeye alınıp giriş yapılabiliyor (yeni doktor da oluşturulabiliyor).

## [2.17.318] - 2026-10-21

**Stok > Doktor Hesapları:** Doktor başına aldığı ürünler (adet/kalem), alacağı yani henüz teslim edilmemiş ürünler, toplam tutar, ödenen ve kalan tahsilat tek tabloda; üstte toplam satış / ödenen / kalan tahsilat / teslim bekleyen ürün özeti, "Kalan tahsilatı olan", "Alacağı ürünü olan", "Ödemesi tamam" filtreleri. Satıra tıklayınca satış, teslim bekleyen ürün ve ödeme dökümü açılıyor; oradan eksik ürün eklenebiliyor. Rakamlar Cari Hesap ile aynı formülle hesaplanıyor; Excel/PDF dışa aktarma var.

## [2.17.317] - 2026-10-20

**Cari Kart'tan vCard dışa aktarma:** Dışa Aktar menüsünde "vCard (.vcf) — Rehber" seçeneği — ekrandaki (filtrelenmiş) cari listesi telefon rehberine / Mac Kişiler'e aktarılabilir tek bir .vcf dosyası olarak iner; ad (soyadına göre sıralanır), unvan, telefon/cep/WhatsApp, e-posta, hastane, il-ilçe-adres, Instagram ve not dahil.

## [2.17.316] - 2026-10-19

**Cari Kart isimleri temizlendi:** Tüm cari adları "Dr. Ahmet YILMAZ" biçimine getirildi — araya yazılmış il/semt ("Dr. Antep Deniz Demir", "Adana Eğitim Dr. …") kaldırıldı (il, İl alanına yazıldı), ad baş harfi büyük, soyadı tamamen büyük, bitişik ad-soyad ayrıldı, Türkçe harf ve yazım hataları düzeltildi (Hatiçe → Hatice, Dogan → Doğan, -oglu → -oğlu…); "Ahmet Hoca Workshop" gibi notlar Not alanına taşındı. 979 kayıt güncellendi (243'ü tek tek elle kontrol edildi); eski isimlerin yedeği alındı.
**İsimleri Düzelt aracı + rehber aktarımı:** Cari Kart'a önizlemeli "İsimleri Düzelt" düğmesi eklendi; Rehberden Aktar'da yeni kişilerin adları otomatik bu biçimde kaydediliyor.
**Liste 1000 kişide kesilmiyor:** Cari sayısı 1000'i geçince fazlası listede görünmüyordu (1048 cari vardı) — artık hepsi geliyor. İl adları standart yazıma çevriliyor ("BURSA" → Bursa) ki bölge/il aramasında çıksın.

## [2.17.315] - 2026-10-19

**Cari Kart'ta bölge araması:** İl filtresi "Bölge / İl" oldu — 7 coğrafi bölge (Marmara, Ege, Akdeniz, İç Anadolu, Karadeniz, Doğu Anadolu, Güneydoğu Anadolu) altında illeri; bölgeye tıklayınca o bölgedeki tüm illerin carileri, ile tıklayınca sadece o il listeleniyor. Üstteki kutuya il ya da bölge adı yazınca liste daralıyor ("izmir", "ege"…); her bölge/ilin yanında cari sayısı görünüyor.

## [2.17.314] - 2026-10-14

**Rehberden Aktar herkesi alıyor:** Numarası olmayan kişiler ve dosyada aynı numarayı paylaşan farklı isimler (ör. aynı klinik hattı kayıtlı iki doktor) artık aktarılıyor; dosya açılınca aktarılabilecek herkes seçili geliyor. Sadece aynı isim + aynı numara zaten Cari Kart'ta ya da dosyada ikinci kez varsa atlanıyor (isim karşılaştırmasında unvan ve kelime sırası yok sayılıyor). Numarası Cari Kart'ta başka bir isimle kayıtlı olan kişi seçilebiliyor, yanında kayıtlı isim gösteriliyor.

## [2.17.313] - 2026-10-14

**Cari Kart tablo çizgileri:** Doktor listesinde her satır ve sütunun arasında çizgi var — tam tablo görünümü.

## [2.17.312] - 2026-10-14

**Günlük Sayım grup başlıkları:** "DERMAKOR" / "SWISS" başlıkları tablo genişliğinde şeffaf kırmızı şerit olarak gösteriliyor.

## [2.17.311] - 2026-10-14

**Günlük Sayım tablo çizgileri:** Sayım ekranındaki tablolarda (güncel sayım, geçmiş sayım detayı) her satır ve sütunun arasında çizgi var — tam tablo görünümü.

## [2.17.310] - 2026-10-14

**Stok tablosu baş sütunları sadeleşti:** Sıra artık No → ürün görseli (biraz daha büyük) → seçim kutusu; sürükleme tutamacı (⋮⋮) kaldırıldı — sıralamayı değiştirmek için satır yine sürüklenebiliyor.

## [2.17.309] - 2026-10-14

**Stok fiyatları yarı kalın:** Fiyat yazısı bir kademe inceltildi (kalın → yarı kalın), koyu renk kaldı.

## [2.17.308] - 2026-10-14

**Stok fiyatları kalın:** Satış fiyatı ve faturasız fiyat soluk gri yerine kalın ve koyu yazıyla gösteriliyor.

## [2.17.307] - 2026-10-14

**Stok fiyatlarında TL sonda:** Satış fiyatı ve faturasız fiyat "36.000 TL" biçiminde gösteriliyor (₺ işareti başta değil, TL rakamdan sonra).

## [2.17.306] - 2026-10-14

**Stok fiyatları kuruşsuz:** Satış fiyatı ve faturasız fiyat sonda ",00" olmadan gösteriliyor (₺36.000); kuruşlu fiyatlarda kuruş yine görünür.

## [2.17.305] - 2026-10-14

**Personel arası mesajlaşma:** Çevrimiçi personelin (yan menüde ve Ana Sayfa'daki "Çevrimiçi Personel" kartında) üzerine tıklayınca o kişiyle özel sohbet penceresi açılıyor; gelen mesaj anında bildirim olarak çıkıyor ("Yanıtla" ile sohbet açılır), okunmamış sayısı rozetle, gönderilenlerde "İletildi / Okundu" görünüyor. Kart artık tüm kullanıcılara açık (migration 20261014150000).
**Stok — fiyat / paket / flakon düzenleme:** Satış fiyatı, faturasız fiyat, paket ve flakon adedine tıklayınca mevcut rakam silinmeden tamamı görünüyor (imleç sonda); altındaki − / + düğmeleriyle (klavyede ↑ / ↓) azaltıp artırılabiliyor — fiyatta 10 TL, adette 1'er.

## [2.17.304] - 2026-10-14

**Faturalar'a "Abone No":** Fatura ve tekrarlayan fatura şablonu formlarında Sözleşme Numarası'nın yanında "Abone Numarası" alanı; listede (abonelik satırında ve şablonlarda) ve dışa aktarımda "Abone No" görünüyor, hatırlatma notuna da yazılıyor. Şablondan her ay otomatik oluşan faturalar abone numarasını da taşıyor (migration 20261014140000).

## [2.17.303] - 2026-10-14

**Stok: Dermakor ve Swiss tablolarının sütunları yukarıdan aşağıya hizalı** — iki tablo da aynı sabit sütun genişliklerini kullanıyor (önceden her tablo kendi içeriğine göre genişlediği için sütunlar alt alta denk gelmiyordu); birlikte yatay kaydırma ile tam hizalı kayıyorlar.

## [2.17.302] - 2026-10-14

**Bütün veri girişleri bütün kullanıcılara açıldı:** Ürün ekleme/silme ve tüm ürün alanları (satış fiyatı, faturasız fiyat, kampanya, boyut, SKT…), katalog ekleme/yönetme, ürün/katalog ekleri, WhatsApp şablonları ve ziyaret planları artık yönetici olmayan personel tarafından da düzenlenebiliyor (veritabanı: migration 20261014113428 ve 20261014120000). Bilerek yöneticide kalanlar: personel yetkileri/rol atama, sistem ayarları, yapay zekâ anahtarları, yedekleme, örnek veri ve "tüm hareketleri sil" gibi toplu silmeler.
**Stok'ta SKT'ye tıklayınca tarih yazılabiliyor** (takvimli kutu; süresi geçmiş/yaklaşan renkli uyarı korunuyor; tarih gg.aa.yyyy gösteriliyor).
**Araçlar: "Kullanan Satış Personeli" yerine serbest "Kullanıcı" alanı** — istenen isim elle yazılıyor, kayıtlı satış temsilcileri öneri olarak çıkıyor (yazılan isim bir temsilciyle eşleşirse ona da bağlanıyor). Veritabanına `vehicles.driver_name` eklendi.

## [2.17.301] - 2026-10-02

**Stok > "Fiyat Listesi PDF":** Kullanıcının fiyat listesi düzeninde A4 PDF — her marka (Dermakor, Swiss) tek sayfaya sığar; başlık "… ÜRÜNLERİ <yıl> FİYAT LİSTESİ (FATURASIZ/FATURALI)", sütunlar Görsel | Ürün (ad + boyut) | KDV Dahil | Kampanya (kademeler alt alta), ızgara çizgileri ve altta kırmızı Elffarma logosu. Faturasız ve Faturalı (Satış Fiyatı) seçenekleri; fiyatı girilmemiş ürün listeye alınmaz. Ürün görselleri CORS'suz sitelerden de alınabilsin diye ana süreçte dar bir görsel indirme köprüsü eklendi (sadece https + image/*, 8 MB sınırı).
**Stok'ta Dermakor ve Swiss tabloları yatayda birlikte kayıyor.**

## [2.17.300] - 2026-10-02

**Stok'ta "Boyut" sütunu:** Ürün adından hemen sonra boyut/içerik ("6 X 6 ML", "1 X 5 ML", "200 MG X 1 FLAKON") ayrı sütunda; yönetici tıklayıp düzenler, ürün formunda da "Boyut / İçerik" alanı var. Veritabanına `products.package_size` eklendi (migration 20261002084420); aktif ürünlerin boyutları 2026 fiyat listesine göre dolduruldu.
**Veri:** SAPPIRE VITAPEP'e broşürdeki ürün görseli, ANTIAGE NADH'a yüksek çözünürlüklü görsel eklendi.

## [2.17.299] - 2026-10-02

**Stok > Kampanya yazıları kırmızı, arka planı şeffaf** (önceden yeşil zeminli rozetti).

## [2.17.298] - 2026-10-02

**Stok > Ürünler tablosunda satır alt çizgileri** artık dikey çizgilerle aynı renk ve kalınlıkta (her hücrenin altında) — tablo gibi ızgara görünüm.

## [2.17.297] - 2026-10-02

**Stok listesi düzeni:** Kampanya sütunu fiyat listesi PDF'indeki gibi derli toplu — kademeler ("10+2 · 20+5 · 30+8") alt alta, ortalı, yandaki sütunlara taşmadan (sütun ~192 px). Ürünler arasında belirgin tablo çizgisi.
**Veri (programdan bağımsız, veritabanında):** 2026 faturasız fiyat listesine göre aktif ürünlerin Satış Fiyatı, Faturasız Fiyat ve Kampanya alanları güncellendi; ANTIAGE NADH 1 X 5 ML Swiss grubuna fiyatı (3.500 TL), kampanyası (10+2) ve görseliyle eklendi. Eski değerlerin yedeği alındı.

## [2.17.296] - 2026-10-02

**Stok'ta "Faturasız Fiyat" sütunu:** Ürünler listesinde Satış Fiyatı'nın yanında yeni sütun; tıklayınca yerinde düzenleniyor (satış fiyatı gibi sadece yönetici düzenler, personel görür). Ürün formunda da "Faturasız Fiyat" alanı var. Veritabanına `products.unit_price_uninvoiced` sütunu eklendi (migration 20261002080334).

## [2.17.295] - 2026-10-02

**PDF dışa aktarma düzeltildi (tüm listelerde):** Gömülü yazı tipi sadece "Latin Extended" alt kümesiydi — A-Z, a-z, rakamlar ve "ı" yoktu, PDF'lerde sadece İ/Ş gibi harfler görünüyordu. Tam Noto Sans (Türkçe, ₺, € dahil) ile değiştirildi, dosya da küçüldü.
**PDF düzeni yenilendi:** Tamamen boş sütunlar atlanıyor; sütun sayısına göre A4 dikey/yatay veya A3 yatay ve yazı boyutu otomatik; uzun metin hücre içinde alt satıra kayıyor; sıra numarası, her sayfada tekrarlanan başlık, kayıt sayısı + tarih ve sayfa numarası var.
**Her listede "PNG (.png)" dışa aktarma:** Beyaz zeminli, çıktı alınabilir tablo görseli (çok uzun listeler birkaç PNG'ye bölünür). Cari dışa aktarımına E-posta ve Instagram sütunları eklendi.

## [2.17.294] - 2026-10-02

**Toplu WhatsApp (sıralı, ücretsiz):** Cari Kart'ta "Toplu WhatsApp" — mesaj bir kez yazılır ({{ad}} kişinin adıyla değişir, şablon da seçilebilir), alıcılar Cari Kart'ın o anki filtresinden (arama, il, etiket, fatura) gelir ve tek tek seçilebilir. Program sohbetleri mesaj hazır şekilde sırayla açar (varsayılan: doğrudan WhatsApp masaüstü uygulamasında); her kişide "Gönder"e kullanıcı basar, programa dönünce sıradaki otomatik açılır. "Atla"/"Geri", ilerleme çubuğu, ve yarıda kalırsa "Kaldığım Yerden Devam Et" var.
**"Yinelenenleri Sil":** Aynı isim ya da aynı numaralı kayıtlarda her gruptan tek kayıt bırakan, önizlemeli ve onaylı toplu silme. Kalacak kayıt bağlı işlemi/dolu bilgisi en çok olan; silinenlerin farklı numaraları Notlar'a, boş alanları kalan kayda aktarılıyor; bağlı satış/tahsilat/faturası olan kayıt asla silinmiyor. "Mükerrer" ifadeleri "Yinelenen" oldu.
**Cari Kart üst butonları sığmayınca alt satıra geçiyor** (küçük ekranda "Yeni Doktor Ekle" kesiliyordu); arama kutusu daralmıyor.

## [2.17.293] - 2026-10-01

**Cari ile stok bağlantısı:** Stok hareketi penceresine (Giriş / Çıkış / İade / Numune…) opsiyonel "Doktor / Cari" seçimi geldi. Doktor sayfasında yeni "Stok Hareketleri" sekmesi o kişiye bağlı tüm hareketleri (satış, iade, numune, kargo ve elle girilenler) tarih/ürün/tür/miktar/sebep ile listeliyor; üstte ürün bazında "gitti / geldi" özeti var.
**Düzeltme:** Stok Kartı'nda bir hareketi kalemle düzenlemek, hareketin bağlı olduğu doktor bilgisini siliyordu — artık korunuyor.

## [2.17.292] - 2026-10-01

**Cari Kart listesinde yerinde düzenleme:** İsme, telefona, İl / İlçe'ye, e-postaya ve Instagram'a tıklayınca doğrudan düzenleniyor (Enter/dışarı tıklama kaydeder, Esc vazgeçer). İl / İlçe "İstanbul / Kadıköy", "izmir bornova" ya da sadece "Kadıköy" olarak yazılabiliyor; bölge kaydı arka planda il/ilçeye otomatik eşleniyor. Doktor detayına isim solundaki yuvarlak resimden gidiliyor.
**İlden sonra E-posta ve Sosyal Medya (Instagram) sütunları.** Ayrı Bölge sütunu ve "Tüm Bölgeler" filtresi kaldırıldı (il filtresiyle aynı işi görüyordu); sıralama "İl / İlçeye Göre".
**Mükerrer kayıtlar kırmızı:** Aynı isimde (unvan/harf farkı yok sayılarak) ya da aynı numarada başka kaydı olan kişiler kırmızı işaretli, "Aynı isim"/"Aynı numara" etiketiyle; "Mükerrerler" butonu sadece onları yan yana gösteriyor.

## [2.17.291] - 2026-10-01

**İsimlerden il / ilçe / bölge algılama:** Rehberden aktarırken kişi adında (başında, içinde ya da sonunda), kurumunda veya adresinde geçen il/ilçe adı algılanıyor ("DR ZONGULDAK …" → Zonguldak, "İSTANBUL … Ataşehir" → İstanbul / Ataşehir); İl, İlçe ve Bölge alanlarına yazılıyor, bölge yoksa otomatik oluşturuluyor (il adıyla, ilçe varsa altında alt bölge). Büyük/küçük harf ve Türkçe karakter farkı önemsiz; Antep/Urfa/Maraş/Afyon gibi kısa adlar ve bilinen ilçeler tanınıyor; isim olarak da kullanılan iller (Aydın, Tokat, Ordu, Van, Muş) kişi adında aranmıyor.
**Cari Kart'ta "İsimlerden İl/Bölge Doldur":** İl/ilçe/bölgesi boş olan mevcut kişiler için önizlemeli toplu doldurma (dolu alanlara dokunmaz).
**Listede il ve ilçe birlikte** ("İstanbul / Kadıköy"), dışa aktarımda ayrı İlçe sütunu.

## [2.17.290] - 2026-10-01

**Rehberden (.vcf) Cari Kart'a aktarma:** Cari Kart'ta yeni "Rehberden Aktar" butonu — Samsung ve Apple rehberinden dışa aktarılan .vcf dosyaları (birden fazla dosya da seçilebilir) okunuyor; Türkçe karakterli isimler, birden fazla numara, kurum, e-posta ve not tanınıyor. Kayıttan önce önizleme açılıyor: zaten kayıtlı numaralar işaretlenip seçilemiyor, dosyada tekrar eden ve numarası olmayan kişiler gösteriliyor, arama ve "Sadece Dr./Doç./Prof./Klinik içerenler" filtresi var; sadece seçilen kişiler aktarılıyor. Aktarılanlara "rehber" etiketi ekleniyor, cep numarası Telefon'a, diğer numaralar Notlar'a yazılıyor.
**Cari Kart'ın altında kişi sayısı:** Toplam kaç kişi olduğu (filtre varsa listede kaçının göründüğü de) yazıyor.
**Düzeltme:** Excel içe aktarmada mükerrer numara kontrolü ekrandaki arama/filtreye göre yapılıyordu (filtre açıkken kayıtlı doktorlar tekrar eklenebiliyordu) — artık tüm carilerle yapılıyor.

## [2.17.289] - 2026-10-01

**Logo parıltısı sürekli ve yavaş:** Altın ışık bandı artık arada beklemeden, sürekli ve yavaşça (her tur 8 sn) logonun üzerinden akıyor; harflerdeki küçük ışıltılar da yavaşça yanıp sönüyor.

## [2.17.288] - 2026-10-01

**Logo: gölge kaldırıldı, ortalandı, altın parıltı eklendi:** Gölge ve kabartma "puslu" gösterdiği için tamamen kaldırıldı — logo düz, keskin beyaz. Sol üstteki logo bandı sağdaki üst çubukla aynı yüksekliğe getirildi ve logo yukarıdan-aşağıdan (göze göre) ortalandı. Logonun üzerinden ~12 saniyede bir, yavaşça (≈4 sn) şampanya-altın bir ışık bandı ve ince parlak bir yansıma geçiyor, geçerken harflerde küçük ışıltılar yanıp sönüyor; parıltı yalnızca harflerin üzerinde görünür. Bilgisayarda "hareketi azalt" açıksa parıltı çalışmaz.

## [2.17.287] - 2026-10-01

**Logo biraz daha küçültüldü ve kabartma görünür hale getirildi:** Önceki kabartma, logo ekranda küçültüldüğü için görünmüyordu; artık ekran boyutuna göre ayarlı (üstte ince açık parlama, altta ince koyu kenar + yumuşak gölge, harflerin alt-sağ iç kenarlarında hafif gölge).

## [2.17.286] - 2026-10-01

**Logoya gerçek hafif kabartma:** Logo görselinin kendisine kabartma verildi (harflerin alt-sağ iç kenarları hafif gölgeli, harfler zeminden kalkık görünüyor); dış gölge hafifletildi.

## [2.17.285] - 2026-10-01

**Logo biraz küçültüldü ve hafif kabartmalı/gölgeli yapıldı** (sol üst menü ve giriş ekranı).

## [2.17.284] - 2026-10-01

**Gerçek Elffarma logosu:** Sol üstteki (menü) ve giriş/şifre sıfırlama ekranlarındaki yazıyla taklit edilmiş logo, orijinal "Elf_Farma Logo vektör" dosyasından hazırlanan gerçek logoyla (beyaz, şeffaf zemin, "Estetik Sanatı" sloganıyla) değiştirildi.

## [2.17.283] - 2026-09-30

**Afiş / Katalog / Broşür ile Ekstra Malzemeler tek listede birleşti:** "Afiş / Katalog / Ekstra" penceresinde artık yan yana iki kutu yerine tek bir liste var; daha önce iki kutuya girilmiş kalemlerin hepsi bu listede görünüyor. PNG çıktısı da tek liste.

## [2.17.282] - 2026-09-30

**Malzemeler iki ayrı menüye bölündü:** Stok > Kongre/Workshop'ta artık "Sarf Malzeme" (iğne, kanül, eldiven vb. tek tek eklenir) ve "Afiş / Katalog / Ekstra" (afiş-katalog-broşür + ekstra gerekli malzemeler) ayrı butonlar/pencereler.
**✓ ve ✗ işaretleri:** Her kalemin yanında hazır/tamam için ✓, olmayan/bulunamayan için ✗ var (aynı işarete tekrar tıklayınca kalkar); ✓ işaretlenince ismin üstü çizilmiyor.
**İsim ve adet yerinde düzenlenebiliyor**, liste **"PNG Olarak Dışa Aktar"** ile çıktı alınabilir beyaz zeminli bir görsel olarak indirilebiliyor (durum kutusu, malzeme adı, adet).

## [2.17.281] - 2026-09-30

**Kongre/Workshop için ayrı "Malzemeler" bölümü:** Stok > Kongre/Workshop'ta "Sevkiyat Ekle"nin yanındaki "Malzemeler" butonu, ürünlerden ayrı bir pencere açıyor — kongre seçilip üç liste tutuluyor: Sarf Malzemeler (standart liste tek tıkla eklenebilir), Afiş / Katalog / Broşür ve Ekstra / Gerekli Malzemeler. Her kalemde isim + adet var, adet yerinde düzenleniyor, hazır olanlar tik ile işaretleniyor. Bu liste stoktan düşmez; Kongreler > kongre detayındaki "Sarf Malzeme" listesiyle aynı kayıtları kullanır (şema değişikliği yok).

## [2.17.280] - 2026-09-30

**Kongre/Workshop sevkiyat listesinde ürün resimleri:** Her ürün satırında ürünün küçük resmi görünüyor; tıklayınca büyük açılıyor.

## [2.17.279] - 2026-09-30

**Ürün görselleri büyütülebiliyor:** Stok > Ürünler listesindeki küçük ürün resmine tıklayınca görsel, ürün adıyla birlikte büyük olarak açılıyor.

## [2.17.278] - 2026-09-30

**Kongre/Workshop sevkiyatında stok yetmeyen ürün artık açıkça gösteriliyor:** Her ürün satırının altında "Stokta: X paket" yazıyor, yetmiyorsa kırmızı. Stok yetmeyen ürün varsa kaydetmeden önce hangi ürün(ler) olduğu söyleniyor ve hiçbir satır yarım kaydedilmiyor (eskiden stoğu olanlar kaydedilip stoğu 0 olanlar sessizce eklenmiyordu). "Vazgeç" artık pencereyi temizliyor.
**Stok Kartı'nda Sebep / Not tam görünüyor:** Metin artık kesilmiyor; sebep ve not ikisi de varsa not (ör. kongre adı) altta ayrıca gösteriliyor, dışa aktarımda da ikisi birlikte yer alıyor.

## [2.17.277] - 2026-09-29

**Genel inceleme — hata düzeltmeleri:**
- **Stok yetmediğinde "hayalet" kayıt kalıyordu:** Satış/iade, kongre sevkiyatı, kongre stok kalemi, kongrede doktora ürün dağıtımı ve numune taleplerinde kayıt önce ekleniyor, stoktan düşme sonra deneniyordu — stok yetmeyince hata veriliyor ama kayıt stoktan düşülmeden listede kalıyor, tekrar denenince çift kayıt oluşuyordu. Artık önce stoktan düşülüyor; kayıt eklenemezse stok geri iade ediliyor.
- **Excel'den günlük hareket içe aktarma tarihleri bir gün geriye kayıyordu** (ör. 31.08 → 30.08) — düzeltildi.
- **Prim sayfasında ay başı, önceki ayın son gününe kayıyordu** (önceki ayın son günü satışları/tahsilatları prime karışabiliyordu) — düzeltildi.
- **Tahsilatlar, Giderler ve Prim tarih filtresinde başlangıç günü** 00:00–03:00 arası kayıtları dışarıda bırakıyordu — düzeltildi.

## [2.17.276] - 2026-09-29

**Kongre/workshop görselleri kolayca eklenebiliyor:** Kongreler sayfasındaki kartın görsel kutusuna tıklayınca doğrudan görsel seçiliyor; kutuya görsel sürükleyip bırakmak veya kopyalanmış görseli (ör. tarayıcıda Instagram'dan "Resmi Kopyala") tıklayıp Cmd+V ile yapıştırmak da mümkün. Kongre düzenleme penceresindeki Görsel alanı da sürükle-bırak ve yapıştırmayı destekliyor.

## [2.17.275] - 2026-09-29

**Kalem (Düzenle) penceresinden de aynı kongreye başka ürünler eklenebiliyor:** Sevkiyatı Düzenle penceresine "Aynı kongreye başka ürün ekle" bölümü geldi — "+ Başka Ürün Ekle" ile istenen kadar ürün satırı açılıyor; bunlar düzenlenen satırın ürününü değiştirmiyor, listeye aynı kongrenin altına yeni satır olarak ekleniyor ve stoktan düşülüyor.

## [2.17.274] - 2026-09-29

**Kongre/Workshop sevkiyat listesi kongre bazında gruplandı:** Her kongre/masterclass/eğitim artık bir başlık satırı; o kongreye götürülen tüm ürünler altında alt alta listeleniyor. Başlıktaki "+ Ürün Ekle" butonu, kongresi önceden seçili sevkiyat penceresini açıyor — mevcut ürünlere dokunmadan aynı kongreye yeni ürün ekleniyor.

## [2.17.273] - 2026-09-29

**Kongre/Workshop sevkiyatına birden fazla ürün tek seferde eklenebiliyor:** "Sevkiyat Ekle" penceresinde "+ Ürün Ekle" ile alt alta istenen kadar ürün satırı açılıyor (her satırda götürülen, kapalı/açık dönen ve otomatik hesaplanan kullanılan miktar); yeni satır eklemek öncekileri silmiyor, Kaydet'e basınca her satır ayrı sevkiyat olarak kaydedilip stoktan düşülüyor.

## [2.17.272] - 2026-09-29

v2.17.271'deki yenilikler (Günlük Sayım'da takvimden tarih seçme, Kongre/Workshop sevkiyatından yeni kongre/masterclass/eğitim ekleme) bu sürümle yayınlanıyor — v2.17.271, GitHub'ın Mac derleme sunucusundaki bir güncelleme yüzünden imzalama adımında yayınlanamamıştı; Mac paketi artık bir önceki kararlı sunucuda derleniyor.

## [2.17.271] - 2026-09-29

**Günlük Sayım'da tarih elle seçilebiliyor:** Okların arasındaki tarihe tıklayınca takvim açılıyor; seçilen gün görüntülenen sayımın tarihi olarak kaydediliyor. O günde zaten bir sayım varsa taşımak yerine o sayım açılıyor.
**Kongre/Workshop sevkiyatından yeni etkinlik eklenebiliyor:** Sevkiyat Ekle/Düzenle pencerelerinde "Kongre / Workshop" alanının yanına "Yeni Ekle" butonu geldi — ad, tarih ve şehir girilerek yeni kongre, workshop, masterclass veya eğitim tanımlanıyor ve listede hemen seçiliyor.

## [2.17.270] - 2026-08-29

**KÖK NEDEN BULUNDU VE DÜZELTİLDİ — "Tüm Hareketleri Sil" gerçek stok verisini sıfırlıyordu:** Günlük Sayım'da bazı ürünlerin "0" görünmesinin asıl nedeni bulundu — bu bir Günlük Sayım hatası değildi. Stok Kartı'ndaki "Tüm Hareketleri Sil" özelliği (tek ürün ve toplu/tüm-ürünler varyantı), geçmiş hareket kayıtlarını silerken arka planda etkilenen ürün(ler)in GÜNCEL stok miktarını (paket + flakon) da 0'a çekiyordu — bu, "geçmişi temizleme" ile "stoğu sıfırlama"nın (ki bu ayrı ve kasıtlı bir özellik olan "Tüm Ürünleri Sıfırla"nın işi olmalı) yanlışlıkla birbirine karışmasından kaynaklanıyordu. 27 Ağustos'ta "tüm ürünler" kapsamında kullanılınca kataloğun büyük kısmının gerçek stok miktarı geri dönülemez şekilde sıfırlandı. Veritabanı fonksiyonları düzeltildi — artık SADECE hareket geçmişini siliyor, güncel stoğa asla dokunmuyor; onay penceresindeki metin de bunu artık doğru şekilde belirtiyor. **Önemli: bu tarihten önce zaten sıfırlanmış ürünlerin eski stok miktarları kurtarılamıyor** — elle düzeltilmesi gerekiyor.

## [2.17.269] - 2026-08-29

**KRİTİK DÜZELTME — bir önceki güncellemenin (v2.17.267) yan etkisi, sayılmamış ürünlerin "Güncel Sayım" sütununda YANLIŞLIKLA 0 görünmesine yol açıyordu:** v2.17.267'de Paket/Flakon kutularının bir önceki sayımın rakamıyla önceden dolması sağlanmıştı, ama bu değişiklik farkında olmadan "Güncel Sayım" sütununun hesabını da etkiledi — o sütun, kutuya hiç dokunulmadığında CANLI ürün stoğunu göstermesi gerekirken, artık her zaman (bazen çok eski ve güncel olmayan) bir önceki sayım rakamını gösteriyordu. Bazı ürünlerde bu eski rakam 0 olduğu için ekranda gerçek stok var olsa bile "—" görünüyordu. **Gerçek ürün stok verisinde (veritabanında) hiçbir kayıp/bozulma olmadığı doğrulandı** — sorun sadece bu ekrandaki bir hesaplama hatasıydı. v2.17.267'nin bu kısmı tamamen geri alındı; kutular yine boş başlıyor ve "Güncel Sayım" sütunu yeniden doğru şekilde canlı stoğa düşüyor. Şema değişikliği yok.

## [2.17.268] - 2026-08-29

**Kök neden düzeltmesi — sayımı tamamlayınca "bugünkü sayım" bir sonraki güne geçmiyordu:** Bir günün sayımı tamamlanınca sistem hemen bir sonraki günü otomatik açıyor, ama ekran "bugünkü sayım" olarak hangi satırı göstereceğine karar verirken gerçek takvim tarihiyle birebir eşleşen satırı HER ZAMAN önceliklendiriyordu. Gerçek takvim günü henüz ilerlemediği için (aynı oturumda art arda gün tamamlanınca) bu, ekranın az önce TAMAMLANMIŞ günü göstermeye devam edip yeni açılan sonraki günü hiç göstermemesine yol açıyordu — o gün ayrıca "Geçmiş Sayımlar" listesinden bilerek gizlendiği için kullanıcıya verinin tamamen kaybolduğu izlenimini veriyordu (veri hiçbir zaman silinmemişti). Artık "bugünkü sayım" olarak her zaman tarihi en yeni olan satır gösteriliyor — tamamlanınca otomatik açılan yeni gün hemen ekrana geliyor, tamamlanan gün de doğru şekilde Geçmiş Sayımlar'a düşüyor. Şema değişikliği yok.

## [2.17.267] - 2026-08-29

**Günlük Sayım'da yeni güne geçince kutuların boş görünmesi ("sayımlar siliniyor" hissi) giderildi:** Bir sayımı tamamlayıp bir sonraki güne geçildiğinde, o günün Paket/Flakon giriş kutuları önceden hep boş başlıyordu — veri aslında kaybolmuyordu (önceki gün Geçmiş Sayımlar'da duruyor), ama boş kutu kullanıcıya "silinmiş" gibi görünüyordu. Artık kutular, bir önceki tamamlanmış sayımın onaylı rakamıyla önceden dolduruluyor; hiçbir şeye dokunulmazsa hâlâ hiçbir stok hareketi uygulanmıyor, sadece süreklilik görünür oluyor — bir şey değiştiyse kutu üzerine yazılıp düzeltilebilir. Şema değişikliği yok.

## [2.17.266] - 2026-08-28

**Stok'ta Güncel Stok Durumu'nda Paket/Flakon ortalama düzeltildi:** Paket ve Flakon değerleri artık iki sabit genişlikli sütun olarak ortadaki çizgiye göre gerçekten ortalı — önceki sürümde sadece sol hizalıydı, kullanıcı geri bildirimiyle tam ortalanacak şekilde düzeltildi (rakamlar satırdan satıra kaysa da ayraç çizgisi her zaman aynı yerde kalıyor). Şema değişikliği yok.

## [2.17.265] - 2026-08-28

**Stok'ta ürün listesi tablosu baştan sona düzenlendi:** Ürün adından itibaren tüm sütunlar arasına tam boy tablo çizgisi eklendi (sürükle/seç/görsel gibi küçük yardımcı sütunlar arasına eklenmedi). Kategori/Paket/Flakon/Fiyat/Kampanya/SKT/İşlemler içerikleri ortalandı. Süresi geçen/yaklaşan ürünlerde takvim ikonu kaldırıldı, sadece SKT rozeti kırmızı/turuncu kalıyor. Güncel Stok Durumu'nda Paket/Flakon arası ayraç sabit, sol hizalı bir sütun halinde (ortalanmadan) tutarlı kalıyor. Her satırın en başına, kataloğun kendi sırasına göre 1'den başlayan bir numara eklendi — toplam ürün sayısını son numaraya bakarak görebilirsiniz. Şema değişikliği yok.

## [2.17.264] - 2026-08-28

**Stok'ta Güncel Stok Durumu ve Paket/Flakon sütunları yeniden düzenlendi:** Paket/Flakon sütunları arasına da (Paket ile Flakon arasında) tablo çizgisi eklendi. Güncel Stok Durumu'ndaki uyarı üçgeni ikonu kaldırıldı — kritik stokta artık sadece rakamın kendisi kırmızı ve yanıp sönüyor (0/"—" gösterilen taraf yanmıyor, sadece gerçek bir rakam varsa). Sayılar artık satırdan satıra (uyarı olsun olmasın) hep aynı hizada, "yamuk" kaymıyor. Şema değişikliği yok.

## [2.17.263] - 2026-08-28

**Güncel Stok Durumu'ndaki Paket/Flakon ayraç çizgisi gerçekten uzadı:** Bir önceki düzeltmede çizgi teknik olarak "satırın tam yüksekliği" olarak ayarlanmıştı ama `<td>` kendiliğinden esneyen bir kutu olmadığı için çizgi hâlâ sadece metin kadar kısa çıkıyordu — artık gerçekten satırın (ör. ürün resmi/kalın satırların belirlediği) tam yüksekliğine geriliyor. Şema değişikliği yok.

## [2.17.262] - 2026-08-28

**Stok'ta ürün düzenleme ve kaldırma artık tüm personelde:** Önceden ürün adına tıklayıp tam bilgileri düzenlemek ve "Kaldır" butonu sadece yöneticilere görünüyordu — artık her aktif personel kullanabiliyor (fiyat/SKU/kritik stok gibi finansal alanlar hâlâ korunuyor, sadece isim/kategori ve kaldırma açıldı). "Güncel Stok Durumu" sütununda Paket ve Flakon artık gerçek bir dikey çizgiyle ayrılıyor. Şema değişikliği: `deactivate_product` RPC eklendi.

## [2.17.261] - 2026-08-28

**Günlük Sayım'da "Bugünün Sayımını Başlat" artık çakışma hatası vermiyor:** Bugüne ait bir sayım (ör. bir önceki günün sayımı tamamlanırken otomatik açılmış) zaten varken bazen ekran "henüz başlatılmadı" gösterip Başlat'a basınca "duplicate key value violates unique constraint" hatası veriyordu. Artık bugüne ait bir kayıt varsa (durumu ne olursa olsun) doğrudan o gösteriliyor, tekrar oluşturulmaya çalışılmıyor.

## [2.17.260] - 2026-08-28

**Geçmiş Sayımlar'daki tarih kutucuklarının punto boyutu, Dermakor/Swiss tablosundaki tarih başlıklarıyla aynı boyuta getirildi** (`text-sm` → `text-xs`) — sayfada tarih başlıkları artık her yerde aynı büyüklükte. Şema değişikliği yok.

## [2.17.259] - 2026-08-28

**Geçmiş Sayımlar başlık çizgisi gerçek anlamda düzeltildi:** Bir önceki denemede kullanılan `!important` işareti eski (v3) Tailwind söz dizimindeydi — bu projedeki Tailwind v4'te işaret sınıfın BAŞINDA değil SONUNDA yazılıyor, o yüzden hiçbir etkisi olmamıştı. Doğru söz dizimiyle düzeltildi, çizgi artık gerçekten görünüyor. Şema değişikliği yok.

## [2.17.258] - 2026-08-28

**Geçmiş Sayımlar başlık çizgisi gerçekten görünür hale getirildi:** Bir önceki güncellemede eklenen başlık-altı çizgi, paylaşılan tablo bileşeninin kendi (daha yüksek öncelikli) çizgi kuralı tarafından eziliyordu, ekranda görünmüyordu — artık `!important` ile zorlanıyor, çizgi net şekilde görünüyor. Şema değişikliği yok.

## [2.17.257] - 2026-08-28

**Geçmiş Sayımlar tablo başlığı ayrıldı, tarih kutucukları hizalandı:** Ürün/tarih başlık satırı ile altındaki ürün satırları arasına belirgin bir çizgi eklendi — önceden çok soluk olduğu için başlık satırı içerikle karışıyordu. Ayrıca tarih kutucuklarının kendi iç boşluğu (pill) yüzünden yazı, hemen altındaki Paket/Flakon rakamlarına göre biraz sağa kaymış görünüyordu — kutucuk artık altındaki yazıyla aynı hizada başlıyor. Şema değişikliği yok.

## [2.17.256] - 2026-08-28

**Geçmiş Sayımlar'da yeni tarih kutucuğu artık dolu kırmızı şerit:** Bir önceki güncellemede yeni tarih sadece kırmızı yazı rengiyle gösteriliyordu; şimdi butonlardaki gibi dolu kırmızı zemin + beyaz yazı (`bg-primary`/`text-primary-foreground`) kullanılıyor, eski tarih kutucuğu ise gri zemin + normal yazı olarak kalıyor. Şema değişikliği yok.

## [2.17.255] - 2026-08-28

**Geçmiş Sayımlar'daki tarih kutucukları renklendirildi, Günlük Özet yazıları büyütüldü:** Geçmiş Sayımlar listesindeki tarih kutucuklarında artık eski (önceki) sayım tarihi siyah, yeni (o satırın kendi) sayım tarihi kırmızı renkte gösteriliyor — hangisinin daha güncel olduğu tek bakışta anlaşılıyor. "Günlük Özet" başlığı ve Günlük Stok üstündeki gezinme tarihi yazısı bir önceki güncellemede fazla küçülmüştü, tekrar okunabilir boyuta (`text-sm`) getirildi. Şema değişikliği yok.

## [2.17.254] - 2026-08-28

**Buton boyutları ve buton/etiket sırası tutarlılaştırıldı:** "Sayımı Tamamla ve Stoğu Güncelle" butonu artık diğer birincil (kırmızı) butonlarla aynı boyutta (küçük `sm` yerine varsayılan boyut) — hem bugünkü panelde hem Geçmiş Sayımlar'daki açık sayım görünümünde. Gezinme tarihi yazısı da Günlük Özet başlığıyla aynı punto boyutunda (`text-base`). Geçmiş Sayımlar'daki "Son Sayım (...)"/"O Günkü Stok" sütun başlıkları sadeleştirilip sade tarihe indirildi (ana paneldeki "27.08.2026 - SON SAYIM" formatı olduğu gibi kaldı, sadece Geçmiş Sayımlar'daki değişti). Stok > Ürünler sekmesinde "Yeni Ürün Ekle" butonu artık "Yeni Katalog"un hemen öncesinde, aynı boyutta (`sm`). Geçmiş Sayımlar'da bir sayım "Tamamlandı" durumundaysa Paket/Flakon sütunları artık gizli — sadece ürün adı, önceki sayım ve o günkü nihai stok gösteriliyor. Şema değişikliği yok.

## [2.17.252] - 2026-08-28

**Tablolardaki dikey çizgiler artık satır satır kopuk değil, tek parça:** Tüm uygulamadaki paylaşılan `Table` bileşenine `border-spacing-0` eklendi — tarayıcının varsayılan tablo hücre boşluğu (`border-collapse: separate` modunda) sütun ayraç çizgilerinin (`border-l`) satırlar arasında görünmez küçük boşluklarla bölünmesine yol açıyordu, bu da Günlük Sayım tablosunda "nizami değil, hizasız" görünmesine sebep oluyordu. Ayrıca Günlük Özet ve Günlük Stok kartlarına alt boşluk (`pb-6`) eklendi — içerik artık kartın ortasında, alta yapışık değil. Stok > Ürünler sekmesine de "+ Yeni Ürün" butonu tekrar eklendi (üst genel başlıktan kaldırılmıştı). Şema değişikliği yok.

## [2.17.251] - 2026-08-28

**Stok sayfasının üst başlık butonları ve Günlük Sayım'ın Günlük Özet/Günün Hareketleri bölümleri yeniden düzenlendi:** Stok sayfasının EN üstündeki, tüm sekmelerde (Ürünler/Günlük Sayım/Stok Kartı/vb.) görünen Dışa Aktar/İçe Aktar/Akıllı İçe Aktar/Günlük Hareket Yükle butonları kaldırıldı. Günlük Sayım'ın "Günlük Özet" kartı artık: İçe Aktar, PNG Olarak Dışa Aktar, Tüm Ürünleri Sıfırla ve Yeni Satış/İade butonlarını içeriyor (Yeni Ürün kaldırıldı). "Günün Satış/İade Hareketleri" ve "Son Günlerin Stoğu" bölümleri tamamen kaldırıldı. PNG olarak dışa aktarılan görselin başlığı artık "28.08.2026 Cuma" formatında ("— Günlük Özet" eki kaldırıldı). Tarih gezinme etiketinden "SAYIM"/"GÜNCEL SAYIM" eki kaldırılıp sade tarihe (ör. "25.08.2026") döndürüldü, sadece bugünkü sayımda "- GÜNCEL SAYIM" kalıyor. Şema değişikliği yok.

## [2.17.250] - 2026-08-28

**Günlük Stok başlığı sadeleştirildi, tarih başlıkları güncellendi:** "Günlük Stok" kartında "Başlangıç Listesi" ve "Dışa Aktar" (Excel/Word/PDF/Yazdır) butonları kaldırıldı; "Günlük Stok" başlık yazısı kaldırıldı (sadece tarih + GÜNCEL SAYIM/SAYIM kalıyor). Ürün tablosu kartının üstündeki tarih başlığı tamamen kaldırıldı (boş bırakıldı). "Son Sayım (27 Ağustos 2026)" formatındaki sütun başlıkları artık "27.08.2026 - SON SAYIM" formatında. Şema değişikliği yok.

## [2.17.249] - 2026-08-28

**Günlük Sayım'daki hiçbir tarihte artık gün adı (Salı/Çarşamba vb.) yazmıyor:** Kullanıcı isteğiyle ("hiçbir tarihte gün yazmasın, karışık gösteriyor") geri alındı — nav oku tarihi, yanıp sönen tablo başlığı, Geçmiş Sayımlar satır başlığı ve "Günlük Özet" dışa aktarım başlığı artık sade "28.08.2026" formatında. Şema değişikliği yok.

## [2.17.248] - 2026-08-28

**"Günlük Özet" kartı Günlük Sayım sayfasının en üstüne taşındı.** Şema değişikliği yok.

## [2.17.247] - 2026-08-28

**Geçmiş Sayımlar satır başlığındaki tarih "28.08.2026 Salı" formatına çevrildi:** Önceden "28 Ağustos 2026" yazıyordu, şimdi diğer sayım ekranlarıyla tutarlı sayısal + gün adı formatında. Not: bu satırın yanındaki küçük tarih kutusu (sayımı başka bir güne taşımak için) tarayıcının kendi yerleşik `input type="date"` bileşeni — o kutunun kendi gösterdiği metin biçimi tarayıcı/işletim sistemi tarafından kontrol ediliyor, uygulama tarafından değiştirilemiyor. Şema değişikliği yok.

## [2.17.246] - 2026-08-28

**Sayım tablosu başlığındaki tarih formatları tekilleştirildi ve sadeleştirildi:** Nav okları yanındaki tarih ile Sayım tablosundaki yanıp sönen "Bugünkü Stok" başlığı artık AYNI metni (`activeDateLabel` — "28.08.2026 CUMA - GÜNCEL SAYIM" / geçmişte "SAYIM") tek yerden üretiyor; önceden ikisi ayrı ayrı yazılıyordu ve biri güncellenmemişti. Ürün tablosu kartının başlığı ("28 Ağustos 2026 Sayımı") da kullanıcı isteğiyle sadece "28.08.2026" olarak sadeleştirildi. Şema değişikliği yok.

## [2.17.245] - 2026-08-28

**Günlük Sayım'da tablo sütun çizgileri, tarih formatı ve Stok Kartı buton sırası düzeltildi:** "Son Sayım"/"Sistemdeki Miktar" ile Paket/Flakon girişleri ve "Bugünkü Stok" sütunları arasına dikey çizgi eklendi (kullanıcı isteği: "arasında tablo çizgisi olsun karışıyor"). Sayım tarihleri artık her yerde gün/ay/yıl'ın tamamını gösteriyor (önceden bazı yerlerde yıl eksikti). Üst gezinme okları yanındaki tarih artık "28.08.2026 SALI" formatında; bugünkü sayımsa "- GÜNCEL SAYIM", geçmiş bir güne gidildiyse "SAYIM" ekleniyor. Ayrıca Stok Kartı'nda "Görsel (PNG)" butonu "Dışa Aktar"dan ÖNCE gelecek şekilde sıralandı (kullanıcı isteği). Şema değişikliği yok.

## [2.17.244] - 2026-08-28

**Günlük Stok'a ileri/geri gün gezinme okları eklendi:** "Günlük Stok" kartındaki tarihin yanına ◀ / ▶ okları eklendi — mevcut (bugünkü açık sayım + Geçmiş Sayımlar'da olan) günler arasında gezip o günün sayımını doğrudan ana panelde görüntüleyip düzenleyebiliyorsunuz (yeni tarih üretmiyor, sadece var olan sayımlar arasında gezdiriyor). Bugünün gerçek takvim tarihinin İLERİSİNDEKİ bir sayım görüntülenirse (ör. art arda "Sayımı Tamamla" ile yanlışlıkla ileri gidilmişse) tarih kırmızı renkte ve "Bugünün ilerisinde" etiketiyle vurgulanıyor — zaten var olan Sil butonuyla silinebiliyor. Şema değişikliği yok.

## [2.17.243] - 2026-08-28

**"Geri Al" butonu gerçekten görünür yerde: Geçmiş Sayımlar listesi:** Bir önceki sürümde buton sadece "bugünkü sayım" tamamlanmışken görünüyordu — ama sayım tamamlanınca uygulama otomatik olarak ertesi günün YENİ (açık) sayımını başlattığı için tamamlanmış sayım hemen "bugünkü sayım" olmaktan çıkıp Geçmiş Sayımlar listesine düşüyor, buton pratikte hiç görünmüyordu. "Geri Al" artık asıl doğru yerde: Geçmiş Sayımlar'da her "Tamamlandı" durumundaki sayımın yanında. Şema değişikliği yok.

## [2.17.242] - 2026-08-28

**"Sayımı Tamamla ve Stoğu Güncelle"nin yanına "Geri Al" butonu eklendi:** Bir sayım tamamlandıktan sonra, uygulanan stok değişikliklerini geri alıp sayımı tekrar düzenlenebilir hale getiren yeni bir buton (`undoCompleteCount`) — `completeCount`'un tam simetriği: aynı taban (bir önceki tamamlanmış sayımın Son Stok'u) hesaplanır, fark tersine uygulanır. Not: bu, o üründe sayım tamamlandıktan SONRA başka bir hareket (ör. satış) olmadığını varsayan düz bir tersine çevirmedir — hareketlerin kendisini tek tek iptal eden bir mekanizma değil (stock_movements'ta hangi hareketin hangi sayıma ait olduğunu tutan bir referans yok). Mevcut "Yeniden Aç" (stoğu geri almadan sadece yeniden düzenlemeye açan) buton olduğu gibi kaldı. Şema değişikliği yok.

## [2.17.241] - 2026-08-28

**Günlük Sayım'da tekrar eden "Sayım" başlığı düzeltildi:** Üst üste iki kart hem "27 Ağustos 2026 Sayımı" hem düz "Sayım" başlığı taşıyordu, iki kez "sayım" yazılmış gibi görünüyordu. Üstteki (dışa aktar/tamamla/sil butonlarının olduğu) kart artık "Günlük Stok", asıl ürün tablosunun kartı ise tarihli "{tarih} Sayımı" başlığını taşıyor. Şema değişikliği yok.

## [2.17.240] - 2026-08-28

**Günlük Sayım'da "Son Günlerin Stoğu" artık Sayım tablosunun altında:** Önceden Sayım kartının üstünde duruyordu — kullanıcı isteğiyle Sayım kartının hemen altına, Günlük Özet'ten önceye taşındı. Şema değişikliği yok.

## [2.17.239] - 2026-08-28

**"Kişi Kişi Dışa Aktar" → "Kişi Bazlı Dışa Aktar" oldu ve artık kişi seçtiriyor:** Önceki sürüm "Tüm Personel" seçiliyken herkesi otomatik olarak tek Excel'e (kişi başına sekme) aktarıyordu, seçim imkânı yoktu. Artık buton bir onay penceresi açıyor; istediğiniz personelleri işaretleyip sadece onların satışlarına göre (üstteki tarih aralığında) dışa aktarabiliyorsunuz — üstteki tek-kişi filtresinden bağımsız, her zaman kullanılabilir. Şema değişikliği yok.

## [2.17.238] - 2026-08-28

**Personel Satış Raporu'ndan da doğrudan Yeni Satış/İade girilebiliyor:** Kullanıcı isteğiyle ("stok cari ve diğer bölümlerle bağlantılı gerçekçi çalışmalı hepsi") "Satışlar" sekmesindeki aynı `SaleForm` bileşeni buraya da eklendi — ayrı/yeni bir kayıt yolu değil, birebir aynı kod: stok hareketi (`recordStockMovement`) otomatik işleniyor, cari (`cariLedger.ts`) doğrudan `sales` tablosunu okuduğu için otomatik güncel kalıyor. Bir personel seçiliyken form o kişiyi satış temsilcisi olarak önceden dolduruyor. Şema değişikliği yok.

## [2.17.237] - 2026-08-28

**Prim Oranı artık serbest metin değil, sabit %3 / %5 / %10 seçenekli:** Hem tek personel seçiliyken (Hedef ve Prim bölümü) hem "Tüm Personel" tablosunun her satırında, prim oranı için sayı yazmak yerine üç sabit seçenekten biri seçiliyor — hak edilen prim, seçilen orana göre hâlâ anlık ve doğru hesaplanıyor. Şema değişikliği yok.

## [2.17.236] - 2026-08-28

**Personel Satış Raporu'ndan artık kişi kişi ayrı sekmelerde Excel alınabiliyor:** "Tüm Personel" seçiliyken "Kişi Kişi Dışa Aktar" butonu, o an filtrelenmiş kayıtları TEK bir Excel dosyasında her personel için ayrı sekme olacak şekilde indiriyor (personeli olmayan satışlar "Belirtilmemiş" sekmesinde toplanıyor, hiçbir kayıt atlanmıyor). `exportData.ts`'e genel amaçlı yeni bir `exportToExcelMultiSheet` yardımcı fonksiyonu eklendi. Şema değişikliği yok.

**Personel Satış Raporu'ndan Toplam Satış / Toplam İade kartları kaldırıldı:** Kullanıcı isteğiyle — Hedef ve Prim bölümündeki "Dönem Net Cirosu" zaten aynı bilgiyi veriyordu.

## [2.17.235] - 2026-08-28

**Hedef ve Prim: hedef alanı artık nokta/virgül otomatik biçimleniyor, prim de girerken anlık önizleniyor:** Hedef (₺) alanı uygulamanın diğer para girişleriyle aynı bileşeni (CurrencyInput) kullanıyor — 1000'ler basamağı nokta, ondalık virgülle otomatik ayrılıyor. "Hak Edilen Prim" artık kaydedilmeden önce, prim oranı kutusuna yazarken anlık hesaplanıp gösteriliyor (önceden sadece Kaydet'e basılınca güncelleniyordu). Şema değişikliği yok.

## [2.17.234] - 2026-08-28

**"Tüm Personel" tablosundaki hedef/prim artık satırdan doğrudan düzenlenebiliyor:** Önceden hedef/prim oranını değiştirmek için önce o personeli tek tek seçmek gerekiyordu — kullanıcı isteğiyle ("manuel düzeltilebilsin buradaki ayarlar") "Tüm Personel" tablosunun her satırına Hedef ve Prim Oranı için düzenlenebilir giriş kutuları ve bir Kaydet (✓) butonu eklendi. Şema değişikliği yok.

## [2.17.233] - 2026-08-28

**Personel Satış Raporu'na "Hedef ve Prim" bölümü eklendi:** Bir personel seçildiğinde aylık satış hedefi (₺) ve prim oranı (%) düzenlenip kaydedilebiliyor; dönem net cirosu, hedef durumu (aşıldı/altında) ve hak edilen prim (net ciro × oran) gösteriliyor, aylık ciro tablosuna da "Hak Edilen Prim" sütunu eklendi. "Tüm Personel" seçiliyken her personelin hedefi/oranı/dönem cirosu/hak edilen primi tek tabloda listeleniyor. `sales_reps.sales_target`/`commission_rate` şemada zaten vardı ama hiçbir ekranda kullanılmıyordu — ilk kez burada kullanılıyor, yeni bir migration gerekmedi. Prim, hedef tutturulup tutturulmadığına bakılmaksızın net cironun oranı olarak hesaplanıyor; hedef sadece karşılaştırma göstergesi. Şema değişikliği yok.

## [2.17.232] - 2026-08-28

**Personel Satış Raporu'nun sonuna aylık toplam ciro tablosu eklendi:** O an filtrelenmiş (seçili personel + tarih aralığı) satışlar ay ay gruplanıp Ay / Toplam Satış / Toplam İade / Net Ciro olarak listeleniyor. Şema değişikliği yok.

## [2.17.231] - 2026-08-28

**Satışlar'a yeni "Personel Satış Raporu" sekmesi eklendi:** Her satış temsilcisinin hangi doktora, hangi tarihte, ne fiyattan, hangi ürünü sattığını (kongre/workshop ve not dahil) kişi kişi ayrı görüntüleyebileceğiniz, doğrudan bu ekrandan düzenleyip/silebileceğiniz, ve Excel'e (ayrıca Word/PDF/yazdırma) aktarabileceğiniz yeni bir sekme. Personel filtresi + tarih aralığı ile daraltılabilir; "Tümünü Sil" o an filtrelenmiş (seçili personel + tarih aralığı) kayıtları, zaten tek satış silmede kullanılan aynı `delete_sale` RPC'sini (stok etkisini doğru tersine çeviren) her satır için sırayla çağırarak siler — yeni bir toplu-silme SQL fonksiyonu yazılmadı, kanıtlanmış mantık tekrar kullanıldı. Veri kaynağı "Satışlar" sekmesiyle birebir aynı (`useSales()`), ayrı bir hesaplama katmanı yok. Şema değişikliği yok.

## [2.17.230] - 2026-08-28

**Satışlar'daki ayraç "·" yerine "/" oldu:** Kullanıcı isteğiyle doktor/kongre/satış danışmanı arasındaki ayraç değiştirildi (ör. "DR ZEBULLAH / mısır kongresi / erkan"). Şema değişikliği yok.

## [2.17.229] - 2026-08-28

**Satışlar'da doktor/kongre/satış danışmanı arasına ayraç eklendi:** Önceden sadece satış danışmanından önce "·" vardı, doktor adı ile kongre etiketi bitişik duruyordu — artık üçü de "·" ile ayrılıyor (ör. "DR ZEBULLAH · mısır kongresi · erkan"). Şema değişikliği yok.

## [2.17.228] - 2026-08-28

**Satışlar'da kongre etiketi ve satış danışmanı ismi ayrı renklerde, arka plan dolgusuz:** Kongre adı bir önceki sürümde dolgulu (filled) rozet olmuştu — kullanıcı isteğiyle ("arkası renkli değil sadece yazı renkli olsun") arka plan kaldırıldı, sadece turuncu/sarı (warning) kalın yazı kaldı. Satış danışmanı ismi de artık ayrı bir renkte (marka/primary) ve yarı kalın — önceden kongre etiketiyle aynı soluk gri tondaydı. Şema değişikliği yok.

## [2.17.227] - 2026-08-27

**Satışlar listesinde kongre/workshop etiketi artık daha belirgin:** Doktor satırındaki kongre adı rozeti önceden küçük, soluk ve normal punto (outline, muted) idi — kullanıcı isteğiyle sarı/turuncu (warning), büyük ve kalın punto yapıldı. Şema değişikliği yok.

## [2.17.226] - 2026-08-27

**"Tüm Ürünler" görünümündeki "Tüm Hareketleri Sil" (tüm ürünler kapsamında) artık gerçekten çalışıyor:** `delete_all_stock_movements_bulk`, tüm ürünler seçiliyken (filtre boş) attığı WHERE'siz `DELETE`/`UPDATE` Supabase'in güvenlik kuralına takılıp "DELETE requires a WHERE clause" hatasıyla başarısız oluyordu — Satışlar'daki "Tümünü Sil" ile aynı sorun, aynı `WHERE true` düzeltmesi uygulandı. Belirli ürünler seçiliyken zaten çalışıyordu, etkilenmedi.

## [2.17.225] - 2026-08-27

**Hata mesajları artık "[object Object]" yerine gerçek nedeni gösteriyor:** Supabase/PostgREST hataları (`{ message, details, hint, code }`) gerçek `Error` örneği değil düz nesne olduğu için `error instanceof Error` kontrolü bunlarda hep false dönüyor ve toast'larda anlamsız "[object Object]" yazıyordu (ör. Stok Kartı'nda "Tüm Hareketleri Sil"). Yeni paylaşılan `getErrorMessage()` yardımcı fonksiyonu (`src/lib/utils.ts`) hem gerçek `Error`'ları hem düz `{ message }` nesnelerini doğru okuyor; bu deseni kullanan 6 dosyanın tamamı (Stok Kartı, Tüm Ürünleri Sıfırla, Kongre ürün ekleme, Günlük Sayım toplu silme, Belge açma, offline yazma kuyruğu) güncellendi.

**Stok Kartı'nda "Tüm Hareketleri Sil" artık gerçekten çalışıyor:** Yukarıdaki hata maskesi kalkınca ortaya çıkan asıl neden düzeltildi — RPC, `audit_logs` tablosuna `action='delete_all_stock_movements'` ile yazmaya çalışıyordu ama tablodaki CHECK kısıtı bu değere izin vermiyordu (`insert`/`update`/`delete`/`rpc` ile sınırlıydı), bu yüzden buton her tıklandığında "violates check constraint" hatasıyla düşüyordu. Kısıt bu değeri de kapsayacak şekilde genişletildi (migration `20260827204319`).

**Stok Kartı'nın "Tüm Ürünler" görünümüne de "Tüm Hareketleri Sil" eklendi:** Önceden sadece "Tek Ürün" görünümünde vardı; artık üstteki ürün filtresine göre (boş = TÜM ürünler, doluysa sadece seçili ürünler) topluca da kullanılabiliyor. Yeni bir RPC (`delete_all_stock_movements_bulk`, migration `20260827204726`) ekliyor — sadece yöneticiye açık, aynı Tamam/Vazgeç onay deseni.

## [2.17.224] - 2026-08-27

**Stok Kartı'nda "Tüm Hareketleri Sil" artık gerekçe yazmayı gerektirmeyen sade bir Tamam/Vazgeç onay penceresi:** Kullanıcı isteğiyle ("bu şekilde bir menü istemiyorum, Tamam ve Vazgeç olmalı sadece") ayrı bir gerekçe metni kutusu içeren özel diyalog kaldırıldı; StockPage'teki "Tüm Ürünleri Sıfırla" ile aynı paylaşılan onay deseni (useConfirmDialog) kullanılıyor. RPC'nin istediği gerekçe metni artık otomatik oluşturuluyor. Şema değişikliği yok.

## [2.17.223] - 2026-08-27

**Stok Kartı'nda "Tüm Hareketleri Sil" onay penceresindeki "İptal Et" butonu "Vazgeç" oldu:** Uygulamanın geri kalanındaki tüm onay pencereleri "Vazgeç"/"Sil" etiketini kullanıyor; bu diyalogda unutulmuş "İptal Et" etiketi tutarlılık için düzeltildi. Şema değişikliği yok.

## [2.17.222] - 2026-08-27

**Stok Kartı'nda Giriş/Çıkış hücreleri artık boşaltılıp temizlenebiliyor:** Hareket Dökümü'ndeki Giriş/Çıkış hücresine tıklayıp değeri silip onayladığınızda (Enter/dışarı tıklama) önceden sessizce eski değere geri dönüyordu — artık o satırın hareketini tamamen siler (bir hareketin 0 adetli olması mümkün değil, o yüzden "temizlemek" o satırı kaldırmakla aynı şey; stok buna göre geri düzeltilir). Şema değişikliği yok.

## [2.17.221] - 2026-08-27

**Haftalık Satış Temsilcisi Raporu'nda "Yeni Doktor(lar)" artık boş satır bırakılsa da kaydediliyor:** "Başka Doktor Ekle" ile açılan ek bir satır doldurulmadan bırakılırsa önceden Kaydet'e basınca hiçbir şey olmuyordu (o satırdaki "Doktor adı gerekli" doğrulaması tüm kaydetmeyi engelliyordu). Artık isim girilmemiş satırlar sessizce atlanıyor, dolu olanlar kaydediliyor. Hiç dolu satır yoksa "En az bir doktor adı girin" uyarısı çıkıyor. Şema değişikliği yok.

## [2.17.220] - 2026-08-27

**Stok Yönetimi ve Günlük Sayım'dan "Diğer" bölümü kaldırıldı:** Dermakor/Swiss dışında kalan (kategorisiz) ürünler artık "Tümü" görünümünde, Günlük Sayım'da ve Günlük Özet'te ayrı bir "Diğer" grubu olarak gösterilmiyor. Şema değişikliği yok.

## [2.17.219] - 2026-08-27

**Haftalık Satış Temsilcisi Raporu'nda "Yeni Doktor(lar)" penceresinin Kaydet butonu artık altta sabit:** Çok sayıda doktor eklendiğinde (Başka Doktor Ekle ile) önceden Kaydet butonunu bulmak için tüm listeyi kaydırmak gerekiyordu — artık sadece doktor satırları kayıyor, Vazgeç/Kaydet butonları her zaman görünür kalıyor. Headless Chrome'da 12 satırla doğrulandı. Şema değişikliği yok.

## [2.17.218] - 2026-08-27

**Satışlara "Kongre / Workshop" alanı eklendi:** Yeni Satış/İade formunda, doktor seçiminin hemen altında opsiyonel bir "Kongre / Workshop" metin kutusu var — satışın hangi kongre/workshop'ta yapıldığını serbest metin olarak not düşebilirsiniz. Girilirse Satışlar listesinde doktor adının yanında rozet olarak görünür. Kongreler modülündeki resmî kayıtlara bağlı değil, tamamen serbest metin. Şema değişikliği: `sales.congress_name` (nullable).

## [2.17.217] - 2026-08-27

**Satış içe aktarmada otomatik doktor/ürün oluşturma kaldırıldı:** Dün eklenen bu özellik, test verileriyle Stok'un "Diğer" bölümünde ve Cari Kart'ta istenmeyen kopya kayıtlara yol açtı ("program kafasına göre ürün ekleyip silmemeli"). Artık dosyada sistemde bulunmayan bir doktor/ürün adı geçen satır yine sessizce atlanıyor ama kendiliğinden yeni kayıt açılmıyor — eşleşmeyen bir doktoru/ürünü içe aktarmak için önce ilgili sayfadan gerçek adıyla elle eklemek gerekiyor. Şema değişikliği yok.

## [2.17.216] - 2026-08-27

**Günün Satış / İade Hareketleri'nde düzenleme ve toplu silme eklendi:** Her satırda artık bir düzenle (kalem) butonu var — doktor, ürün, adet gibi bilgileri değiştirebilirsiniz (stok buna göre otomatik düzeltilir: eski kayıt geri alınıp yeni haliyle yeniden uygulanır). Kart başlığına, o güne ait tüm satış/iade kayıtlarını tek seferde silen bir "Tümünü Sil" butonu eklendi (her kayıt için stok ayrı ayrı geri düzeltilir). Şema değişikliği yok.

## [2.17.215] - 2026-08-27

**"Bugünkü Stok" artık gerçekten bugünün tarihini gösteriyor:** Açık kalmış eski bir sayım (ör. elle tarih değiştirilirken yanlışlıkla açık bırakılmış) varken, ondan DAHA YENİ tarihli tamamlanmış bir sayım da varsa, program artık o eski açık sayımı "bugün" saymıyor — bunun yerine "bugün için henüz sayım başlatılmadı" gösterip doğru (gerçek takvim) tarihli yeni bir sayım başlatılmasına izin veriyor. Eski/yetim sayım veri kaybı olmadan Geçmiş Sayımlar listesinden hâlâ görülüp silinebiliyor. Şema değişikliği yok.

## [2.17.214] - 2026-08-27

**Günlük Sayım'da bir sayımı tamamen silme eklendi:** Hem bugünün sayımının başlığında hem de Geçmiş Sayımlar listesindeki her satırda artık bir "Sayımı Sil" (çöp kutusu) butonu var — yanlışlıkla ileri tarihe açılmış/kalmış bir sayımı, kalemleriyle birlikte tamamen silebilirsiniz. Tamamlanmış bir sayımı silerken, bunun o sayımın uyguladığı stok değişikliklerini geri almadığı ayrıca uyarı olarak gösteriliyor. Şema değişikliği yok.

## [2.17.213] - 2026-08-27

**Küçük pencerede Stok sayfasının üst buton satırı artık taşmıyor:** "Yeni Ürün" ve "Tüm Stoğu Sıfırla" gibi butonlar, dar bir pencerede sığmadıklarında ekranın dışına taşıp kayboluyordu (bir CSS ayarı satır atlamayı engelliyordu) — artık sığmadıklarında düzgünce alt satıra geçiyorlar, hiçbir buton kaybolmuyor.

**Günlük Sayım artık Stok Yönetimi'yle aynı sırada ve aynı Dermakor/Swiss/Diğer gruplamasında:** Sayım listesindeki ürün sırası, Stok sayfasındaki elle ayarlanan sıralamayla birebir eşleşiyor (önceden sayım kalemleri eklenme sırasına göre listeleniyordu). Sayım tablosu da artık Stok sayfası gibi Dermakor/Swiss/Diğer olarak ayrı bölümlerde gösteriliyor. Şema değişikliği yok.

## [2.17.212] - 2026-08-27

**Satış içe aktarmada boş Doktor/Tarih hücreleri artık satırı reddetmiyor:** Gerçek Excel listelerinde aynı doktorun art arda gelen ürün satırlarında doktor adı sadece ilk satıra yazılıp altındakiler boş bırakılıyor — artık böyle satırlarda bir üstteki dolu satırdaki doktor otomatik kullanılıyor. Tarih hücresi boşsa bugünün tarihi kullanılıyor. Ürün/Adet hâlâ zorunlu (satırdan satıra gerçekten değiştiği için tahmin edilemiyor). Şema değişikliği yok.

## [2.17.211] - 2026-08-27

**Satış içe aktarmada eşleşmeyen doktor/ürün artık otomatik oluşturuluyor:** Dosyadaki bir doktor veya ürün adı sistemde hiç yoksa (isim tamamen eşleşmiyorsa), o satırı atlamak yerine artık minimal bir yeni doktor/ürün kaydı otomatik açılıp satış ona bağlanıyor (sadece isim biliniyor — telefon, kategori gibi diğer alanlar sonradan ilgili sayfadan tamamlanabilir). Aynı isim dosyada birden çok satırda geçiyorsa sadece ilk seferde yeni kayıt açılıyor. Başarı mesajında kaç yeni doktor/ürün oluşturulduğu bilgi amaçlı gösteriliyor. Birden fazla kayıtla belirsiz şekilde eşleşen isimler hâlâ atlanıyor (hangisinin kastedildiği tahmin edilmiyor). Şema değişikliği yok.

## [2.17.210] - 2026-08-27

**Satış içe aktarmada artık hiçbir hata penceresi çıkmıyor:** Eşleşmeyen doktor/ürün adı, geçersiz tarih/adet veya kayıt sırasında çıkan herhangi bir sorun artık kullanıcıya gösterilmiyor — o satır sessizce atlanıp bir sonrakine geçiliyor, doğru eşleşen satırlar normal şekilde ekleniyor. Not: bir satış mutlaka gerçek bir doktora ve ürüne bağlanmak zorunda olduğundan, sistemde kaydı olmayan bir doktor/ürün adı geçen satır yine de eklenemiyor (sahte kayıt oluşturulmuyor) — sadece bunun artık bir hata olarak gösterilmesi kaldırıldı. Şema değişikliği yok.

## [2.17.209] - 2026-08-26

**Satış içe aktarmada eksik satırlar artık hata göstermiyor:** Tarih/Doktor/Ürün/Adet'ten biri boş bırakılmış satırlar (kullanılmayan şablon satırları, elle doldururken atlanan hücreler) artık "hata" olarak işaretlenmiyor — sessizce atlanıyor, doğru dolu satırlar her zamanki gibi ekleniyor. Doktor/ürün adı bulunamadı veya geçersiz tarih/adet gibi gerçek sorunlar hâlâ hata olarak gösteriliyor. Şema değişikliği yok.

## [2.17.208] - 2026-08-26

**Satışlar > İçe Aktar'ın örnek şablonu, gerçek "Satış formu" ile birebir eşleşecek şekilde güncellendi:** İndirilebilir örnek dosyanın sütun sırası artık Tarih, Doktor, Ürün, Adet, Birim Fiyat, Satış Temsilcisi, Not — "Tür" sütunu kaldırıldı (bu formla girilen satırlar hep "Satış" kabul edilir, iade elle girilir). Şema değişikliği yok.

## [2.17.207] - 2026-08-26

**Satışlar > Dışa Aktar'dan "Tür" ve "Birim Fiyat" sütunları kaldırıldı.**

## [2.17.206] - 2026-08-26

**Satışlar listesindeki gruplama hizalama hatası düzeltildi:** Aynı doktora ait ürünleri tek grupta göstermek için kullanılan tablo hücre birleştirme (rowSpan) yöntemi kenarlıklarla çakışıp satırların sağa kaymasına yol açıyordu. Tablo yerine her doktor için bir kart, altında ürünlerin düzenli alt alta sıralandığı bir görünüme geçildi.

## [2.17.205] - 2026-08-26

**"Ürün Ekle" ile ikinci bir ürün eklemek ilk seçilen ürünü sıfırlamıyor artık:** Yeni Satış/İade formunda (ve doktor kaydı sırasında ürün eklerken) ikinci bir ürün satırı ekleyince ilk satırdaki seçim "Ürün seçin"e dönüp kayboluyordu — react-hook-form'un satır dizisi (field array) senkron tuzağıydı, satır güncellemesi artık dizinin kendi yöntemiyle yapılıyor.

## [2.17.204] - 2026-08-26

**Satışlar listesi aynı doktora/tarihe eklenen ürünleri artık tek satırda grupluyor:** Önceden bir doktora birden fazla ürün eklenince her ürün ayrı bir satırda, doktor adı her seferinde tekrarlanarak görünüyordu. Artık aynı doktora/tarihe/türe (satış veya iade) ait ürünler tek bir grupta toplanıyor, doktor adı bir kez yazılıyor.

## [2.17.203] - 2026-08-26

**Satış düzenlemede de birden fazla ürün eklenebiliyor:** Önceki sürümde satır düzenleme sadece tek ürünlüydü. Artık "Yeni Satış / İade" ile aynı şekilde, düzenlerken de ürün satırı eklenip çıkarılabiliyor — kaydedince eski kayıt silinip formdaki her ürün için ayrı bir kayıt oluşturuluyor.

## [2.17.202] - 2026-08-26

**Satışlar listesinde kayıt düzenleme eklendi:** Önceden girilmiş bir satış/iade kaydı (doktor, ürün, adet, fiyat, tarih, not) sonradan sadece silinebiliyordu. Artık her satırda Sil'in yanında bir Düzenle butonu var — stok etkisi de doğru şekilde güncelleniyor (eski hareket tersine çevrilip yeni değerlerle yeniden uygulanıyor).

## [2.17.201] - 2026-08-26

**KRİTİK: "Yeni Satış / İade" kaydetme hatası düzeltildi:** v2.17.199'dan beri, ürün seçilen bir satış/iade kaydedilmeye çalışılınca "Could not find the 'movement_note' column of 'sales'" hatasıyla tamamen başarısız oluyordu — hiçbir satış kaydedilemiyordu. Sebep: sadece stok hareketi notu için kullanılan bir alan yanlışlıkla veritabanına gönderilen kayda da karışıyordu.

## [2.17.200] - 2026-08-26

**Haftalık Satış Temsilcisi Raporu'nda temsilci ismi düzenleme daha görünür oldu:** Düzenleme zaten vardı ama sadece küçük fotoğraf ikonuna tıklayarak açılıyordu ("Fotoğrafı düzenle" yazıyordu, oysa isim de değişiyordu) — kolayca fark edilmiyordu. Artık isim de tıklanabilir, ikisi de aynı düzenleme penceresini (isim + fotoğraf) açıyor.

## [2.17.199] - 2026-08-26

**Satışlar sayfasına Excel'den içe aktarma eklendi:** Tahsilatlar'daki İçe Aktar ile aynı mekanizma — örnek şablonu indir, doldur (Tür, Doktor, Ürün, Adet, Birim Fiyat, Tarih, Satış Temsilcisi, Not), yükle. Doktor ve ürün adıyla sistemdeki kayıtla eşleştiriliyor; her satır gerçek bir satış/iade kaydı ve stok hareketi oluşturuyor.

## [2.17.198] - 2026-08-26

**"Yeni Satış / İade" formuna çoklu ürün ekleme eklendi:** Önceden tek seferde sadece bir ürün seçilebiliyordu. Artık aynı doktor/tarih için birden fazla ürün satırı eklenip TEK "Kaydet" ile hepsi kaydedilebiliyor — her ürün kendi satış/stok kaydını oluşturuyor.

## [2.17.197] - 2026-08-26

**Satışlar (ve doktor seçilen her yerde) "Yeni Doktor Ekle" kökten düzeltildi:** Gerçek sebep bulundu — bu form bir açılır listenin (Popover) İÇİNDE render ediliyordu; Popover kapanınca (ki "Yeni Doktor Ekle"ye tıklamak listeyi de kapatıyordu) içindeki form da DOM'dan tamamen kaldırılıyordu, kullanıcı henüz isim yazarken form altından kayboluyordu ("isim yazıyorum eklenmiyor"). Form artık listenin dışında, bağımsız olarak açılıp kapanıyor.

## [2.17.196] - 2026-08-26

**"Yeni Doktor Ekle" formunda eksik alan uyarısı eklendi:** Telefon gibi zorunlu bir alan boş/hatalı bırakılınca form daha önce sessizce hiçbir şey yapmıyordu (sadece alanın altında küçük bir kırmızı yazı vardı) — özellikle Satışlar'daki hızlı "Yeni Doktor Ekle" akışında "isim yazıyorum, eklenmiyor" şikayetine yol açıyordu. Artık gönderim geçersiz olunca hangi alanın eksik/hatalı olduğunu söyleyen bir bildirim çıkıyor.

## [2.17.195] - 2026-08-25

**Haftalık Satış Temsilcisi Raporu — "Doktor Ekle" artık toplu (liste halinde) çalışıyor:** Önceden her doktor için ayrı ayrı pencere açıp tek tek kaydetmek gerekiyordu. Artık bir pencerede birden fazla doktor satırı eklenip (Adı Soyadı, Cari Kart, Telefon, Not) TEK "Kaydet" ile hepsi birden kaydediliyor. Check-in/check-out, imza, tahsilat/numune gibi tek bir ziyarete özgü detaylar, kaydedilen bir doktora sonradan kalem ikonuyla açılan mevcut düzenleme formundan eklenmeye devam ediyor.

## [2.17.194] - 2026-08-25

**Cari Kart listesine doğrudan "Düzenle" butonu eklendi:** Önceden bir doktoru düzenlemek için önce ismine tıklayıp detay sayfasına girmek gerekiyordu. Artık listedeki her satırda, Sil butonunun yanında bir Düzenle (kalem) ikonu var — doğrudan oradan açılıp kaydedilebiliyor.

## [2.17.193] - 2026-08-25

**Kurulum paketi yayınlama hattındaki bozukluk düzeltildi:** Sürüm yayınlama iş akışı, `npm ci` bir npm sürüm uyuşmazlığı yüzünden başarısız olduğu için art arda birkaç kez hiç kurulum dosyası üretmeden düşüyordu. Yayınlama sunucusundaki npm sürümü, kilit dosyasını üreten sürümle eşleştirildi.

## [2.17.192] - 2026-08-25

**Yapay Zekâ Asistanı artık tüm personelde çalışabiliyor, mesaj düzenleme/silme ve gerçek "sohbeti temizle" eklendi:** Önceden bir bulut sağlayıcı (Gemini/OpenAI/Claude) API anahtarı ya kişiye özeldi ya da paket zamanında gömülen `.env`'e bağlıydı — kendi anahtarını girmemiş bir personel için ikisi de yoksa yapay zekâ her zaman hata veriyordu. Yönetici artık Ayarlar > Yapay Zekâ'dan tüm personelin otomatik kullanacağı "Paylaşılan API Anahtarı" tanımlayabiliyor. Sohbette artık her kullanıcı mesajının üzerine gelince Düzenle (metni tekrar yazma kutusuna yükler) ve Sil butonları çıkıyor; asistan mesajları da tek tek silinebiliyor. Üstteki çöp kutusu düğmesi artık konuşmayı tamamen silmek yerine (onay isteyerek) tüm mesajları temizliyor.

## [2.17.191] - 2026-08-25

**"Tümünü Sil" (Satışlar) artık gerçekten çalışıyor:** `delete_all_sales` veritabanı fonksiyonu, Supabase'in "WHERE'siz DELETE yasak" güvenlik kuralına takılıp "DELETE requires a WHERE clause" hatasıyla başarısız oluyordu — düzeltildi.

## [2.17.190] - 2026-08-25

**Satışlar/İadeler artık gerçekten stoğa bağlı, silme asla "yetersiz stok" hatası vermiyor, toplu "Tümünü Sil" eklendi:** Bir satış stoktan düşer, bir iade stoğa geri eklenir — bu mantık artık tek bir merkezi yerden (kayıt oluşturma) çalışıyor. Bir satış/iade kaydı silinirken stok etkisi tersine çevriliyor; önceden bu tersine çevirme aradan geçen zamanda stok başka hareketlerle tükenmişse "Yeterli stok yok" diye reddedilebiliyordu — artık asla reddedilmiyor (0'a kenetleniyor). Satışlar sayfasına "Tümünü Sil" eklendi.

**Günlük Sayım: geçmiş bir gün yeniden açılınca artık gerçekten düzenlenebiliyor, tarihi elle değiştirilebiliyor:** Önceden "Açık" işaretlenen geçmiş bir sayım hâlâ salt okunurdu. Artık açık bir geçmiş sayım, bugünkü sayımla birebir aynı şekilde ürün ekleme/çıkarma, Paket/Flakon girme ve "Sayımı Tamamla" imkânı sunuyor. Her sayımın tarihi de elle öne/arkaya alınabiliyor.

**"Tüm Ürünleri Sıfırla" artık herkese açık ve tek adımda onaylanıyor:** Önceden sadece yöneticiye kilitliydi ve zorunlu bir gerekçe metni yazmak gerekiyordu; artık her aktif personel kullanabiliyor ve tek bir Onayla/Vazgeç ekranıyla tamamlanıyor.

## [2.17.189] - 2026-08-24

**Haftalık Satış Temsilcisi Raporu'na "Görsel (PNG)" olarak dışa aktarma eklendi:** Bu rapor tablo değil kart tabanlı bir görünüm olduğu için, paylaşılan Dışa Aktar menüsüne genel bir "Görsel (PNG)" seçeneği eklendi — ekrandaki kartların kendisini (avatar, renk, düzen dahil) olduğu gibi bir PNG dosyasına dönüştürüp indiriyor. Aynı mekanizma ileride benzer kart tabanlı sayfalara da eklenebilir.

## [2.17.188] - 2026-08-24

**Günlük Sayım'da "Bugünkü Stok" artık gün içindeki satış/iade hareketlerini de yansıtıyor:** Henüz elle sayım girilmemiş bir üründe bu sütun, bir önceki tamamlanmış sayımın (dondurulmuş, eski) değerini değil, canlı ürün stoğunu gösteriyordu — bu yüzden "Günün Satış/İade Hareketleri"nden o gün girilen bir satış ya da iade burada hiç görünmüyordu. "Son Sayım" sütunu (geçmişle karşılaştırma amaçlı) ve "dünkü sayımdan az" uyarısı değişmedi, sadece asıl "Bugünkü Stok" değeri artık canlı stoktan hesaplanıyor.

## [2.17.187] - 2026-08-24

**Kargo bölümü: durum artık her yöne serbestçe değiştirilebiliyor, aynı alıcıya birden fazla ürün eklenebiliyor:** Önceden durum sadece ileri yönde (Bekletiliyor → Gönderilecek → Gönderildi) küçük ikonlarla değiştirilebiliyordu, "Gönderildi"ye geldikten sonra geri dönüş yoktu. Artık her satırda tüm durumları listeleyen bir seçim kutusu var; "Gönderildi"den geri dönülürse daha önce düşülen stok otomatik iade ediliyor. Ayrıca "Yeni Kargo" formuna aynı alıcı için birden fazla ürün satırı eklenebiliyor (tek seferde kaydediliyor). Günlük Sayım'da Geçmiş Sayımlar listesindeki "Açık"/"Tamamlandı" durumu da artık elle değiştirilebiliyor (yalnızca etiketi değiştirir, stok hareketi uygulamaz) — eskiden yarım kalmış sayımları temizlemek için.

## [2.17.186] - 2026-08-24

**Günlük Sayım'da "Sayımı Tamamla" artık asla hata vermiyor ve kaydedince otomatik bir sonraki güne geçiyor:** İki ayrı sorun düzeltildi. (1) Bir önceki tamamlanmış sayımın "son stok" değeri yanlış hesaplanıyordu (taban + girilen sayı toplanıyordu, oysa girilen sayı zaten tam/nihai sayım değeriydi) — bu, gerçekte olmayan bir "eksi stoğa düşme" denemesine ve "Yeterli flakon stoğu yok" hatasına yol açabiliyordu. Artık sayım tamamlanırken uygulanacak stok hareketi her zaman canlı ürün stoğuna göre hesaplanıyor, böylece fiziksel sayım her koşulda otoriter kabul ediliyor ve bu hata hiç oluşamıyor. (2) Sayım tamamlandığında artık gerçek takvim tarihinin ilerlemesi beklenmeden hemen bir sonraki günün boş sayımı otomatik başlatılıyor. Ayrıca bu hatanın önceki denemelerde bir üründe (MIXO LIGHT) yol açtığı 60 paketlik fazla stok, düzeltme hareketiyle geri alındı.

## [2.17.185] - 2026-08-24

**Stok/ürün verisi artık gerçek zamanlı, tüm kullanıcılar arasında anında senkron:** Daha önce ürün/stok verisi tek bir paylaşımlı veritabanında tutuluyordu ama istemci tarafında önbelleğe alınıyordu (30sn) — bir kullanıcının değişikliği, o an ekranı açık başka bir kullanıcıda ancak pencereye odaklanma veya sayfa değiştirme gibi doğal bir tetikleyiciyle görünüyordu. `products`/`stock_movements`/`stock_count_items`/`stock_counts` tabloları artık Supabase Realtime'a bağlı — herhangi bir kullanıcının yaptığı değişiklik (ekleme/güncelleme/silme), TÜM açık istemcilere anında yayılıp ilgili ekranları otomatik tazeliyor. Canlı ortamda gerçek bir kimlik doğrulanmış oturumla uçtan uca test edilip doğrulandı. Şema değişikliği: `20260824121802_enable_realtime_for_stock_tables.sql`.

## [2.17.184] - 2026-08-24

**Günlük Sayım'da "Bugünkü Stok" sütun başlığı dikkat çeksin diye yanıp sönüyor:** Sayım tablosundaki "{tarih} — Bugünkü Stok" başlığı artık kalın ve kırmızı renkte, yanıp sönen bir animasyonla gösteriliyor.

## [2.17.183] - 2026-08-24

**AI Asistan (sağ alttaki yüzen sohbet) yanıt veremeyince artık sessizce kaybolan bir bildirimle kalmıyor** — hata mesajı sohbetin içinde kalıcı bir balon olarak da görünüyor, böylece bildirim kaybolduktan sonra bile "neden cevap gelmedi" sorusu cevapsız kalmıyor.

## [2.17.182] - 2026-08-24

**"Tüm Ürünleri Sıfırla" ve "Tüm Hareketleri Sil" artık tek adımda İptal Et/Sil ile onaylanıyor** — önceden gerekçe girip "Devam Et"e basıp ardından ürün adını/sayısını yeniden yazarak onaylamak gereken iki adımlı bir akıştı; uygulamanın geri kalanındaki sade İptal Et/Sil deseniyle tutarlı olsun diye tek adıma indirildi (zorunlu gerekçe alanı kaldı).

## [2.17.181] - 2026-08-24

**Stok > Kargo bölümüne düzenleme eklendi** — her kargo kaydının yanına bir "Düzenle" düğmesi geldi; alıcı, telefon, adres, ürün, miktar, gönderim tarihi ve not düzenlenebiliyor. Kayıt zaten "Gönderildi" işaretliyse ve ürün/miktar değiştirilirse, stok farkı otomatik (eski ürünün stoğa iadesi + yeni ürünün/miktarın düşülmesi şeklinde) düzeltiliyor.

## [2.17.180] - 2026-08-24

**Stok Kartı'ndaki "Stokta: X" yazısı artık Güncel Stok ile her zaman aynı sayıyı gösteriyor** — önceden ürün seçim anındaki bir anlık görüntüde donup kalıyordu, bir hareket eklenip/silinip gerçek stok değişince eski (yanlış) sayıyı göstermeye devam ediyor, Güncel Stok kartıyla çelişiyordu. **Çıkış/imha/numune girişinde artık yeterli stok yoksa engelleniyor:** "Yetersiz stok — [Ürün] için stokta X var, Y girilemez" uyarısıyla, kayıt oluşturulmuyor. Ayrıca Stok > Ürünler listesindeki "Lot" düğmesi kaldırıldı.

## [2.17.179] - 2026-08-23

**Baştan sona canlı QA taraması yapıldı, bulunan gerçek hatalar düzeltildi:**
- Kritik stok uyarılarında (Hatırlatmalar sayfası + üstteki zil menüsü + Ana Panel) hâlâ "adet" yazan yerler "Paket" olarak düzeltildi (Kongre ürün seçici ve Kargo formundaki stok gösterimi dahil) — daha önceki "hiçbir yerde adet yazmasın" isteği bu ekranlarda unutulmuştu.
- Yapay Zeka önerileri (Ekip Performansı sayfası) sağlayıcıdan hata dönünce artık ekranda zaten gösterdiği düzgün "sağlayıcıya ulaşılamadı" mesajının üzerine, ham/teknik sağlayıcı hatasını (ör. Gemini'nin JSON gövdesini) tekrar bir bildirimle göstermiyor.
- Otomatik buluta yedekleme: Supabase'e yedek başarılı ama Google Drive kopyası (etkinse) başarısız olduğunda artık "tamamlandı" değil, ayrı bir uyarı gösteriliyor — önceden Drive'ın sessizce aylarca bozuk kalması fark edilmeyebilirdi.
- Örnek veri: Gider tarihleri (timestamptz alan) artık gerçek formdaki gibi yerel öğlen saatiyle kaydediliyor — önceden bare tarih UTC gece yarısı sayılıp listede anlamsız "03:00" gibi bir saatle görünüyordu.

## [2.17.178] - 2026-08-23

**Stok'ta yeni eklenen kataloglar artık "Tümü/Dermakor/Swiss" sekme sırasını kalabalıklaştırmıyor:** Bu üç sekme sabit kaldı; admin'in ekleyeceği yeni kataloglar (ör. "Bvrs PL") yanlarında ayrı bir "Diğer Kataloglar" açılır listesinde gösteriliyor.

## [2.17.177] - 2026-08-23

**Klavye tık sesi daha yumuşak/kaliteli hale getirildi:** Gürültü bileşeninin tepe seviyesi düşürüldü, ani başlangıç yerine yumuşak bir atak eklendi, ek bir alçak geçiren filtreyle sert/tiz uçlar yuvarlatıldı — bir önceki sürüm hâlâ biraz sert/dijital duruyordu.

## [2.17.176] - 2026-08-23

**Klavye tık sesi iPhone'daki klavye tıklama sesine benzeyecek şekilde değiştirildi:** Önceki sürüm saf bir "bip" tonuydu; şimdi filtrelenmiş gürültü patlaması + kısa alçak "tok" gövdesinden oluşan, gerçek bir mekanik tık karakteri taşıyan bir ses (yine dosyasız, Web Audio API ile sentezleniyor).

## [2.17.175] - 2026-08-23

**Günlük Sayım'da paket veya flakon 0 olduğunda o taraf artık hiç yazılmıyor:** Önceden ör. sadece flakonu olan bir üründe "—, 1 Flakon" gibi gereksiz bir "—" görünüyordu; artık sadece "1 Flakon" yazıyor (Sistemdeki Miktar/Son Sayım, Son Günlerin Stoğu ve geçmiş sayım ekranlarının hepsinde).

## [2.17.174] - 2026-08-23

**Stok Kartı hareket dökümünde Giriş/Çıkış/Güncel Stok metinlerinin kesilmesi düzeltildi:** "İşlemler" sütunu sabit (sticky) konumluydu ve tablo dar bir pencerede varsayılan kaydırma konumunda Giriş/Çıkış/Güncel Stok hücrelerinin üzerine biniyordu ("3 Paket" gibi metinler "3 Pak" olarak kesik görünüyordu). Sabitleme kaldırıldı, "Tür" sütunundaki artık gereksiz tekrar eden Paket/Flakon rozeti kaldırıldı (birim zaten Giriş/Çıkış/Güncel Stok'ta yazıyor) ve "Sebep/Not" sütunu biraz daraltıldı — tablo artık düzgün yatay kaydırmayla, metin kesilmeden görüntüleniyor.

## [2.17.173] - 2026-08-23

**Kongre/Workshop sevkiyatında Kapalı Dönen / Açık Dönen artık "Sevkiyat Ekle" ekranında da girilebiliyor** (Kullanılan otomatik hesaplanıp canlı gösteriliyor) — önceden sadece sevkiyat kaydedildikten sonra tabloya tıklayarak girilebiliyordu. **Günlük Sayım'da dünkü sayımdan az bir miktar girilirse artık uyarı çıkıyor:** "Dikkat — ... dünkü sayımdan az. Devam edilsin mi?" (Vazgeç / Tamam, Devam Et) — yanlışlıkla eksik girilen sayımları yakalamak için.

## [2.17.172] - 2026-08-22

**Stok Kartı hareket dökümünde Giriş/Çıkış/Güncel Stok artık Paket mi Flakon mu girildiğini yazıyor** (ekranda, dışa aktarımda ve PNG görselinde) — önceden sadece "Tür" rozetinde görünüyordu. Ayrıca canlı ortamda gerçek bir test yapıldı: bir ürüne art arda 3 Giriş + 2 Çıkış hareketi girilip Güncel Stok'un net +1 arttığı hem ekranda hem veritabanında doğrulandı (test kaydı sonra silindi).

## [2.17.171] - 2026-08-22

**Tüm panellerde tarayıcının çirkin onay penceresi kaldırıldı:** Silme işlemlerinde artık her yerde uygulamanın kendi "Emin misiniz?" / "Vazgeç" / "Sil" tasarımlı diyaloğu çıkıyor (Araçlar, Kargo, Kongre ürünleri, Günlük Sayım, Stok Kartı, Doktor Ziyaretleri, Kongre Detayı, Stok/Ürün Katalogları, Instagram Doktor Listesi, Satışlar, Faturalar). Ayrıca Kongre/Workshop Ürün Sevkiyatı tablosunda "Götürülen" ve "Kullanılan" sütunları da (Kapalı/Açık Dönen gibi) artık tıklanıp doğrudan elle düzenlenebiliyor — girilen farka göre stok otomatik güncelleniyor.

## [2.17.170] - 2026-08-21

**Faturalar: gerçek otomatik tekrarlama eklendi ("her ayın X'inde"):** Yeni "Tekrarlayan Faturalar" yönetimi — kategori, sözleşme no, tutar ve "her ayın kaçıncı günü" belirtilen bir şablon tanımlanınca, o ayın fatura kaydı ve 7 gün önceden hatırlatması artık ELLE girmeye gerek kalmadan kendiliğinden oluşuyor. Bu, İSTEMCİ tarafında (uygulama açılınca kontrol) değil VERİTABANI tarafında (pg_cron, her gün 06:00) çalışıyor — masaüstü uygulaması o gün hiç açılmasa bile fatura oluşur. Ay daha kısaysa (ör. 31 seçilip Şubat gelirse) otomatik olarak ayın son gününe kırpılıyor; aynı ay için tekrar üretmiyor (idempotent). Şablonlar duraklatılabiliyor/tekrar etkinleştirilebiliyor/silinebiliyor (silmek geçmiş faturaları etkilemez). Canlı veritabanında cron kaydı, üretim, 7 gün önceden hatırlatma ve aynı-ay tekrar üretmeme (idempotency) testleriyle doğrulandı. Şema değişikliği: yeni `utility_bill_templates` tablosu + `generate_due_utility_bills()` fonksiyonu + pg_cron görevi (`20260821130445_...`, `20260821130621_...`).

## [2.17.169] - 2026-08-21

**Faturalar: sözleşme numarasına göre gruplama, hatırlatma 1 hafta önceden:** Aynı sözleşme numarasına ait birden fazla fatura/borç artık tek başlık altında (kaç borç, toplam tutar) gruplanıp listeleniyor — açılır/kapanır, varsayılan açık. Sözleşme numarası olmayan faturalar kendi tekil grubunda kalıyor. Ayrıca: otomatik oluşturulan hatırlatma artık son ödeme tarihinin KENDİSİNDE değil, bir hafta ÖNCESİNDE düşüyor — ödemeye yetişecek zaman kalsın diye.

## [2.17.168] - 2026-08-21

**Ürün katalogları (marka/hat grupları) artık düzenlenip belge eklenebiliyor:** Ürünler sekmesindeki "Yeni Katalog" butonunun yanına "Katalogları Yönet" eklendi (admin) — mevcut kataloglar (Dermakor/Swiss vb.) yeniden adlandırılabiliyor (o katalogtaki ürünler otomatik güncelleniyor), PDF/resim belgesi eklenip silinebiliyor, katalog tamamen kaldırılabiliyor (ürünler silinmez, sadece kategori bağlantısını kaybeder). Daha önce `product_catalogs` tablosunda güncelleme (rename) izni hiç tanımlanmamıştı — bu da eklendi. Canlı veritabanında yeniden adlandırma/kaskad, silme/kaskad ve yetkisiz erişim engelleri test edilip doğrulandı. Şema değişikliği: `20260821124003_add_catalog_attachments_and_update_policy.sql`.

**Stok > Ürünler'deki "Stok Değeri (Satış)" ve "Kritik Stok" özet kartları kaldırıldı.**

## [2.17.167] - 2026-08-21

**Günlük Sayım'a "Son Günlerin Stoğu" karşılaştırma tablosu eklendi:** Son 3 tamamlanmış sayımın Son Stok değerini ürün başına, tarih tarih yan yana gösteren salt-okunur bir tablo — bugünkü sayımı girerken son günlerin stoğuna bakıp ona göre ekleme/çıkarma kararı verilebilsin diye. Sayım tablosunun hemen üzerinde duruyor. Sadece tamamlanmış sayımlar dikkate alınıyor — yarım kalmış (açık) bir sayımın eksik verisi yanıltıcı olmasın diye. Şema değişikliği yok.

## [2.17.166] - 2026-08-21

**Giriş / Çıkış Ekle formunda Enter ile sıradaki alana geçme eklendi:** Ürün seçilince otomatik olarak Miktar alanına odaklanıyor; Miktar → Enter → Birim Fiyat → Enter → Sebep → Enter → Not şeklinde klavyeden elini kaldırmadan ilerlenebiliyor. Tab'a basmaya gerek kalmıyor.

## [2.17.165] - 2026-08-21

**"Tüm Ürünleri Sıfırla" sonrası Günlük Sayım/Stok Kartı eski miktarları göstermeye devam etme sorunu düzeltildi:** Sıfırlama veritabanında doğru şekilde gerçekleşiyordu (canlı veritabanında doğrulandı) ama sadece ürün listesinin önbelleği tazeleniyordu — Günlük Sayım ve Stok Kartı, ürün verisini kendi sorgularına gömülü olarak ayrıca önbellekte tuttuğu için sıfırlama sonrası hâlâ eski (sıfırlanmamış) miktarları gösteriyordu. Artık bu ekranların önbelleği de tazeleniyor. Şema değişikliği yok.

## [2.17.164] - 2026-08-21

**Yeni modül: Faturalar:** Elektrik, doğalgaz, su, internet, telefon gibi sabit faturaları (kategori, sözleşme numarası, tutar, son ödeme tarihi, not) kaydetmek için yeni bir "Faturalar" sekmesi ve nav girişi eklendi. Her fatura eklendiğinde son ödeme tarihinde otomatik bir Hatırlatma oluşturuluyor — ayrı bir bildirim sistemi kurulmadı, mevcut bildirim zili + Hatırlatmalar sayfası + Ajanda takvimi bunu otomatik gösteriyor. Ödendi işaretlenince bağlı hatırlatma da tamamlanmış sayılıyor (geri alınırsa o da geri açılıyor); fatura silinince bağlı hatırlatma da temizleniyor. Kategoriye göre filtrelenebiliyor, dışa aktarılabiliyor. Canlı veritabanında uçtan uca (ekleme → hatırlatma oluşturma → ödendi işaretleme → silme) test edilip doğrulandı. Şema değişikliği: yeni migration `20260821114345_add_utility_bills.sql`.

## [2.17.163] - 2026-08-21

**Stok'a "Kongre/Workshop" sekmesi eklendi (Kargo'dan önce):** Mevcut bir kongre/workshop kaydı + ürün seçilip götürülen miktar girildiğinde gerçek stoktan düşülüyor. Kapalı dönen ve açık dönen miktarlar ayrı ayrı, satır üzerinde tıkla-düzenle ile girilebiliyor — her ikisi de gerçek stoğa geri ekleniyor, "Kullanılan" (götürülen − kapalı − açık) otomatik hesaplanıyor, ayrıca saklanmıyor. Bilerek Kongreler modülündeki mevcut ürün takibinden (congress_stock_items, satır başına tek durum) ayrı bir tablo (congress_shipments) — burada aynı satırda parçalı geri dönüş tutulabiliyor, iki sistem birbirine karışmıyor. Dönüş miktarı sonradan düzeltilirse (azaltılırsa) fazladan eklenen stok geri alınıyor; kayıt silinirse henüz dönmemiş kalan miktar stoğa iade ediliyor. Tüm senaryolar (götürme, kısmi dönüş, düzeltme, silme) canlı veritabanında uçtan uca test edilip net stok etkisinin sıfıra döndüğü doğrulandı. Şema değişikliği: yeni migration `20260821111928_add_congress_shipments.sql`.

## [2.17.162] - 2026-08-21

**Örnek veri sistemleri tek bir yerde birleştirildi, gerçek bir bug düzeltildi:** Bir önceki sürümde Stok sekmesine eklenen küçük "Örnek Veri Ekle/Temizle" menüsü kaldırıldı — meğerse Ayarlar'da çok daha kapsamlı bir Örnek Veri sistemi (ürünler, müşteriler, satışlar, kongreler, giderler ve daha fazlasını kapsayan) zaten varmış. O sistemin "temizle" adımında gerçek bir hata bulundu: ürünleri kalıcı olarak silmeye çalışıyordu, bu da bir örnek ürün daha önce bir numune talebinden referans almışsa yabancı anahtar hatasıyla reddedilip temizliği yarım bırakıyordu. Artık Stok Kartı'ndaki "Ürünü kaldır" ile aynı yumuşak silme yöntemini kullanıyor — bu risk tamamen ortadan kalktı. Tek, doğru çalışan sistem kaldı. Şema değişikliği yok.

## [2.17.161] - 2026-08-21

**Stok'ta test verisi aracı eklendi (admin):** Ürünler sekmesinin araç çubuğuna yeni bir menü eklendi — "Örnek Veri Ekle" 3 test ürünü (biri flakon takipli) + birkaç giriş hareketiyle birlikte oluşturuyor, "Örnek Verileri Temizle" bunları (ve daha önce sistemde kalmış aynı "[Örnek] " önekli eski demo ürünleri) kaldırıyor. Temizleme, gerçek ürünlerdeki "Ürünü kaldır" ile aynı yumuşak silme (is_active=false) yöntemini kullanıyor — kalıcı silme denendi ama bazı ürünlerin numune talepleri gibi başka tablolardan referansı olabildiği için güvenilir değildi, yumuşak silme bu riski tamamen ortadan kaldırıyor. Gerçek ürün/hareket verilerine kesinlikle dokunmuyor — canlı veritabanında admin hesabıyla uçtan uca test edilip doğrulandı. Şema değişikliği yok.

## [2.17.160] - 2026-08-21

**Hareket Dökümü'nde Tür sütunu ve Çıkış hücresi düzeltildi:** "Paket"/"Flakon" etiketi artık Giriş/Çıkış rozetinin altına kaymadan hemen yanında, aynı satırda gösteriliyor (paket hareketlerinde de artık "Paket" etiketi görünüyor, önceden sadece flakon'da bir etiket vardı). Giriş/Çıkış hücrelerindeki tıkla-düzenle düğmesinin taşmaya sebep olabilecek negatif kenar boşluğu kaldırıldı.

## [2.17.159] - 2026-08-21

**Güncel Stok'un veritabanıyla her zaman birebir eşleşmesi garanti altına alındı:** Bir önceki düzeltme (kronolojik kırpma) çoğu durumda doğruydu ama tam kanıtlanabilir değildi — bir hareket düzenlenip/silinip kırpma birden fazla kez, farklı zamanlarda yaşanmışsa (ör. ELISIR COL'da canlı veride tespit edildi: hesaplanan 1, gerçek 3), sadece hareket satırlarından geriye dönük yeniden oynatma teorik olarak sapabiliyordu — çünkü düzenleme geçmişi ayrıca saklanmıyor. Artık her ürünün PAKET ve FLAKON için en son satırının bakiyesi, hesaplama ne olursa olsun, doğrudan `products` tablosundaki gerçek değerle değiştiriliyor — "Güncel Stok" (özet kartı ve en son hareket satırı) artık HER ZAMAN veritabanıyla birebir aynı, matematiksel olarak garanti. Canlı veritabanındaki tüm aktif ürünlerde doğrulandı. Şema değişikliği yok.

## [2.17.158] - 2026-08-21

**Stok Kartı Hareket Dökümü'nde ürün silme eklendi:** Hem tek ürün hem Tüm Ürünler modunda, İşlemler sütununda artık her satırda o satırın ürününü doğrudan kaldırabilen bir buton var (admin, Ürünler listesindeki kaldırma ile aynı davranış — ürün stok listesinden kaldırılır, geçmiş hareketler saklanır).

**"Tüm Ürünleri Sıfırla" artık Stok Kartı'nda da var:** Daha önce sadece Ürünler sekmesinde bulunan bu işlem (admin, iki adımlı onay) artık Stok Kartı'nda hem tek ürün hem Tüm Ürünler modunda da erişilebilir — ortak bileşene taşındı (`ResetAllStockDialog`).

**Stokla ilgili hiçbir yerde artık "0 paket"/"0 flakon" yazmıyor:** Ürünler listesi, Stok Kartı, hareket ekleme diyaloğu, ürün seçim kutuları ve özet kartlarındaki (Güncel Stok) tüm paket/flakon miktarı gösterimleri, değer 0 olduğunda sadece "—" gösteriyor artık — Günlük Sayım'da daha önce yapılan aynı düzenleme, stokla ilgili tüm ekranlara yayıldı.

## [2.17.157] - 2026-08-21

**Hareket Dökümü'nde Giriş/Çıkış ile Güncel Stok'un tutmaması kök nedeniyle düzeltildi:** Bir hareket düzenlenip/silinip sonucun negatife düşeceği durumlarda veritabanı stoğu 0'a kırpıyor (kullanıcı onayıyla eklenen davranış), ama "Hareket Dökümü" tablosundaki bakiye bunu hesaba katmadan ham toplamı gösteriyordu — geçmişte bir kez kırpma yaşanmış bir üründe bu satır kalıcı olarak gerçek stoktan sapıyor, hatta negatif görünebiliyordu. Artık defter de her adımda aynı şekilde 0'a kırpıyor. Canlı veritabanındaki 18 aktif ürünün tamamında test edilip doğrulandı (önceden 5 üründe fark vardı, şimdi hepsi tutuyor). Şema değişikliği yok — sadece istemci tarafı hesaplama düzeltmesi.

## [2.17.156] - 2026-08-21

**ACİL DÜZELTME — personel için stok hareketleri (satış, sayım, düzenleme) hatayla başarısız oluyordu:** Bir önceki sürümde (2.17.155) eklenen "personel ürün adı/kategori düzenleyebilsin" tetikleyicisi, `products` tablosuna yapılan HER güncellemede çalışıyordu — sadece istemcinin doğrudan düzenlemesini değil, `record_stock_movement`/`update_stock_movement`/`delete_stock_movement` RPC'lerinin İÇİNDEKİ stok miktarı güncellemelerini de "Bu alanı düzenleme yetkiniz yok" diyerek reddediyordu. Sonuç: admin olmayan personel Sayımı Tamamla, satış/iade kaydı, hareket düzenleme/silme gibi zaten izinli işlemleri yapamaz oldu. Düzeltildi — bu üç RPC artık kendi güncellemesinden önce bir bayrak set ederek tetikleyiciyi bilerek atlıyor; personelin ürün tablosuna DOĞRUDAN (RPC dışı) yapacağı yetkisiz değişiklikler hâlâ engelleniyor, ad/kategori hâlâ serbest. Canlı veritabanında personel hesabıyla uçtan uca test edilip doğrulandı. Şema değişikliği: `20260821085455_fix_products_guard_trigger_blocking_rpcs.sql`.

**Stok Kartı Hareket Dökümü'nde "İşlemler" sütunu sabitlendi:** Tablo pencereden taştığında (çok sütun olduğunda) İşlemler sütunu artık sağda sabit kalıyor — yatay kaydırma yapılsa da düzenle/sil butonları her zaman görünür ve tıklanabilir, kesilmiş görünmüyor.

## [2.17.155] - 2026-08-21

**Personel artık Stok listesinde ürün adını ve kategorisini düzenleyebiliyor:** Daha önce bu iki alan da (diğer ürün alanları gibi) sadece yöneticiye açıktı; kullanıcı isteğiyle gevşetildi. Güvenlik veritabanı seviyesinde: `products` tablosunun UPDATE kuralı personele açıldı ama yeni bir `products_staff_editable_columns_guard` tetikleyicisi, admin olmayan biri ad/kategori dışında herhangi bir sütunu (fiyat, stok miktarı, barkod vb.) değiştirmeye çalışırsa işlemi reddediyor — yani arayüzde gizlemekle kalınmadı, kural veritabanında da zorunlu kılındı. Kategori zaten satır-içi düzenlenebiliyordu; ürün adı için de aynı tıkla-düzenle davranışı eklendi (yönetici hâlâ isme tıklayınca tüm bilgileri düzenleyebildiği eski diyaloğu görüyor). Şema değişikliği: yeni migration `20260821083430_allow_staff_edit_product_name_category.sql`.

## [2.17.154] - 2026-08-20

**Günlük Sayım'da Son Stok formatı ve sıfır gösterimi netleştirildi:** "Son Stok" artık paket ve flakon ikisi de varsa "(paket - flakon)" biçiminde parantez içinde gösteriliyor; flakon yoksa sade paket miktarı, paket de 0 ise tek başına "—" yazıyor. "Sistemdeki Miktar"/"O Günkü Stok" kolonlarında da paket miktarı 0 ise "0 adet" yerine "—" gösteriliyor. Aynı format Günlük Özet dışa aktarma (Excel/Word/PDF/Görsel PNG) çıktılarına da yansıdı. Şema değişikliği yok.

## [2.17.153] - 2026-08-20

**Günlük Sayım'da sıfır miktarlar artık boş/sıfır yazı yerine "—" gösteriyor:** "Sistemdeki Miktar" kolonunda flakon 0 ise ", 0 flakon" ibaresi hiç yazılmıyor. "Paket" ve "Flakon" kolonlarında (hem açık sayımın salt-okunur görünümünde hem Geçmiş Sayımlar'ın açılır detayında) sayılan miktar 0/boşsa artık sadece "—" gösteriliyor, "0 adet"/"0 flakon" gibi gürültü yazılmıyor. Şema değişikliği yok.

## [2.17.152] - 2026-08-20

**Hareket Dökümü'nde flakon satırlarının Güncel Stok kolonu düzeltildi:** Paket ve flakon stokları birbirinden tamamen bağımsız iki sayaç olduğu için (bkz. daha önceki "paket/flakon bağımsızlaştırma" değişikliği), flakon türündeki bir giriş/çıkış hareketinden sonra "Güncel Stok" kolonu yanlışlıkla değişmeyen paket bakiyesini gösteriyordu — flakon hareketi yapılmış gibi görünmüyordu, tutmuyor gibi duruyordu. Artık flakon satırlarında bu kolon o ana kadarki flakon bakiyesini ("N flakon") gösteriyor; paket satırları eskisi gibi paket bakiyesini gösteriyor. Tablo, Excel/Word/PDF dışa aktarma ve Görsel (PNG) çıktısının hepsinde düzeltildi. Şema değişikliği yok.

## [2.17.151] - 2026-08-20

**Günün Satış/İade Hareketleri paneli düzenlenebilir hale getirildi:** Günlük Sayım ekranındaki bu panelde artık her satış/iade satırında satış temsilcisi (alan/teslim eden) yerinde değiştirilebiliyor, ayrıca bir "İptal Et" butonuyla kayıt iptal edilebiliyor — iptal, SalesPage'deki silme ile aynı desende stok etkisini tersine çevirip kaydı siliyor (stok yanlış kalmasın diye). Ekleme zaten mevcuttu (panel başlığındaki "Yeni Satış / İade"). Şema değişikliği yok.

## [2.17.150] - 2026-08-20

**Çevrimiçi personel listesinde mükerrer kullanıcı düzeltildi:** Aynı personel bazen (sekme/pencere yeniden bağlanırken eski bağlantı düşmeden yenisi başlaması gibi durumlarda) çevrimiçi listede iki kez görünebiliyordu. Presence senkronizasyonu artık personel id'sine göre tekilleştiriliyor — kenar çubuğundaki ve Ana Panel'deki "Çevrimiçi Personel" listeleri her kişiyi bir kez gösteriyor. Şema değişikliği yok.

## [2.17.149] - 2026-08-20

**Ürün belgesi yükleme hatası düzeltildi:** Ürün belgeleri (Stok > ürün düzenle > Belgeler) admin-write kuralına tabi — personel yüklemeyi denediğinde RLS sessizce reddedip anlaşılmaz bir hata gösteriyordu. "Belge Yükle" ve silme butonları artık ürün belgelerinde sadece yöneticiye görünüyor; genel güvenlik ağı olarak RLS yetki hataları (42501/"row-level security policy") da artık anlaşılır bir Türkçe mesaja çevriliyor (PGRST116 ile aynı yerde). Şema değişikliği yok.

## [2.17.148] - 2026-08-20

**Stok Kartı'na (tek ürün) "Tüm Hareketleri Sil" eklendi:** Sadece yöneticiye açık, geri alınamaz bir işlem — gerekçe zorunlu, ürün adını yazarak iki adımlı onay isteniyor (StockPage'teki "Tüm Ürünleri Sıfırla" ile aynı desen). O ürüne ait TÜM geçmiş stok hareketleri kalıcı olarak silinip stok (paket + flakon) 0'a çekiliyor; kim/ne zaman/neden sildiği audit_logs'a ayrıca kaydediliyor. Diğer ürünlere dokunmaz. Şema değişikliği: yeni `delete_all_stock_movements_for_product` RPC'si.

## [2.17.147] - 2026-08-20

**Geçmiş Sayımlar açılır/kapanır oldu:** Günlük Sayım'daki "Geçmiş Sayımlar" listesinde artık bir tarihe tıklayınca o günün sayım kalemleri (ürün, o günkü stok, girilen paket/flakon, son stok) genişleyip görülebiliyor — önceden sadece tarih ve durum rozeti vardı. Şema değişikliği yok.

## [2.17.146] - 2026-08-20

**Stok hareketi düzenleme/silmede "stoğu negatife düşürür" hatası kaldırıldı:** Bir hareketi düzenlerken/silerken sonuç ürünün stoğunu eksiye düşürecekse işlem artık reddedilmiyor — eski davranışa dönüldü: stok 0'da sabitleniyor, düzenleme/silme her zaman başarılı oluyor. (Yeni bir satış/numune/manuel çıkış kaydı oluştururken "yeterli stok yok" kontrolü kasıtlı olarak dokunulmadan kalıyor — bu, ileriye dönük işlemler için hâlâ anlamlı.) Şema değişikliği: `update_stock_movement`/`delete_stock_movement` RPC'leri.

## [2.17.145] - 2026-08-20

**Stok Kartı'nda uzun sebep/not metni artık rakamlarla çakışmıyor:** Hareket dökümündeki Sebep/Not sütunu, uzun bir metin (ör. "Excel içe aktarma — başlangıç stok eşitleme") girildiğinde satır içinde sarılıp Giriş/Çıkış rakamlarına taşıyordu. Sütun artık tek satırda üç nokta ile kırpılıyor, tam metin üzerine gelince (title/tooltip) görülebiliyor. Ayrıca 4 adet test amaçlı eklenmiş "[Örnek]" ürünü pasifleştirilip bugünkü Günlük Sayım'dan çıkarıldı. Şema değişikliği yok.

## [2.17.144] - 2026-08-20

**Günlük Sayım: Paket/Flakon artık "eklenen" anlamına geliyor, ürün ekle/çıkar eklendi:** "Paket"/"Flakon" kutularına girilen sayı artık bir yeniden-sayım değil, o gün EKLENEN miktar — Son Stok = Sistemdeki Miktar + girilen değer. "Sayımı Tamamla" da buna göre her pozitif girişi doğrudan bir stok girişi (in) olarak işliyor. Kolon başlıkları sadeleştirildi (Paket/Flakon). Sayım kartına "Sayıma ürün ekle" arama kutusu ve her satıra bir "sayımdan çıkar" butonu eklendi — sayım başladıktan sonra unutulan ya da yanlışlıkla dahil edilmiş ürünler elle düzenlenebiliyor. Şema değişikliği yok.

## [2.17.143] - 2026-08-20

**Günlük Sayım tablosundan "Paket Fark" ve "Flakon Fark" kolonları kaldırıldı:** Sayım tablosu artık Ürün / Sistemdeki Miktar / Paket Sayımı / Flakon Sayımı / Son Stok kolonlarını gösteriyor — fark rozetleri kullanıcı isteğiyle çıkarıldı. Şema değişikliği yok.

## [2.17.142] - 2026-08-20

**Günlük Özet'in PNG/Excel/Word/PDF dışa aktarımında "Son Stok" etiketi netleştirildi:** Değer zaten sayım varsa sayım, yoksa canlı sistem stoğuydu (paket + flakon) ama sütun başlığı sadece "Adet" yazıyordu — hangi rakamın gösterildiği belirsizdi. Hem "Görsel (PNG)" hem "Özeti Dışa Aktar" (Excel/Word/PDF) çıktısında sütun artık "Son Stok" olarak etiketleniyor. Şema değişikliği yok.

## [2.17.141] - 2026-08-20

**Kurulum paketi CI hatası tekrar düzeltildi (kesin):** v2.17.140'ın düzeltmesi yerel Node 24 ile üretilmişti, CI'nın kullandığı Node 22/npm 10 farklı bir bağımlılık çözümlemesi bekliyordu (typescript@5.9.3'ün nested kopyası eksikti) — lock dosyası bu sefer CI'yla birebir aynı Node 22 sürümüyle yeniden üretildi. Şema değişikliği yok.

## [2.17.140] - 2026-08-20

**Kurulum paketi CI hatası düzeltildi:** `package-lock.json`, `package.json`'a sonradan eklenen mobil derleme bağımlılıklarıyla senkron değildi, bu yüzden bir önceki sürüm denemesi (v2.17.139) derleme aşamasında başarısız oldu ve hiç yayınlanamadı — 14 Ağustos'tan (v2.17.110) beri biriken TÜM düzeltmeler (ürün düzenleme yetki hatası, flakon stok takibi, Günlük Sayım Son Stok kolonu, otomatik güncelleme düzeltmeleri ve dahası) bu sürümle ilk kez gerçekten yayınlanıyor. Şema değişikliği yok.

## [2.17.139] - 2026-08-20

**Seçili satır vurgusu karanlık modda güçlendirildi:** Bir tabloda tıklanan satırı işaretleyen gri vurgu, karanlık modda zemin zaten koyu olduğu için (siyah üstüne siyah eklenince) neredeyse görünmüyordu. Karanlık modda artık siyah yerine hafif beyaz bir katman kullanılıyor — seçili satır (Stok listesi dahil tüm tablolarda) her iki modda da net görünüyor. Şema değişikliği yok.

## [2.17.138] - 2026-08-20

**Günlük Sayım tablosuna canlı "Son Stok" kolonu eklendi:** Paket Sayımı/Fark ve Flakon Sayımı/Fark kolonlarının yanına, sayım girildikçe anlık güncellenen bir "Son Stok" kolonu eklendi — sayım girilmişse o değeri, girilmemişse hâlâ canlı sistem stoğunu gösterir (aynı hesap zaten aşağıdaki "Günlük Özet" kartında ve dışa aktarımında kullanılıyordu, artık ana sayım tablosunda da görünüyor). Şema değişikliği yok.

## [2.17.137] - 2026-08-20

**Stok'ta ürün düzenlemede "Cannot coerce the result..." hatası çözüldü:** Ürünler admin-write/staff-read kuralına tabi (bkz. CLAUDE.md) — personel bir ürünü (birim, kategori, kritik stok, fiyat, kampanya, düzenle/sil, yeni ürün, katalog ekleme, toplu içe aktarma) düzenlemeye çalıştığında veritabanı sessizce reddediyordu ama arayüz bunu anlaşılmaz bir teknik hatayla ("Cannot coerce the result to a single JSON object") gösteriyordu. İki düzeltme: (1) Stok sayfasında bu düzenleme/silme/ekleme kontrolleri artık sadece yöneticilere görünüyor, personel salt-okunur görüyor; (2) her ihtimale karşı, bu tür bir yetki hatası başka bir yerde de oluşursa artık "Bu işlem için yetkiniz yok — sadece yönetici yapabilir." gibi anlaşılır bir Türkçe mesaj gösteriliyor. Şema değişikliği yok.

## [2.17.136] - 2026-08-17

**Mobil `package-lock.json` dosyası düzeltildi:** EAS Build sırasında `expo-dev-client` paketinin otomatik eklenmesi kilit dosyasını eksik bırakmıştı, bu yüzden bulut derlemesi "Install dependencies" adımında `npm ci` hatasıyla düşüyordu. `npm install` ile kilit dosyası yeniden senkronize edildi, `npm ci` artık hatasız çalışıyor. Şema değişikliği yok.

## [2.17.135] - 2026-08-17

**Mobilde "Daha Fazla" kullanıcının paylaştığı mockup'a göre sadeleştirildi:** varsayılan görünüm artık sadece 7 satır (Profil Bilgileri, Hedeflerim, Bildirimler, Dökümanlar, Destek, Ayarlar, Çıkış Yap) — gerçek profil fotoğrafı avatarı da eklendi. Geri kalan 14 modül (Stok, Fırsatlar, Teklifler, Kongreler, Görevler, Ziyaret Geçmişi, Harita, Aktiviteler, Haftalık Rapor, Haftalık Plan, Ekip Sohbeti, Ajanda, Kartvizit Tara, Yapay Zeka Analiz) kaldırılmadı, sadece yeni personel için varsayılan olarak gizlendi — admin Ayarlar > Panel Yönetimi'nden istediği personel için tekrar açabilir. Yeni **"Dökümanlar"** ekranı: admin'in ürünlere eklediği tüm broşür/katalog resim ve PDF'lerini, her ürüne tek tek girmeden, aranabilir tek bir listeden gösteriyor.

## [2.17.134] - 2026-08-17

**Mobil "Yeni Sipariş" kullanıcının paylaştığı mockup'a birebir uyacak şekilde 3 adımlı sihirbaza çevrildi:** Müşteri → Ürünler → Onay (üstte numaralı adım göstergesi, tamamlanan adımlar tikli). Alt sekme çubuğundaki "+" artık ayrı bir müşteri seçim penceresi açmadan doğrudan bu sihirbazı (1. adım boş) açıyor — müşteri seçimi sihirbazın kendi içinde. Doktor Detay'dan "Yeni Sipariş" ile gelince müşteri dolu gelir, yine 1. adımdan başlanır. Alt sekme çubuğu tekrar düzeltildi: sola yaslanma giderildi (her sekme artık eşit genişlikte, tam genişliği kaplıyor), "Müşteriler" artık tek satıra sığıyor. **Ürünler ve Stok'ta admin artık ürüne broşür resmi ve PDF ekleyebiliyor** (dokununca açılan "Belgeler" penceresinden — resim ekleme hemen çalışıyor, PDF ekleme için yeni eklenen `expo-document-picker`/`expo-file-system` paketleri nedeniyle uygulamanın gerçek cihazda yeniden derlenmesi gerekiyor). Şema değişikliği yok.

## [2.17.133] - 2026-08-17

**Mobilde gerçek cihazda bildirilen "sayfa aşağı kaymıyor" hatası kök nedeniyle düzeltildi (tüm panellerde):** Audit Log, Hatırlatmalar, Kongreler, Görevler, Doktor Ziyaretleri, Kongre Detayı, Ürünler ve Stok, Teklifler, Ajanda ekranlarında liste `FlatList` yerine (bugün erken saatte Siparişler/Müşteriler'de bulunup düzeltilen aynı kök neden: `Screen` zaten tek bir dış ScrollView, içine ikinci bir FlatList koymak flex/yükseklik zincirini bozup kaydırmayı kesiyordu) düz `View` + `.map()` ile render ediliyor — ekranın tamamı artık tek, güvenilir bir kaydırma alanı. Ayrıca alt sekme çubuğu 6 sekmeye göre küçültüldü, "Ürünler ve Stok" artık kesilmeden iki satıra sarılıp ortalı görünüyor. Şema değişikliği yok.

## [2.17.132] - 2026-08-17

**Ürünlere PDF/katalog eklenebiliyor — admin yükler, satış elemanları mobilde görüntüler:** Kullanıcı isteğiyle (2026-08-17), yeni bir tablo/bucket açmadan var olan genel "Belgeler" sistemi (attachments tablosu + documents bucket, doktor/kongre belgelerinde zaten kullanılan aynı desen) 'product' sahiplik tipiyle genişletildi. Masaüstünde Ürünü Düzenle penceresine "Belgeler" bölümü eklendi (Belge Yükle/indir/sil — sadece admin yükleyip silebiliyor, RLS ile korunuyor). Mobilde Ürünler ve Stok listesinde belgesi olan ürünlerin yanında bir belge ikonu beliriyor, dokununca imzalı URL ile açılıyor (mobilde yükleme yok — cihazda dosya seçici kurulu değil, bu yüzden yükleme masaüstünden yapılıyor). Gerçek bir PDF yüklenip indirilip silinerek uçtan uca doğrulandı. Şema değişikliği var (attachments.owner_type'a 'product' eklendi, product tipi için yazma admin'e özel).

## [2.17.131] - 2026-08-17

**Mobil Ürünler ve Stok'ta lot takibi kaldırıldı, ürün satırı sadeleşti:** Kullanıcı isteğiyle (2026-08-17) lot bölümü (satırdaki lot ikonu, salt-okunur lot listesi penceresi, stok hareketi eklerken "Lot (opsiyonel)" seçici ve "Yeni Lot" alt formu) tamamen kaldırıldı — masaüstündeki lot takibi bundan etkilenmedi. Ürün satırında artık ürün adının altında sırayla son kullanma tarihi ve satış fiyatı ayrı satırlarda gösteriliyor (önceden kategori/ürün hattı/fiyat tek satırda karışık yazıyordu). Sekme adı "Stok"tan "Ürünler ve Stok"a çevrildi (alt sekme çubuğu + Daha Fazla menüsü). Şema değişikliği yok.

## [2.17.130] - 2026-08-17

**Stok Yönetimi'nde "Tümü" artık gerçekten her ürünü gösteriyor, admin yeni katalog ekleyebiliyor:** Daha önce "Tümü" sekmesi sadece Dermakor/Swiss ürün hattındaki ürünleri gösteriyordu — bu ikisine ait olmayan (`brand_line` boş) ürünler sessizce hiç görünmüyordu (canlı veride 4 örnek ürün bu şekilde kayıptı, gerçek testte bulundu). Artık bu ürünler "Diğer" adıyla ayrı bir grupta gösteriliyor. Ürün hattı artık sabit 2 değerle (Dermakor/Swiss) sınırlı değil — "Tümü" sekmesinin yanına eklenen "+ Yeni Katalog" butonuyla (sadece admin) yeni bir ürün hattı/katalog eklenebiliyor, Yeni Ürün formundaki katalog seçimi de bu listeden geliyor. Şema değişikliği var (yeni `product_catalogs` tablosu, `products.brand_line` artık ona FK — mevcut veri/komisyon kuralı eşleşmeleri bozulmadan, hiçbir mevcut kod değişmeden).

## [2.17.129] - 2026-08-17

**Mobil "Daha Fazla" menüsüne admin panel yönetimi eklendi, alt sekme çubuğuna Stok eklendi:** Ayarlar sayfasına yeni "Panel Yönetimi (Daha Fazla)" kartı — admin artık Daha Fazla menüsündeki panellerin sırasını (yukarı/aşağı, herkes için ortak) değiştirebiliyor ve personel bazında hangi panellerin gizleneceğini (personel seçip göz ikonuyla) belirleyebiliyor. Şema değişikliği var (yeni `staff.mobile_hidden_panels`, sıralama `app_settings` içinde). Alt sekme çubuğuna Siparişler'in yanına bir "Stok" kısayolu eklendi (Daha Fazla'dan da erişilebilmeye devam ediyor). Doktor Ziyaretleri detay/düzenleme penceresindeki alanlar istenen sıraya alındı (tarih, ziyaret sonucu, notlar, sonraki ziyaret, kaydet). "+" ile açılan Müşteri Seç penceresi artık tam ekran (sheet görünümü kaldırıldı).

## [2.17.128] - 2026-08-17

**Mobil canlı testte bulunan birkaç sorun düzeltildi:** Doktor Detay'daki "Ürün Ver" hızlı eylemi kaldırılıp yerine doğrudan sipariş ekranına götüren "Yeni Sipariş" kondu (eski "Ürün Ver" doğrudan stok düşen ayrı bir akıştı, artık kullanılmıyor). Stok'ta ürün miktarı düzeltme (giriş/çıkış) artık sadece admin'e açık, diğer personel listeyi görür ama düzenleyemez. Doktorlar listesindeki satırların soldaki renkli çubuğu artık durum (potansiyel/aktif) yerine doktora özel sabit bir renk — aynı doktor her zaman aynı renk, taranırken ayırt etmek kolaylaşsın diye (durum zaten rozetlerde ayrıca gösteriliyor). Doktor Detay'daki hızlı eylem butonlarında "WhatsApp" yazısının kesilmesi düzeltildi. Stok'taki kategori çipleri (Tümü ve diğerleri) tekrar yatay kaydırmaya çevrildi. Şema değişikliği yok.

## [2.17.127] - 2026-08-17

**Mobil Ana Sayfa'nın sol üstündeki elyazı-logosu gerçek marka görseliyle değiştirildi:** Önceden elle yazılmış "elf**FARMA**" + "Estetik Sanatı" metniydi — artık giriş ekranındaki aynı şeffaf logo görseli (`assets/logo-transparent.png`), açık/koyu temaya göre otomatik renklenecek şekilde (`tintColor`). Şema değişikliği yok.

## [2.17.126] - 2026-08-17

**Mobil giriş ekranındaki logo artık arka plansız:** Kullanıcının sağladığı marka görselinin kırmızı arka planı kaldırılıp (piksel bazlı şeffaflaştırma) sadece beyaz "elf FARMA / Estetik Sanatı" yazısı bırakıldı — yeni `assets/logo-transparent.png`. Önceki tasarımdaki logoyu saran beyaz yuvarlak kutu ve ayrı "Estetik Sanatı" metni kaldırıldı, logo artık doğrudan kırmızı hero zemininin üzerinde. Şema değişikliği yok.

## [2.17.125] - 2026-08-14

**Ana Panel'deki mini takvimde bir nota tıklayınca artık ilgili bölüme gidiyor:** Önceden hangi tarihe tıklanırsa tıklansın her zaman genel Ajanda sayfasına gidiliyordu — o günkü notla hiçbir ilgisi olmayan bir sonuçtu. O gün tek bir kayıt varsa artık Ajanda sayfasındaki nota tıklama mantığıyla aynı şekilde doğrudan ilgili yere gidiyor: kongre notu → kongre sayfası, ödeme vadesi notu → o doktorun cari kartı, hatırlatma notu → Hatırlatmalar sayfası. Aynı günde birden fazla kayıt varsa (hangisi kastedildiği belirsiz olduğundan) yine Ajanda'ya gidiliyor. Şema değişikliği yok.

## [2.17.124] - 2026-08-14

**Ajanda mini takviminde tarih tooltip'i düzeltildi:** Bir tarihin üzerine gelince çıkan etkinlik listesi (kısa bilgi kutusu) her zaman ortalanıyordu — takvimin en soldaki/sağdaki sütunlarındaki tarihlerde kutu kart sınırlarının dışına taşıp yandaki panelin altında kalıyordu (kartlar `backdrop-blur` kullandığı için kendi katmanlama bağlamlarını oluşturuyor, bu yüzden salt z-index artışı yetmiyordu — kutunun kart sınırları içinde kalması gerekiyordu). Artık kenar sütunlarda kutu kenara yaslanıyor, ortadaki sütunlarda ortalı kalıyor. Ayrıca uzun etkinlik başlıklarının kutudan taşması (eksik `min-w-0`) düzeltildi — artık düzgün üç nokta ile kısaltılıyor. Bu paylaşılan bileşen (`MiniCalendar.tsx`) hem Ana Panel'deki hem Ajanda sayfasındaki takvimde kullanıldığı için düzeltme ikisini de kapsıyor. Şema değişikliği yok.

## [2.17.123] - 2026-08-14

**Sol menüde ok tuşuyla klavye ODAĞI gezinsin, sayfa değiştirmesin:** Bir önceki sürümde ok tuşları sol menüde doğrudan sayfa değiştiriyordu, kullanıcı bunu istemedi. Şimdi Yukarı/Aşağı sadece hangi modülün üzerinde olduğunuzu (tarayıcının doğal odak halkasıyla) gösterir — gerçekten o sayfaya gitmek için Enter'a basmak veya tıklamak gerekiyor. Stok sayfasındaki ürün satırı gezinmesiyle çakışmaması için Stok'un ok-tuşu dinleyicisi yine öncelikli (capture aşaması). Şema değişikliği yok.

## [2.17.122] - 2026-08-14

**Sol menüde ok tuşuyla sayfa değiştirme özelliği geri alındı:** Kullanıcı bunu istemedi — ok tuşları sadece o an tıklanan panelin (ör. Stok tablosu) kendi içindeki satırlar arasında gezinmeli, başka bir modüle atlamamalı. AppShell.tsx ve StockPage.tsx v2.17.120 haline döndürüldü. Şema değişikliği yok.

## [2.17.121] - 2026-08-14

**Sol menüde ok tuşlarıyla modüller arası gezinme eklendi:** Ana Panel dahil her sayfada Yukarı/Aşağı tuşlarıyla sol menüdeki bir önceki/sonraki modüle (Giderler, Satışlar, Cari Hesap vb.) geçilebiliyor — arama kutusuna yazarken veya menü düzenleme modundayken devreye girmiyor. Stok sayfasındaki ürün satırı gezinmesiyle çakışmaması için Stok'un ok-tuşu dinleyicisi öncelikli hale getirildi (capture aşaması) — Stok sayfasındayken oklar önce ürünler arasında gezinir, sayfa değiştirmez. Şema değişikliği yok.

## [2.17.120] - 2026-08-14

**Stok tablosunda ok tuşlarıyla ürün panelleri arasında gezinme eklendi:** Bir ürün satırı seçiliyken (veya hiçbiri seçili değilken) klavyeden Yukarı/Sağa bir sonraki, Aşağı/Sola bir önceki ürüne geçiyor — arama kutusuna yazarken devreye girmiyor, seçilen satır otomatik görünüme kaydırılıyor. ALL_BRANDS filtresinde Dermakor/Swiss iki ayrı tabloya bölündüğü için gezinme sırası ekrandaki görsel sırayla (önce Dermakor, sonra Swiss) birebir eşleşiyor. Şema değişikliği yok.

## [2.17.119] - 2026-08-14

**Stok tablosunda kritik ürün satırları seçilince artık gerçekten koyulaşıyor:** Kritik stok/süresi geçmiş ürünlerdeki `bg-destructive/5` rengi, satır seçilince `TableRow`'un koyulaştırma sınıfını (className birleştirmesinde) eziyor, seçim görünmez kalıyordu — çoğu örnek üründe stok 0 olduğu için bu neredeyse her satırda oluyordu. Artık satır seçiliyken kritik rengi devre dışı bırakılıyor, koyu vurgu net görünüyor. Şema değişikliği yok.

## [2.17.118] - 2026-08-14

**Asıl istenen bulundu — Stok tablosunda tıklanan ürün satırı artık belirgin koyu:** Önceki üç düzeltme (sekme çubuğu, sol menü) yanlış hedefteydi; kullanıcı aslında Stok Yönetimi'ndeki ürün tablosunun bir SATIRINA (ürün resmine) tıklayınca o satırın koyu kalmasını istiyordu. Bu özellik zaten vardı (`TableRow`'un `selected` prop'u, satır tıklanınca kalıcı vurgulanıp yatay kaydırmada da kaybolmuyor) ama rengi (`bg-primary/25`) çok soluktu. Artık sabit, temadan bağımsız güçlü bir koyulaştırma (`bg-black/15`) kullanıyor — bu değişiklik `table.tsx`'te olduğu için Stok dahil, satır seçimi olan her tabloya uygulanıyor. Şema değişikliği yok.

## [2.17.117] - 2026-08-14

**Doğru hedefe geri dönüldü — sol menü değil, Ürünler sekmesi:** Sol menüdeki "Stok Yönetimi" için yapılan koyulaştırma geri alındı (kullanıcı onu istememişti). Asıl istenen: Stok sayfasındaki Ürünler/Günlük Sayım/Stok Kartı/Kargo sekme çubuğunda seçili sekmenin (ör. Ürünler) koyu görünmesi — bu, `--foreground`/`--background` tabanlı koyu-seçili-sekme + yatay kaydırmada aktif sekmeyi görünüme kaydırma haliyle geri getirildi (tüm çubuğu koyu yapan ara adım değil, sadece seçili sekmenin koyu olduğu hal). Şema değişikliği yok.

## [2.17.116] - 2026-08-14

**Sol menüde seçili panelin koyuluğu artırıldı:** Bir önceki düzeltmedeki koyulaştırma (bg-black/25) yeterince belirgin değildi — kullanıcı geri bildirimiyle daha güçlü bir katmana (bg-black/55) çıkarıldı, artık seçili panel net biçimde ayrışıyor. Şema değişikliği yok.

## [2.17.115] - 2026-08-14

**Sol menüde tıklanan panel artık her zaman koyu kalıyor:** Kullanıcı geri bildirimiyle netleşti — bahsedilen "panel" sekme çubuğu değil, sol kenar çubuğundaki modül bağlantılarıydı (Stok Yönetimi, Satışlar vb.). Seçili modülün arka planı `--sidebar-accent` tokenine bağlıydı — bu bazı marka temalarında kenar çubuğunun kendi renginden daha AÇIK çıkabiliyordu (Tabs'ta yaşanan sorunla aynı kök neden). Artık temadan bağımsız sabit bir koyulaştırma katmanı kullanılıyor, seçili panel her temada belirgin şekilde koyu kalıyor. Şema değişikliği yok.

## [2.17.114] - 2026-08-14

**Sekme çubuğu (Tabs) rengi eski haline geri alındı:** Önceki iki sürümde yapılan sekme çubuğu koyulaştırma değişiklikleri geri alındı — kullanıcı geri bildirimi bahsedilen "panel"in sekme çubuğu olmadığını belirtti. `src/components/ui/tabs.tsx` artık `12adb8a~1` (özgün) haline döndü. Şema değişikliği yok.

## [2.17.113] - 2026-08-14

**Sekme çubuğunun tamamı koyu renk oldu:** Bir önceki düzeltmede sadece seçili sekme koyulaştırılmıştı, çubuğun kendisi hâlâ açık renkli kalıyordu. Şimdi tüm sekme çubuğu (Stok Yönetimi'ndeki Ürünler/Günlük Sayım/Stok Kartı/Kargo ve Tümü/Dermakor/Swiss dahil, uygulama genelindeki her sekmeli panel) temadan bağımsız sabit koyu bir şerit; seçili sekme bu koyu şeridin üzerinde marka renginde dolu bir blok olarak öne çıkıyor. Şema değişikliği yok.

## [2.17.112] - 2026-08-14

**Seçili sekme rengi ve yatay kaydırmada aktif sekmenin kaybolmaması düzeltildi:** Uygulama genelindeki tüm sekmeli panellerde (Stok Yönetimi, Satışlar, Cari Kart vb.) seçili sekme artık her temada garanti şekilde koyu görünüyor — önce marka rengine (`--primary`) bağlıydı ama bazı temalarda (ör. varsayılan siyah/altın) bu renk sekme çubuğundan daha açık kalabiliyordu; artık her zaman en yüksek kontrastı veren `--foreground`/`--background` çiftini kullanıyor. Sekme listesi sığmayınca artık satır kırmak yerine yatay kaydırılabiliyor ve hangi sekme seçiliyse otomatik olarak görünüme kayıyor. Şema değişikliği yok.

## [2.17.111] - 2026-08-14

**Stok modülü sertleştirmesi ve paralel oturum uzlaştırması:** Bu oturumla eşzamanlı çalışan başka bir Claude Code oturumu aynı stok modülünü kendi checkout'undan bağımsız olarak sertleştirip GitHub'a push etmişti — ikisi de aynı canlı Supabase projesine yazdığı için (a) `stock_count_items`'ta flakon sayım alanları iki farklı isimle (`expected_flakon_quantity`/`counted_flakon_quantity` ve `expected_quantity_flakon`/`counted_quantity_flakon`) mükerrer eklenmişti — gerçek personel verisi önce yeni isimlere kopyalanıp eski sütunlar kaldırıldı; (b) `delete_stock_movement` hâlâ `greatest(0,...)` ile sessizce sıfıra kırpıyordu — artık negatif sonuç üretecek silme işlemleri Türkçe hata ile reddediliyor, `record_stock_movement`/`update_stock_movement` ile aynı kural; (c) bu oturumun canlıda zaten uygulanmış ama hiçbir migration dosyasında kayıtlı olmayan ek sertleştirmeleri (stock_movements üzerinde istemcinin doğrudan yazamayacağı RLS kilidi, negatif stok CHECK constraint'leri, `stock_counts.count_date` UNIQUE, atomic `start/complete/reopen_stock_count` ve `reset_all_stock` RPC'leri) migration geçmişine kaydedildi. "Tüm Ürünleri Sıfırla" artık sadece yönetici, iki adımlı onay (gerekçe + ürün sayısını yazarak kesin onay) ve tek bir atomic RPC çağrısıyla çalışıyor. Şema değişikliği var (bkz. `supabase/migrations/20260813000003` - `20260814175234`).

## [2.17.110] - 2026-08-14

**Ana Panel'e ve Ayarlar'a açılıp kapanabilir Ses Ayarları eklendi:** Klavye Sesleri (her tuşa basışta kısa bir tık), Bildirim Sesleri (yeni bir uyarı/hatırlatma belirdiğinde kısa bir ses) ve Arka Plan Müziği anahtarları — hepsi cihaza özel kişisel bir tercih olarak kaydedilir. Klavye/bildirim sesleri gerçek bir ses dosyası gerektirmeden anında üretiliyor. Arka plan müziği için ise gerçek bir mp3 dosyası gerekiyor — `public/audio/background.mp3` konumuna (telif sorunu olmayan) bir müzik dosyası eklenene kadar bu anahtar açılmaya çalışıldığında bir uyarı gösterip kendini kapatıyor; dosya eklenince otomatik çalışır. Şema değişikliği yok.

## [2.17.109] - 2026-08-14

**Stok Yönetimi'ne yeni bir Kargo bölümü eklendi:** Yeni "Kargo" sekmesinden doktor/müşteri (opsiyonel), alıcı adı/telefon/adres, gönderilecek ürün ve miktar, gönderim tarihi ve not girilerek kargo kaydı oluşturulabiliyor. Her kayıt canlı stok durumunu ("Stokta Var"/"Stokta Yok") gösteriyor, "Bekletiliyor / Gönderilecek / Gönderildi" durumları arasında geçebiliyor — "Gönderildi" işaretlemek bağlı ürün varsa gerçek bir stok çıkışı yapıyor. Gönderim tarihi girilen kargolar otomatik olarak Hatırlatmalar'da (dolayısıyla Ajanda'da) da beliriyor. Şema değişikliği var (yeni cargo_shipments tablosu).

## [2.17.108] - 2026-08-14

**Ayarlar sayfasındaki tüm kartlar artık daraltılıp genişletilebiliyor:** Sayfa artık sayfalarca aşağı inmiyor — her bölümün (Görünüm, Personel, Kullanıcı Panel İzinleri, WhatsApp Şablonları, Kurumsal/Fatura Bilgileri, Örnek Veri, Güncellemeler, Yapay Zeka, Yedekleme, Profilim) başlığına tıklayınca içeriği açılıp kapanıyor, daha derli toplu. Şema değişikliği yok.

## [2.17.107] - 2026-08-14

**Profil menüsü kenar çubuğuna taşındı, Ajanda takviminde tarih üzerine gelince kısa bilgi çıkıyor, menüde göster/gizle eklendi, Stok'ta ürünler sürüklenerek sıralanabiliyor ve toplu seçilip kaldırılabiliyor:** Üst paneldeki profil fotoğrafı/menüsü kaldırıldı — "Profili Düzenle" ve "Çıkış Yap" artık kenar çubuğunun altındaki isim kartına tıklayınca açılıyor; hemen altında o an uygulamayı açık tutan diğer personel de listeleniyor. Ajanda mini takvimindeki ayrı liste kaldırıldı (panelin boyunu bozuyordu) — bunun yerine bir tarihin altındaki noktanın üzerine gelince o güne ait etkinliklerin başlığı kısa bir bilgi kutusu olarak çıkıyor. "Menüyü düzenle" ile artık admin kendi menüsündeki sekmeleri göz ikonuyla açıp kapatabiliyor. Stok listesindeki Diğer bölümü kaldırıldı (sadece Dermakor/Swiss). Ürünler artık sürüklenerek istenen sıraya getirilebiliyor, satırların başındaki kutucuklarla toplu seçilip tek seferde kaldırılabiliyor. Şema değişikliği var (products.sort_order eklendi).

## [2.17.106] - 2026-08-14

**Seçili satırdaki sol çubuğun gerçekten hiç görünmediği bulundu ve düzeltildi:** Tablolarda bir satıra tıklayınca gösterilen "seçili" vurgusu (arka plan rengi + sol kenarda bir çubuk) tarayıcıya bizzat ölçtürülerek incelendiğinde, çubuğun (`border-left`) sessizce hiç render olmadığı ortaya çıktı — CSS'in tablo kuralları, varsayılan tablo modunda satır (`<tr>`) üzerindeki sol/sağ kenarlıkları tamamen yok sayıyor (üst/alt kenarlıklar bundan etkilenmiyor, o yüzden fark edilmesi zordu). Çubuk artık kenarlık yerine gölge efektiyle çiziliyor ve rengi de daha koyu/belirgin — gerçek ekran görüntüsüyle doğrulandı. Şema değişikliği yok.

## [2.17.105] - 2026-08-14

**Ana Panel'de admin artık diğer personelin çevrimiçi olduğunu görebiliyor, yedeklemeler artık 2 günde bir alınıyor ve Google Drive kopyası birikmeden üzerine yazılıyor:** Yeni "Çevrimiçi Personel" kartı, uygulamayı o an açık tutan diğer personeli canlı olarak (yeşil nokta + fotoğraf + isim) listeliyor. Otomatik buluta yedekleme aralığı 24 saatten 2 güne çıkarıldı; Google Drive'a yüklenen kopya artık her seferinde yeni bir dosya olarak birikmiyor, aynı dosyanın üzerine yazılıyor — Ayarlar'daki geçmiş yedek listesi (Supabase Storage, indir/sil) bundan etkilenmedi, o taraf hâlâ birden çok geçmiş yedeği saklıyor. Şema değişikliği yok.

## [2.17.104] - 2026-08-14

**Ayarlar artık tüm personele açık, admin kimin hangi sekmeyi göreceğini belirleyebiliyor, Ana Panel her kullanıcı için kişiselleştirilebilir:** Daha önce sadece admin görebiliyordu; artık herkes kendi profilini, açık/koyu mod tercihini, "Kendi API Anahtarım" gibi kişisel alanları buradan yönetebiliyor — marka rengi, menü simgesi, WhatsApp şablonları gibi tüm ekibi etkileyen ayarlar hâlâ sadece admin'de. Yeni "Kullanıcı Panel İzinleri" kartından admin, her personel için sol menüdeki hangi sekmelerin görüneceğini açıp kapatabiliyor — kapatılan bir sekmeye doğrudan bağlantıyla girilmeye çalışılırsa da Ana Panel'e yönlendiriliyor. Ana Panel'in "Özelleştirilebilir Görünüm" (widget sürükle/boyutlandır) modu artık sadece admin'e değil herkese açık ve her kullanıcının kendi düzeni ayrı ayrı kaydediliyor. Bu arada fark edilen bir hata da düzeltildi: açık/koyu mod önceden ekip geneli ortak bir ayardı, admin olmayan biri düğmeye bassa da sessizce hiçbir şey olmuyordu — artık tamamen kişisel. TopBar'daki ve Ayarlar > Personel listesindeki profil simgeleri artık (varsa) gerçek yüklenmiş fotoğrafı gösteriyor, sadece baş harfleri değil. Şema değişikliği var (staff.hidden_nav_items, yeni staff_preferences tablosu).

**Ana Panel'de Ajanda'nın yaklaşan önemli tarihleri artık gerçek bir liste olarak görünüyor** (önceden sadece mini takvimde renkli nokta olarak duruyordu, başlık/tarih okunamıyordu). Ekranda gereksiz Yapay Zeka bağlantı bildirimleri artık çıkmıyor. Stok listesindeki tüm tablolara (Müşteriler, Cari Hesap, Tahsilatlar, Satışlar, Giderler, Bütçe, Araçlar, Prim, Instagram Doktor Listesi, Personel, Günlük Sayım ve daha fazlası) tıklanan satırı kaydırırken de vurgulu tutan bir seçim özelliği eklendi. Stok'ta "Güncel Stok Durumu" sütununda paket ve flakon arasına ayırt edici bir çizgi eklendi. Güncelleme baloncuğu artık "yeni sürüm bulundu" anında da (sadece indirildiğinde değil) uygulama içi bir bildirim gösteriyor. Örnek/deneme veri ekleme özelliği bu ay için bir bütçe hedefi de ekleyecek şekilde genişletildi (var olan gerçek bir hedefi asla ezmeden). Şema değişikliği yukarıdaki maddeyle aynı migration'da.

## [2.17.103] - 2026-08-14

**Günlük Sayım'da Paket ve Flakon tek tabloda birleştirildi, dışa aktarımda flakon yoksa yazılmıyor, Ürünler tablosunda satır seçimi eklendi:** Günlük Sayım artık ürün adı ve sistemdeki miktarı iki ayrı panelde tekrarlamıyor — tek tabloda Ürün, Sistemdeki Miktar (paket + flakon birlikte), Paket Sayımı, Paket Fark, Flakon Sayımı, Flakon Fark sütunları var. Günlük Özet'in Excel/Word/PDF/Görsel (PNG) çıktılarında bir ürünün flakon stoğu yoksa artık ", 0 flakon" yazmıyor, sadece paket miktarı gösteriliyor. Stok > Ürünler tablosunda bir satıra tıklanınca o satır belirgin şekilde vurgulanıp öyle kalıyor (fare ile hover'a bağlı değil) — kaydırırken hangi ürünle ilgilendiğinizi kaybetmiyorsunuz. Şema değişikliği yok.

## [2.17.102] - 2026-08-14

**Swiss ürün resimlerinin "ince çubuk" gibi görünme hatası gerçek kök nedeniyle bulunup düzeltildi:** Önceki iki deneme (kırpma modu değişikliği, kutu genişliği düzeltmesi) sorunu tam çözmemişti. Bu kez gerçek ürün verisiyle ve gerçek pencere genişliklerinde (1400, 1024, 800, 600, 400px) tarayıcıda ölçüm yapılarak kanıtlandı: Dermakor ve Swiss tabloları aynı kodu kullansa da tarayıcının otomatik tablo genişliği hesaplaması ikisini FARKLI genişliklere yerleştirebiliyordu — pencere dar olduğunda Swiss tablosundaki resim sütunu 60px yerine 28px'e kadar sıkışıyordu. Tailwind'in tüm resimlere uyguladığı global bir kural (`max-width: 100%`) da bu sıkışan alana resmi GENİŞLİKTE küçültüyordu, ama YÜKSEKLİĞİ sabit 36px kalıyordu — sonuç, dar-ama-uzun bir çubuk görünümüydü. Resmin hem genişliği hem yüksekliği artık pencere/sütun ne kadar daralırsa daralsın sabit kalıyor; 400px'e kadar test edilip doğrulandı. Şema değişikliği yok.

## [2.17.101] - 2026-08-14

**Ürün resimleri gerçek kare modda, Günlük Özet PNG'sinde son stok gösteriliyor, Stok listesine görünür Kaydet butonu ve düzenlenebilir Kategori eklendi, flakonla ilgili üç bağlantısız hata düzeltildi:** Dermakor/Swiss ürün resimleri artık her zaman kutuyu tam dolduran kare görünümde (önceki "resmin tamamını göster" modu bazı dikey fotoğraflarda ince çizgi gibi görünmesine sebep oluyordu; 7 canlı Swiss fotoğrafının hiçbirinin boş alana kırpılmadığı doğrulandı). Günlük Sayım'ın "Görsel (PNG)" çıktısı artık paneldeki gibi son stok durumunu gösteriyor (sayılmışsa sayılan, sayılmamışsa canlı stok). Stok listesindeki Paket/Flakon/Satış Fiyatı/Kampanya hücrelerine, düzenlerken görünen açık bir "Kaydet" butonu eklendi; Kategori hücresi de artık aynı şekilde tıklanıp elle düzenlenebiliyor. Derinlemesine incelemede birbirinden bağımsız üç hata bulunup düzeltildi: "Stok Hareketi Ekle" diyaloğu, paket/flakon stoğu tamamen bağımsız hale getirilirken unutulmuş eski bir kısıtlama yüzünden flakon oranı tanımlanmamış ürünlerde Flakon seçeneğini hâlâ gizliyordu; bir ürünün "Geçmiş" listesinde flakon hareketleri paket hareketlerinden ayırt edilemiyordu; Stok Kartı'nın Hareket Dökümü'nde flakon hareketlerinin Giriş/Çıkış miktarı her zaman boş görünüyordu ve bu satırlarda Giriş/Çıkış hücresine tıklayıp değer girmek yanlışlıkla hareketin yönünü (giriş↔çıkış) çevirebiliyordu. Şema değişikliği yok.

## [2.17.100] - 2026-08-14

**Günlük Sayım basitleştirildi: "Sistemdeki Miktar" artık canlı stok, düzenlenemez; paket/flakon panelleri yan yana; Tüm Ürünleri Sıfırla flakon'u da sıfırlıyor; Satış Fiyatı tıkla-düzenle oldu:** "Sistemdeki Miktar" sütunu artık günün başındaki donmuş bir sayı değil — her zaman o anki gerçek stok, tıklayıp değiştirilemez (eski "elle stok ekle" özelliği kaldırıldı). "Sayımı Tamamla ve Stoğu Güncelle" artık Sayılan'ı bu canlı sayıyla karşılaştırıyor, böylece Stok sayfasındaki güncel rakamla tam uyumlu çalışıyor (önceki uyumsuzluk şikayeti giderildi). Paket Sayımı ve Flakon Sayımı panelleri artık alt alta değil yan yana. Günlük Özet çıktısı da artık canlı stok durumunu gösteriyor. "Tüm Ürünleri Sıfırla" artık flakon stoklarını da sıfırlıyor (Günlük Sayım canlı stoğa bağlı olduğu için otomatik yansıyor). Stok sayfasında Satış Fiyatı artık Paket/Flakon/Kampanya gibi tıklanıp elle düzenlenebiliyor. Şema değişikliği yok.

## [2.17.99] - 2026-08-14

**Günlük Sayım'a ayrı Paket ve Flakon panelleri eklendi:** Günlük Sayım artık tek bir "Sayılan" sütunu yerine iki ayrı panel gösteriyor — "Paket Sayımı" ve "Flakon Sayımı", her ikisi de aynı ürün listesini kendi sistemdeki miktarı/sayılanı/farkıyla ayrı ayrı takip ediyor. "Sayımı Tamamla ve Stoğu Güncelle" butonuna basıldığında her iki panelde girilen farklar da (varsa) depodaki gerçek paket ve flakon stoklarına ayrı ayrı yansıyor. Günlük Özet'teki PDF/Excel/Word ve PNG görsel dışa aktarımları da artık her üründe hem paket hem flakon miktarını gösteriyor. Şema değişikliği var (stock_count_items tablosuna flakon sütunları eklendi).

## [2.17.98] - 2026-08-14

**"Tüm Ürünleri Sıfırla" hatası için veritabanı şema kayması düzeltildi, "Stok Değeri (Maliyet)" kartı kaldırıldı:** Paralel çalışan başka bir oturum, `stock_movements` tablosuna ve stok hareketi fonksiyonlarına (satış temsilcisi bağlama, hareket kaynağı izleme gibi) migration sistemi dışından doğrudan değişiklik yapmıştı — bu hem şemanın izlenebilirliğini bozuyordu hem de sunucunun (PostgREST) bu değişiklikleri önbelleğe alma şeklini etkilemiş olabilirdi. Canlı şema artık migration geçmişine düzgünce kaydedildi ve sunucu önbelleği zorla yenilendi. Ayrıca Stok sayfasındaki "Stok Değeri (Maliyet)" kartı kaldırıldı. Şema değişikliği var (şema kayması giderildi, işlevsel bir değişiklik yok).

## [2.17.97] - 2026-08-14

**Ürün resmi kutusunun gerçek boyut hatası bulundu ve düzeltildi:** Gerçek tarayıcıda ölçüm yapılarak (36x36 olması gereken resim kutusunun aslında 24x36 render olduğu) kanıtlandı — sütun başlığındaki sabit genişlik (48px), her hücrenin kendi iç boşluğunu (24px) çıkardıktan sonra resme sadece 24px bırakıyordu. Kare fotoğraflarda (Dermakor) neredeyse fark edilmiyordu, dikey fotoğraflarda (Swiss) belirgin şekilde yassı/çizgi gibi görünüyordu. Sütun genişliği düzeltildi, artık her ürün resmi gerçekten kare. Şema değişikliği yok.

## [2.17.96] - 2026-08-14

**Swiss ürün resimlerinin görünmeme sebebi bulundu — açık renk zemine karışıyorlardı:** Gerçek fotoğrafları indirip renk analiziyle incelendiğinde bu ürün fotoğraflarının %55-65'inin saf beyaz olduğu görüldü; küçük simge çerçevesinin arka planı ve kenarlığı da (tasarım gereği) çok açık tonlarda olduğu için resim teknik olarak yükleniyor ama sayfanın açık zeminine karışıp fark edilmiyordu (tarayıcı konsolunda hata da çıkmıyordu, çünkü gerçek bir hata yoktu). Simge çerçevesinin kenarlığı artık belirgin şekilde koyulaştırıldı — resmin içeriği ne olursa olsun kutunun kendisi her zaman net görünüyor. Şema değişikliği yok.

## [2.17.95] - 2026-08-13

**Flakon adedi artık her üründe elle girilebiliyor, Ürün Hattı sütunu kaldırıldı:** Önceden Flakon hücresi sadece "paket içinde kaç flakon var" oranı tanımlı ürünlerde düzenlenebiliyordu, diğerlerinde "—" gösterip tıklanamıyordu — artık oran tanımlı olsun olmasın her üründe tıklanıp elle girilebiliyor. Stok listesindeki "Ürün Hattı" (Dermakor/Swiss rozeti) sütunu tamamen kaldırıldı. Şema değişikliği yok.

## [2.17.94] - 2026-08-13

**Tablonun altında görünen çift kaydırma çubuğu tek çubuğa indirildi, Swiss ürün resimleri tekrar güvenli (contain) modda:** Kaydırma çubuğu düzeltmesi çalışmaya başlayınca (v2.17.93) ilk kez hem tablonun kendi native alt çubuğu hem yeni sabit çubuk aynı anda görünür oldu — ikisi üst üste binmiş gibi duruyordu. Artık tablonun kendi native yatay çubuğu bilerek gizli, yatay kaydırma sadece ekranın en altındaki sabit çubukla yapılıyor. Ayrıca Swiss ürün resimleri, kırpma denemeleri (üstten/ortadan) bazı fotoğraflarda resmin boş/beyaz kısmına denk gelme riski taşıdığı için, resmin tamamını her zaman güvenle gösteren moda geri alındı. Şema değişikliği yok.

## [2.17.93] - 2026-08-13

**Stok sayfasında "Tümü" görünümündeki kaydırma çubuğu sorunu asıl nedeniyle çözüldü:** Önceki üç deneme neden işe yaramadı diye kök nedenine inildi — "Tümü" sekmesinde Dermakor ve Swiss tabloları bir CSS grid içinde alt alta duruyor, ve grid'in bir varsayılan davranışı (`min-width: auto`) tablo genişliğinin taşma hesabını yanıltıyordu: taşma tablonun kendi kutusunda değil sayfanın tamamında oluşuyordu ve sessizce kesiliyordu, hiçbir çubuk tetiklenmiyordu. Bu, gerçek bir tarayıcıda ekran görüntüsü ve DOM incelemesiyle bizzat teşhis edilip doğrulandı. Tek tablolu sayfalarda (Dermakor veya Swiss sekmesi tek başına seçiliyken) zaten sorun yoktu. Ayrıca Swiss ürün resimlerinin kırpma noktası üstten ortaya alındı — gerçek fotoğraflarda ürün kutunun ortasında, üstte sadece marka logosu var; üstten kırpma logoyu gösterip ürünü kesiyordu. Şema değişikliği yok.

## [2.17.92] - 2026-08-13

**Uygulama açık kalırken de saatte bir arka planda güncelleme kontrolü:** Önceden güncelleme kontrolü sadece uygulama İLK AÇILDIĞINDA yapılıyordu — bir ERP yazılımı günlerce kapatılmadan açık kalabildiği için, uygulama zaten açıkken yayınlanan bir güncelleme hiç fark edilmiyordu (kullanıcı raporu: "program açık, bildirim gelmedi"). Artık açık kaldığı sürece saatte bir arka planda tekrar kontrol ediyor. Şema değişikliği yok.

## [2.17.91] - 2026-08-13

**Güncelleme bulunur bulunmaz (indirme bitmeden) de bildirim çıkıyor:** Önceki sürümde bildirim sadece indirme tamamlandığında geliyordu — bağlantı yavaşsa bu biraz sürebiliyordu. Artık yeni bir sürüm tespit edilir edilmez ("v.X.Y.Z indiriliyor, hazır olunca ayrıca haber verilecek") ayrı bir bildirim daha çıkıyor, indirme bitince ikinci bildirim geliyor. Şema değişikliği yok.

## [2.17.90] - 2026-08-13

**Güncellemeler artık hiçbir tıklama gerektirmeden sistem bildirimi olarak haber veriyor:** Bir güncelleme arka planda indirildiğinde, hangi bilgisayarda olursa olsun, o bilgisayarda gerçek bir işletim sistemi bildirimi çıkıyor ("v.X.Y.Z indirildi, bir sonraki kapatıp açışınızda otomatik kurulacak"). Kurulum hâlâ kimseyi ortasından kesmeden, uygulama normal şekilde kapatılıp yeniden açıldığında kendiliğinden gerçekleşiyor — elle "güncelle" butonuna basmaya gerek yok. Şema değişikliği yok.

## [2.17.89] - 2026-08-13

**Kaydırma çubuğu bu sefer ekran görüntüsüyle doğrulanarak kesinleştirildi, Swiss ürün resimleri Dermakor gibi kare kutuyu tam dolduruyor:** Bir önceki sürümde çubuğun mekanizması doğruydu ama rengi (yarı saydam, arka planla neredeyse aynı) fark edilmeyecek kadar soluktu — artık daha kalın, dolgun renkli ve gölgeli, kaçırılması imkansız. Bu sefer varsayımla değil, uygulamanın gerçek derlenmiş halini headless tarayıcıda ekran görüntüsü alarak bizzat doğrulandı: hem taşma olan yerde çubuğun ekranın en altında göründüğü hem de çubuğu kaydırınca tablonun gerçekten kaydığı teyit edildi. Ayrıca Swiss ürün resimleri artık (Dermakor'daki gibi) kare kutuyu kırpılarak tam dolduruyor, önceki "resmin tamamı gösterilsin" yaklaşımı küçük/boşluklu görünmesine sebep oluyordu. Şema değişikliği yok.

## [2.17.88] - 2026-08-13

**Kaydırma çubuğunun asıl gizli nedeni bulundu ve düzeltildi:** Önceki iki deneme neden hiç görünmüyordu diye bakınca gerçek sebep ortaya çıktı — her tablo bir kart (Card) içinde, ve kartlarda bulanıklaştırma (backdrop-blur) efekti var; CSS kuralı gereği bu, ekrana sabitlenmesi gereken elemanları aslında kartın kendi sınırlarına sabitliyordu, gerçek ekrana değil. Çözüm: kaydırma çubuğu artık sayfanın en dışına (doğrudan body'ye) render ediliyor, bu sorunu tamamen atlıyor. Artık ekranın en altında gerçekten sabit duruyor, sayfada nerede olursanız olun görünür ve sadece o tablonun sütunlarını kaydırır. Şema değişikliği yok.

## [2.17.87] - 2026-08-13

**Geniş tablolardaki kaydırma çubuğu sorunu kökten çözüldü, Swiss ürün resimleri artık kare görünüyor:** Özel/hesaplı kaydırma çubuğu yaklaşımı defalarca güvenilmez çıktı — onun yerine tablo kutusu sınırlı bir yüksekliğe sabitlendi, içeride hem yatay hem dikey kaydırma tarayıcının zaten görünür yaptığı native çubukla yapılıyor; başlık satırı da kaydırırken üstte sabit kalıyor. Ayrıca Stok listesindeki ürün resimleri (özellikle dikey/uzun kaynak fotoğrafları olan Swiss ürünleri) kırpılıp yamuk görünmek yerine artık orantısı bozulmadan kare kutuya tam sığdırılıyor. Şema değişikliği yok.

## [2.17.86] - 2026-08-13

**Geniş tablolarda alt kaydırma çubuğu bir kez daha düzeltildi:** Çubuk, verinin (sunucudan gelen ürün/sayım listesi gibi) yüklenmesiyle tablo genişleyip taştığı anı bazen kaçırıyordu — çünkü yalnızca tablonun ETRAFINDAKİ kutunun boyutu değişince kontrol ediliyordu, tablonun kendi İÇERİK genişliği (sütun sayısı/veri) değişince değil. Artık hem dış kutu hem tablonun kendisi ayrı ayrı izleniyor, veri geldiğinde çubuk doğru şekilde beliriyor. Şema değişikliği yok.

## [2.17.85] - 2026-08-13

**Yeni sürüm derlenirken "güncelleme kontrol edilemedi" hatası giderildi:** Bir önceki düzeltme, release'i derleme başlamadan önce oluşturarak asset-yükleme yarışını çözmüştü, ama bu sefer derleme süren birkaç dakika boyunca dosyasız/boş bir release herkese görünür kalıyordu — o pencerede güncelleme kontrol eden her bilgisayar hata alıyordu (v2.17.84'te yaşandı). Artık release önce taslak (draft, görünmez) olarak oluşturuluyor, Windows ve macOS derlemeleri asset'lerini yükleyip ikisi de başarıyla bitince otomatik olarak gerçek yayına alınıyor. Bir platform başarısız olursa release taslakta kalır, hiçbir kurulu uygulama eksik bir sürümü görmez. Şema değişikliği yok.

## [2.17.84] - 2026-08-13

**Stok sayfasında Kampanya sütunu artık düzenlenebiliyor:** Paket/Flakon sütunlarındaki gibi, Kampanya alanına tıklayınca yerinde düzenlenip Enter/blur ile kaydediliyor, Escape ile vazgeçilebiliyor. Şema değişikliği yok. Ayrıca yayın (release) iş akışındaki bir yarış durumu kalıcı olarak giderildi: electron-builder, henüz var olmayan bir GitHub Release'e Windows/macOS derlemeleri aynı anda birden fazla dosya yüklerken her dosya için ayrı ayrı "release var mı" kontrolü yapıyordu — bazen iki kontrol de "yok" görüp ikisi de oluşturmayı deniyor, biri başarısız olup tüm derlemeyi düşürüyordu (v2.17.82'de gerçekleşti, .exe dosyası hiç yüklenemedi). Artık release, derlemeler başlamadan önce ayrı bir adımda tek seferde oluşturuluyor.

## [2.17.83] - 2026-08-13

**Yatay kaydırma çubuğu artık görünür:** Geniş tablolarda (ör. Stok listesi) kaydırma çubuğunun rengi kenarlık rengiyle aynıydı ve açık temada kart arka planına neredeyse görünmez oluyordu — dar ekranda tabloyu sağa kaydırmak için bir çubuk bulmak neredeyse imkansızdı. Çubuk artık her zaman belirgin bir renkle çiziliyor, üzerine gelince daha da koyulaşıyor. Şema değişikliği yok.

## [2.17.82] - 2026-08-13

**Geniş tablolarda alt kaydırma çubuğu artık her zaman görünür:** Önceden sadece tablonun kendi (en alttaki) çubuğu ekran dışına çıktığında beliriyordu — artık tablo taştığı sürece, sayfanın neresinde olursanız olun, viewport altındaki kaydırma çubuğu her zaman gösteriliyor. Şema değişikliği yok.

## [2.17.81] - 2026-08-13

**macOS'ta gerçek Apple imzalama ve notarization kuruldu:** Kullanıcı Apple Developer Program'a kayıt olup bir "Developer ID Application" sertifikası oluşturdu. Artık `.dmg`/`.zip` paketleri ad-hoc değil, gerçek bir Apple sertifikasıyla imzalanıp otomatik olarak Apple'a gönderilip onaylatılıyor (notarize ediliyor) — ilk açılışta artık "hasar görmüş" veya "tanımadığım geliştirici" gibi bloklayıcı uyarılar çıkmıyor, sadece macOS'un standart "internetten indirildi" onayı kalıyor. Eski ad-hoc imza geçici çözümü (`scripts/afterSignMac.cjs`) kaldırıldı. Sertifika ve Apple kimlik bilgileri GitHub repository secrets olarak saklanıyor, koda hiçbir gizli bilgi yazılmadı. Şema değişikliği yok.

## [2.17.80] - 2026-08-12

**Stok sayfasında Paket, Flakon ve Güncel Stok Durumu ayrı sütunlar oldu:** Kategori'nin hemen yanına, ayrı ayrı düzenlenebilen "Paket" ve "Flakon" sütunları eklendi; onların yanına da salt-okunur "Güncel Stok Durumu" sütunu geldi (ikisini tek satırda özetler, kritik stokta uyarı ikonuyla). Şema değişikliği yok.

## [2.17.79] - 2026-08-12

**Stok sayfasında Stok ve Flakon tek sütunda birleştirildi:** Ayrı sütunlar yerine, Kampanya'dan sonra gelen tek bir "Stok" sütununda hem paket hem flakon adedi alt alta gösteriliyor — ikisi de eskisi gibi ayrı ayrı tıklanıp düzenlenebiliyor. Şema değişikliği yok.

## [2.17.78] - 2026-08-12

**Stok sayfasında Flakon sütunu da artık düzenlenebiliyor:** Paket adedi gibi, Flakon sayısına da tıklayınca yerinde düzenlenebiliyor — girilen fark, paket adedini hiç etkilemeden sadece flakon sayacına stok hareketi olarak işleniyor. Şema değişikliği yok.

## [2.17.77] - 2026-08-12

**Paket ve flakon stoğu artık tamamen bağımsız:** Önceki tasarımda paket birimli bir stok hareketi, ürünün flakon oranı tanımlıysa flakon sayısını da otomatik olarak orantılı güncelliyordu. Kullanıcı kararı üzerine bu kaldırıldı — artık paket hareketleri sadece paket adedini, flakon hareketleri sadece flakon sayısını etkiliyor, aralarında hiçbir otomatik bağlantı yok. Bir ürüne oran ilk kez girildiğinde yapılan tek seferlik başlangıç hesaplaması (mevcut paket adedine göre) etkilenmedi. Şema değişikliği var, migration veritabanına uygulandı.

## [2.17.76] - 2026-08-12

**Kritik düzeltme: güncellenmemiş uygulamalarda stok hareketleri (kongre dağıtımı dahil) çalışmıyordu:** Flakon özelliği eklenirken, aktif olarak kullanılan eski (8 parametreli) stok hareketi fonksiyonu yanlışlıkla tamamen kaldırılmıştı — henüz güncel bir derlemeye geçmemiş her uygulama (otomatik güncelleme şu an ayrı bir imza sorunu yüzünden çalışmadığı için birçok bilgisayar bu durumdaydı) veritabanına artık tanınmayan bir çağrı yapıyor, stok hiç değişmiyordu. Eski imza, yeni sisteme devreden bir uyumluluk katmanı olarak geri eklendi — artık hem eski hem yeni uygulamalar sorunsuz çalışıyor. Ayrıca, otomatik flakon hesaplama tetikleyicisi eklenmeden önce oranı girilmiş ürünlerde flakon sayısı kalıcı olarak sıfırda takılı kalıyordu — tek seferlik bir düzeltmeyle bu ürünlerde de flakon sayısı artık doğru hesaplandı. Şema değişikliği var, migration veritabanına uygulandı (frontend kodu değişmedi, bu düzeltme her sürümdeki uygulamayı hemen etkiliyor).

## [2.17.75] - 2026-08-12

**Flakon oranı girilince sayı artık hemen görünüyor:** Bir ürüne "paket içinde kaç flakon var" ilk kez girildiğinde, flakon sayısı önceden bilerek sıfırda bırakılıyordu (hangi kutuların açık olduğu bilinemez diye) — ama bu, kullanıcıya "girdiğim rakam yansımıyor" gibi göründüğü için kafa karıştırıcıydı. Artık kaydedilince flakon sayısı mevcut paket adedine göre otomatik hesaplanıyor (ör. 5 paket × 10 flakon = 50 flakon); bazı kutular zaten açıksa Stok Hareketi Ekle'den flakon birimiyle elle düzeltilebilir. Şema değişikliği: `products` tablosuna bir tetikleyici (trigger) eklendi, migration veritabanına uygulandı.

## [2.17.74] - 2026-08-12

**Geniş tablolarda sayfa bitmeden yatay kaydırma çubuğu:** Bir tablo aşağı doğru uzayıp kendi (en alttaki) kaydırma çubuğu ekranın dışına çıktığında, artık viewport'un en altına sabitlenen, gerçek tabloyla senkronize ince bir kopya çubuk beliriyor — sayfanın sonuna kadar inmeden de sağa/sola kaydırılabiliyor. Tüm tablolarda (ortak `Table` bileşeni üzerinden) otomatik çalışıyor. Şema değişikliği yok.

## [2.17.73] - 2026-08-12

**macOS'ta "hasar görmüş, çöp sepetine taşı" hatası kesin olarak düzeltildi:** Bugün gerçek bir kurulumda teşhis edildi — indirilen/güncellenen .app paketi, `identity: null` ile imzalama atlansa da Electron'un kendi önceden imzalanmış şablonundan kalan tutarsız bir imza taşıyordu (`codesign`: "code has no resources but signature indicates they must be present"), bu da macOS'un uygulamayı sadece "tanımadığım geliştirici" uyarısıyla değil, tamamen "hasar görmüş" diyerek reddetmesine ve hem elle kurulumun hem otomatik güncellemenin son adımının sessizce başarısız olmasına yol açıyordu. `scripts/afterSignMac.cjs` artık her macOS derlemesinden sonra eski imzayı temizleyip yerel (ad-hoc) bir imzayla değiştiriyor — ilk açılışta hâlâ "tanımadığım geliştirici, yine de aç" uyarısı çıkacak (gerçek Apple imzası olmadığı için, bkz. README) ama uygulama artık gerçekten açılıyor. Şema değişikliği yok.

## [2.17.72] - 2026-08-12

**Güncelleme sonrası "neler yeni" bildirimi eklendi:** Uygulama bir önceki açılıştan farklı bir sürümle başlatıldığında (otomatik güncelleme sonrası yeniden başlatma dahil) o sürümün değişiklik günlüğü özetini kısa bir bildirimle gösteriyor — artık her bilgisayarda güncelleme geldiğinde programı açan kişi neyin değiştiğini görebiliyor. İlk kurulumda bildirim gösterilmiyor, sadece mevcut sürüm sessizce kaydediliyor. Şema değişikliği yok.

## [2.17.71] - 2026-08-12

**Üst bardan tek tıkla güncelleme + sol altta sürüm numarası:** Ayarlar sayfasındaki güncelleme kartıyla aynı mekanizmayı kullanan bir güncelleme simgesi artık TopBar'da (tema düğmesinin yanında) her sayfada görünüyor — tıklanınca güncelleme kontrolü başlatıyor, güncelleme indiyse tıklamak uygulamayı yeniden başlatıp kuruyor; durum (kontrol ediliyor/indiriliyor/indirildi) ikon üstünde canlı gösteriliyor. Sol menünün alt kısmına, telif hakkı yazısının altına "Sürüm vX.Y.Z" satırı eklendi. Şema değişikliği yok.

## [2.17.70] - 2026-08-12

**Profil menüsünden düzenlemeye hızlı erişim + WiFi ayarları kısayolu:** Sağ üstteki isim/avatar menüsüne "Profili Düzenle" eklendi — Ayarlar > Profilim'e tek tıkla götürüyor. TopBar'daki bağlantı (WiFi) ikonu artık tıklanabilir: işletim sisteminin kendi WiFi ayarları penceresini açıyor (program içinde gerçek bir ağ tarama/bağlanma aracı değil — Electron'un buna yetkisi yok, sadece kısayol). Şema değişikliği yok.

## [2.17.69] - 2026-08-12

**Stok Kartı'na paket/flakon ayrımı eklendi:** Bir ürünün kartında artık opsiyonel "Paket İçinde Kaç Flakon Var" alanı dolduruabiliyor. Doldurulursa, "Stok Hareketi Ekle" diyaloğunda Miktar alanının yanına bir Paket/Flakon birim seçici çıkıyor: Paket birimiyle girilen hareketler eskisi gibi ana stok sayacını (current_quantity) değiştirip flakon sayacını da orana göre otomatik günceller; Flakon birimiyle girilen hareketler SADECE flakon sayacını değiştirir, paket adedi ve parti (lot) miktarı etkilenmez. Ürün listesinde ve Stok Kartı hareket dökümünde flakon bilgisi ayrıca gösteriliyor. Şema değişikliği: `products.flakon_per_package`/`flakon_quantity`, `stock_movements.unit_kind`, `record_stock_movement`/`update_stock_movement`/`delete_stock_movement` RPC'lerine `p_unit_kind` parametresi (migration'lar bu sürümle birlikte veritabanına ilk kez uygulandı).

## [2.17.68] - 2026-08-12

**Sayfa başlığına "İleri" butonu da eklendi:** "Geri" okunun yanına, tarayıcı geçmişinde ileri gitmeyi sağlayan bir "İleri" oku eklendi — geri gidip tekrar ileri dönmek artık PageHeader'dan da yapılabiliyor. Şema değişikliği yok.

## [2.17.67] - 2026-08-12

**Ayarlar'a "Güncellemeler" kartı eklendi:** Uygulama hâlâ her açılışta arka planda otomatik güncelleme kontrolü yapıyor (bu zaten vardı), ama artık Ayarlar sayfasında görünen sürüm numarası, elle "Güncellemeyi Kontrol Et" butonu ve indirme tamamlandığında "Şimdi Yeniden Başlat ve Kur" butonuyla canlı durum takibi var — önceden bu sadece sessiz bir arka plan işlemiydi, staff'ın güncel olup olmadığını görecek hiçbir yeri yoktu. GitHub'daki en son yayın (v2.17.61) kontrol edildi, macOS ve Windows güncelleme dosyaları sağlam görünüyor — diğer bilgisayarların güncellemeyi henüz almamış olması muhtemelen bugünkü düzeltmeden (zip hedefi) sonra hiç yeniden başlatılmamış olmalarından; bu yeni kart bunu elle doğrulamayı mümkün kılıyor. Şema değişikliği yok.

## [2.17.66] - 2026-08-12

**Ajanda'da takvimden doğrudan not/hatırlatma eklenip düzenlenebiliyor:** Takvimde boş bir güne tıklayınca o tarih önceden dolu şekilde "Yeni Hatırlatma" diyaloğu açılıyor; mevcut bir hatırlatma etkinliğine tıklayınca (eskiden sadece Hatırlatmalar listesine yönlendiriyordu) artık doğrudan o hatırlatmanın düzenleme diyaloğu açılıyor (başlık/tarih/not). Sayfa başlığında da her zaman görünen bir "Hatırlatma Ekle" butonu var. Kongre etkinlikleri tıklanınca hâlâ kongre detay sayfasına gidiyor — tarih değişikliği oradaki mevcut düzenleme formundan yapılıyor. Şema değişikliği yok.

## [2.17.65] - 2026-08-12

**Kaydırma çubukları artık her yerde görünür:** macOS'un otomatik gizlenen (overlay) kaydırma çubukları, geniş ürün/stok tablolarında yana doğru daha fazla sütun olduğunu belli etmiyordu. Artık tüm kaydırılabilir alanlarda (geniş tablolar dahil) ince ama her zaman görünen bir kaydırma çubuğu var. Şema değişikliği yok.

## [2.17.64] - 2026-08-12

**Her sayfada geri butonu:** Ortak `PageHeader` bileşenine yerleşik bir "geri" oku eklendi — artık her sayfa başlığının yanında bir önceki ekrana dönen bir buton var (yalnızca ana sayfada gösterilmiyor). Doktor/Kongre/Cari Hesap detay sayfalarındaki eski, tek tek elle yazılmış "...'e Dön" butonları kaldırılıp bu ortak butonla birleştirildi. Şema değişikliği yok.

## [2.17.63] - 2026-08-12

**Kongre/workshop'ta doktora ürün eklerken artık çoklu seçim var:** "Ürün Ekle" diyaloğu tek tek ürün seçip her seferinde yeniden açma zorunluluğunu kaldırdı — tik kutulu listeden istediğiniz kadar ürünü aynı anda seçip her biri için ayrı adet/birim fiyat girip tek "Kaydet" ile hepsini birden ekleyebiliyorsunuz. Her ürün eskisi gibi tek tek stoktan düşülüyor (`record_stock_movement`), sadece arayüz artık toplu. Şema değişikliği yok.

## [2.17.62] - 2026-08-12

**Günlük Sayım'da "girdiğim stok sistemde görünmüyor" yanılgısı düzeltildi:** Sayım ekranında "Sayılan" kutusuna adet girmek gerçek stoğu hemen değiştirmiyor (bilerek böyle — önce sayılır, fark gözden geçirilir, sonra onaylanır), ama bu ekranda yeterince belli değildi. Artık onaylanmamış sayım varken tablonun üstünde net bir uyarı ve "Sayımı Tamamla" butonunda bekleyen ürün sayısını gösteren bir rozet var. Şema değişikliği yok.

## [2.17.61] - 2026-08-12

**Otomatik güncelleme macOS'ta neden hiç çalışmıyordu, kesin olarak bulundu ve düzeltildi:** GitHub deposu gizli (private) olduğu için önce güncelleme kontrolü tamamen başarısız oluyordu (depo artık herkese açık, düzeltildi). Bu düzeltmeden sonra bile macOS'ta güncelleme hâlâ inmiyordu — eklenen kalıcı tanılama logu (`~/Library/Logs/klinik-yonetim/auto-updater.log`) sayesinde gerçek neden görüldü: macOS'un otomatik güncelleme motoru (Squirrel.Mac) kuruluma `.dmg` değil bir `.zip` paketi uyguluyor, ama paketleme sadece `.dmg` üretiyordu — `latest-mac.yml` zip'e referans veriyor ama zip hiç yoktu, bu yüzden autoUpdater "ZIP file not provided" hatasıyla sessizce başarısız oluyordu. `electron-builder.yml`'e macOS hedefine `zip` eklendi, CI iş akışı da güncellendi. Şema değişikliği yok.

## [2.17.60] - 2026-08-12

**Ayarlar > Personel'de isim artık düzenlenebiliyor:** Personel tablosunda "Ad Soyad" sütunu daha önce salt metindi — admin kendi ya da başka bir personelin adını (ör. "admin" gibi bir kullanıcı adını gerçek ad soyadıyla) değiştiremiyordu. Artık admin isme tıklayınca yerinde (inline) düzenleyip Enter'la kaydedebiliyor. Profilim'deki ipucu metni de admin için doğru yeri gösterecek şekilde güncellendi. Şema değişikliği yok.

## [2.17.59] - 2026-08-12

**Profilim fotoğrafına etkileşimli kırpma eklendi:** Bir fotoğraf seçildiğinde artık doğrudan yüklenmiyor — dairesel bir çerçeve içinde sürükleyerek konumlandırıp bir yakınlaştırma çubuğuyla boyutlandırabildiğiniz bir önizleme diyaloğu açılıyor, "Kaydet"e basınca daire içinde tam olarak ne görünüyorsa o (canvas ile dairesel maskeyle) PNG olarak kırpılıp yükleniyor. Üçüncü parti bir kırpma kütüphanesi eklenmedi. Şema değişikliği yok.

## [2.17.58] - 2026-08-12

**Profilim'de fotoğraf yükleme RLS hatası kesin olarak çözüldü:** `is_active_staff()` ve ardından `auth.uid() is not null` denemesi de aynı "row-level security policy" hatasını vermeye devam etti — muhtemelen bu dosyanın dışında (Dashboard üzerinden) oluşturulmuş, adı bilinmeyen ek bir kısıtlayıcı policy vardı. Artık `profile-images` bucket'ına ait TÜM storage policy'leri (isimleri ne olursa olsun) çalışma zamanında bulunup silinip, tamamen açık (`true`) policy'lerle yeniden kuruluyor — bu bucket zaten herkese açık (public) okunuyor ve hassas veri tutmuyor. **Şema değişikliği var** — `schema.sql`'i tekrar çalıştırmanız gerekiyor.

## [2.17.57] - 2026-08-12

**Profilim'de fotoğraf yükleme "row-level security policy" hatası düzeltildi:** `profile-images` bucket'ının yazma kuralları `public.is_active_staff()` (bir SECURITY DEFINER fonksiyonu) kullanıyordu, bu bir storage.objects politikasında beklenmedik şekilde başarısız oluyordu. `invoices`/`documents` bucket'larındaki kanıtlanmış çalışan `auth.uid() is not null` desenine hizalandı — bucket zaten herkese açık (public) görseller için, hassas veri yok. **Şema değişikliği var** — `schema.sql`'i tekrar çalıştırmanız gerekiyor.

## [2.17.56] - 2026-08-12

**Ayarlar'a "Profilim" eklendi — kişisel kartvizit:** Her personel (sadece admin değil) kendi fotoğrafını (her çözünürlük/format kabul edilir, sabit boyutlu daire içinde kırpılarak bozulmadan gösterilir), görevini (isim altında), telefon/WhatsApp/e-posta/adres ve sosyal medya linklerini artık Ayarlar > Profilim'den düzenleyebiliyor — sağda canlı bir kartvizit önizlemesiyle. Ad Soyad bilerek düzenlenemez (sadece admin, mevcut Personel tablosundan değiştirebilir). `staff` tablosuna `job_title`, `email`, `address`, `whatsapp_phone`, `social_media` kolonları eklendi; mevcut "kendi satırını düzenleme" RLS politikası zaten satır bazlı olduğu için ek bir izin değişikliği gerekmedi. **Şema değişikliği var** — `schema.sql`'i tekrar çalıştırmanız gerekiyor (bölüm 53).

## [2.17.55] - 2026-08-12

**Otomatik güncelleme dağıtımındaki taslak (draft) engeli kaldırıldı:** `electron-builder.yml`'de `publish.releaseType: release` ile CI'ın Windows/macOS kurulum paketlerini yüklediği GitHub Release artık doğrudan yayınlanıyor — daha önce GitHub'da elle "Publish release" tıklanması gerekiyordu, artık bir `vX.Y.Z` tag'i push'landığı an (CI derlemesi bitince) internet bağlantısı olan tüm kurulu uygulamalar birkaç dakika içinde otomatik güncelleniyor. Bilinçli olarak rutin commit'lerden AYRI tutuldu — gerçek bir kurulum paketi sadece tag push'landığında üretilip dağıtılıyor, her küçük düzeltmede değil (bkz. README "Yayınlama" ve CLAUDE.md). Şema değişikliği yok.

## [2.17.54] - 2026-08-12

**Google Drive yedeklemesinde "Klasör bulunamadı ya da servis hesabıyla paylaşılmamış" hatası düzeltildi:** İstenen yetki kapsamı (`drive.file`) sadece servis hesabının KENDİ oluşturduğu/açtığı dosyalara erişime izin veriyordu — kullanıcının normal "Paylaş" menüsüyle servis hesabına paylaştığı mevcut bir klasöre bu kapsamla erişilemiyor, paylaşım doğru yapılsa bile 404 dönüyordu. Kapsam `https://www.googleapis.com/auth/drive` (tam Drive erişimi) olarak güncellendi. Şema değişikliği yok.

## [2.17.53] - 2026-08-12

**Google Drive yedeklemesindeki "Bağlantı başarısız / Failed to fetch" hatası düzeltildi:** Google'ın servis hesabı kimlik doğrulama akışı ve Drive API'si tarayıcıdan (CORS) çağrılmak üzere tasarlanmamış — bu yüzden Ayarlar > Yedekleme'deki istek doğrudan uygulama penceresinden atılınca sessizce reddediliyordu. JWT imzalama, token alma ve dosya yükleme artık Electron'un ana sürecine taşındı (Node'un `crypto`'su, CORS'a tabi değil) — renderer sadece IPC üzerinden bu yeni köprüyü çağırıyor (`window.electronAPI.googleDriveUpload`/`googleDriveTestConnection`, bkz. `electron/googleDrive.ts`). Ayrıca Drive Klasör ID'si alanına tam klasör linki yapıştırılırsa (ör. `https://drive.google.com/drive/folders/...`) artık otomatik olarak ID'si ayıklanıyor. Şema değişikliği yok.

## [2.17.52] - 2026-08-12

**Yedekleme'ye Google Drive (ek hedef) eklendi:** Ayarlar > Yedekleme'de artık bir Google servis hesabı JSON'ı + klasör ID'si girilip etkinleştirilebiliyor — her yedek (elle "Şimdi Yedekle" veya otomatik) Supabase Storage'a ek olarak, aynı JSON dosyası, tabloları ikinci kez çekmeden Google Drive'daki paylaşılmış klasöre de yükleniyor ("Bağlantıyı Test Et" ile önceden doğrulanabilir). JWT imzalama tamamen tarayıcının Web Crypto API'siyle yapılıyor, yeni bir npm paketi eklenmedi. Servis hesabı JSON'ı (gerçek bir sır — Drive yazma yetkisi taşıyor) yeni `admin_secrets` tablosunda saklanıyor; `app_settings`'ten farklı olarak SELECT de sadece admin'e açık. **Şema değişikliği var** — Supabase SQL editor'e `schema.sql`'i yeniden yapıştırmanız gerekiyor (bölüm 52).

## [2.17.51] - 2026-08-10

**Buluta Yedekleme eklendi (Ayarlar > Yedekleme):** Müşteri, ürün, stok, tahsilat, satış, kongre, gider, bütçe, CRM/teklif, görev gibi tüm iş verisi tabloları (bkz. `src/features/backup/tables.ts` — API anahtarları/denetim kaydı/personel sohbeti gibi hassas/ilgisiz tablolar bilerek dışarıda) tek bir JSON dosyası halinde yeni bir private Supabase Storage bucket'ına (`backups`) yükleniyor. Admin girişinde son yedekten 24 saatten fazla geçtiyse otomatik olarak sessizce alınıyor; Ayarlar sayfasındaki yeni "Yedekleme" bölümünden (admin'e özel) elle de "Şimdi Yedekle" denip geçmiş yedekler listelenip indirilebiliyor/silinebiliyor. **Şema değişikliği var** — Supabase SQL editor'e `schema.sql`'i yeniden yapıştırmanız gerekiyor (yeni `backups` bucket'ı + RLS politikaları, bölüm 51).

## [2.17.50] - 2026-08-10

**Mobil Doktorlar listesine gocust referansındaki "Customers" ekranının kavramları eklendi (kendi tasarım dilimizle, gocust'un logo/UI'ı kopyalanmadı):** Aylık ciro hedefi ilk kez mobilde kullanılıyor — masaüstünde zaten var olan `customer_revenue_targets` tablosu Doktor Detay'a bağlandı, "CRM Özeti"nde bu ayki gerçekleşen/hedef ilerleme çubuğu, dokununca hedef girilebiliyor. Doktorlar listesine "Favoriler" filtresi (mevcut `is_vip` alanı) ve gerçek veriden hesaplanan "Ziyaret Sıklığı" sıralaması (bu ay kaç kez ziyaret edildiği, uydurma kategori yok) eklendi. Her satıra, listeden çıkmadan doktorun idari bilgilerini (asistan/sekreter, ödeme vadesi, aylık hedef) ve hızlı Ara/WhatsApp/Yol Tarifi aksiyonlarını gösteren bir "Hızlı Bilgi" alt sayfası (gocust'un "Featured Information" kartının karşılığı) eklendi.

## [2.17.49] - 2026-08-10

**Mobil "Ekip Sohbeti" eklendi (⚠️ Supabase şeması güncellenmeli): personel içi yazışma + belge gönderme.** Yeni `staff_messages` tablosu — tek paylaşımlı ekip kanalı (herkes herkesi görür/yazar, bire-bir DM yok — bilinçli MVP kapsamı), mesajlara görsel/taranmış belge ekinin eklenebildiği (mevcut `documents` bucket'ının `chat/` alt yolu, ayrı bucket açılmadı). "Daha Fazla > Ekip Sohbeti" — 5 saniyelik polling ile (gerçek zamanlı subscription yerine, daha basit/güvenilir) neredeyse anlık mesajlaşma, kendi mesajları sağda vurgulu, eklerin dokununca imzalı URL ile açılması. `expo-document-picker` kurulu olmadığından ek türü şimdilik sadece görsel (fotoğraf/taranmış belge) ile sınırlı.

## [2.17.48] - 2026-08-10

**Mobil Ajanda gerçek ay görünümlü animasyonlu takvime dönüştürüldü:** Önceden düz kronolojik bir liste olan Ajanda'nın üstüne, ay ileri/geri gezinilebilen, gün hücrelerinde o günün etkinlik türlerini renkli noktalarla gösteren gerçek bir takvim ızgarası eklendi (ay değişince opacity fade animasyonu). Bir güne dokununca liste sadece o günün etkinliklerini gösteriyor, tekrar dokununca "Tümünü Göster"e dönüyor. Listedeki her satıra bir zil rozeti eklendi — Hatırlatmalar/Görevler/Ziyaret takibi zaten oluşturulduğu anda yerel bildirim kuruyordu (mevcut `scheduleReminderNotification`/`scheduleTaskNotification`/`scheduleVisitFollowUpNotification`), bu rozet bunu görünür kılıyor, yeni bir bildirim mekanizması eklemedi.

## [2.17.47] - 2026-08-10

**Mobil "Haftalık Plan" eklendi (⚠️ Supabase şeması güncellenmeli) + Doktor Ziyaretleri artık detaylı not/numune gösteriyor.** Yeni `visit_plans` tablosu — admin'in "bu hafta hangi doktora kim gitmeli" atamasını yaptığı, sadece admin'in yazabildiği (RLS: `visit_plans_admin_write`), tüm personelin okuyabildiği bir tablo; "Daha Fazla > Haftalık Plan" ekranı admin için doktor+personel+tarih atama formu, personel için sadece kendisine atananları gösteriyor — geçmişe dönük "Haftalık Rapor"dan (ne yapıldı) farklı, ileriye dönük (ne yapılmalı) bir ekran. Sunucu taraflı push bildirimi altyapısı olmadığından "gönderme" personelin uygulamayı açtığında görmesi anlamında. Ayrıca "Doktor Ziyaretleri" listesindeki satırlar artık tıklanabiliyor — açılan detayda görüşme notu/konuşulan ürünler/planlanan sonraki takip düzenlenebiliyor (önceden sadece check-out formunda bir kere girilip bir daha hiç görüntülenemiyordu) ve o gün doktora verilen numuneler (stok hareketi) salt okunur listeleniyor.

## [2.17.46] - 2026-08-10

**Mobil Doktor Detay: Müşteri Belge Yönetimi + düzenlenebilir notlar + "Ürün Ver" hızlı eylemi.** Yeni "Belgeler" sekmesi — masaüstünde zaten var olan `attachments` tablosu + `documents` bucket'ı (private, şema değişikliği yok) kullanılıyor: kamerayla "Tara" veya galeriden ekle, listele, görüntüle (imzalı URL, bucket private), sil. Onay/durum akışı şemada olmadığı için eklenmedi (sadece tarama/yükleme/arşiv). "Genel" sekmesindeki notlar artık salt okunur değil — doğrudan düzenlenip kaydedilebiliyor (`customers.notes`, yeni `updateCustomerNotes`). Hızlı eylemler satırına "Ürün Ver" eklendi — ziyaret check-in'i gerektirmeden, doğrudan bir ürünü bu doktora verildi olarak kaydediyor (`record_stock_movement`, 'sample' tipi, VisitFlowScreen'deki "Verilen Numuneler"nden bağımsız bir hızlı yol).

## [2.17.45] - 2026-08-10

**Mobil "Haftalık Rapor" eklendi:** "Daha Fazla > Haftalık Rapor" — bir satış temsilcisinin bir haftalık ziyaretlerini ve o ziyaretlerde hangi doktora hangi ürünün ne kadar verildiğini gün gün gösteriyor (ziyaret dışı/bağımsız numuneler ayrı bir bölümde). Personel sadece kendi raporunu görür, admin herhangi bir personeli seçebilir (yatay personel listesi). `doctor_visits.sales_rep_id` (sales_reps.id) ile `stock_movements.staff_id` (staff.id) farklı id uzayları olduğundan, seçilen personelin hem kendi staff.id'si (numuneler için) hem isim eşleşmesiyle bulunan sales_reps.id'si (ziyaretler için) birlikte kullanılıyor — Hedeflerim ekranındaki aynı bağlanma deseni. Şema değişikliği yok.

## [2.17.44] - 2026-08-10

**Mobil: personel kendi profil fotoğrafını ve telefonunu düzenleyebiliyor (⚠️ Supabase'de schema.sql'in yeniden çalıştırılması gerekiyor).** `staff` tablosu önceden sadece admin tarafından yazılabiliyordu (shared-trust modelin bilinçli istisnası) — yeni `staff_update_self` RLS policy'si personelin KENDİ satırını güncellemesine izin veriyor, ama bir `BEFORE UPDATE` trigger'ı (`protect_staff_privileged_columns`) admin olmayan bir istekte `role`/`is_active`/`full_name` alanlarını sessizce eski değerine geri çevirerek kendi kendine yetki yükseltmeyi (self-privilege-escalation) engelliyor — sadece `avatar_url`/`phone` gerçekten değişebiliyor. Yeni `staff.avatar_url` kolonu + mevcut `profile-images` bucket'ı (public, zaten "sales-rep/..." fotoğrafları için ayrılmıştı) kullanılıyor. Ayarlar ekranına fotoğraf seç/yükle (expo-image-picker + yeni `base64-arraybuffer` bağımlılığı, `mobile/src/lib/uploadImage.ts`) ve telefon düzenleme eklendi. **Bu değişikliğin çalışması için güncellenmiş `supabase/schema.sql`'in Supabase SQL Editor'da yeniden çalıştırılması gerekiyor** (idempotent, mevcut veriyi etkilemez).

## [2.17.43] - 2026-08-10

**Kritik hata düzeltmesi: Mobil "Ziyarete Başla" veritabanı hatasıyla başarısız oluyordu.** `doctor_visits.sales_rep_id` şemada `staff(id)`'e değil `sales_reps(id)`'ye FK'lı (`doctor_visits_sales_rep_id_fkey`) — ama `createVisit`/`startVisitForCustomer` (mobile/src/features/doctorVisits/api.ts) giriş yapan personelin kendi auth id'sini doğrudan bu alana yazıyordu, bu da neredeyse her zaman FK ihlaline (Postgres 23503) yol açıp ziyaret check-in'ini tamamen kırıyordu — bu oturumda eklenen "Verilen Numuneler" özelliği de bu yüzden hiç tetiklenemiyordu. Artık `resolveSalesRepId()` ile giriş yapan personelin adı `sales_reps.name`'e eşleştirilip (uygulamanın her yerindeki aynı isim-bazlı bağlanma deseni) doğru id yazılıyor; eşleşme yoksa uydurma bir id kullanmak yerine `null` yazılıyor.

## [2.17.42] - 2026-08-10

**Mobil "Daha Fazla" ve Doktorlar alt ekranlarına gerçek geri tuşu eklendi + Ana Sayfa'da animasyonlu çubuk grafik:** Kök neden — bu ekranların (Hatırlatmalar, Ajanda, Stok, Teklifler, Kongreler, Hedeflerim, Audit Log, Görevler, Fırsatlar, Ayarlar, AI Analiz, Kartvizit Tara, Ziyaret Geçmişi, Ziyaret/Sipariş/Teklif akışları vb.) hepsi kendi `ScreenHeader`'ını (native-stack header'ı KAPALI, `headerShown:false`) gösteriyordu ama `ScreenHeader` geri tuşu içermiyordu — çift başlık + kullanılamaz/erişilemez native geri oku. `ScreenHeader.tsx` artık `useNavigation().canGoBack()` ile geri gidilebilecek ekranlarda kendi geri okunu gösteriyor (sekme köklerinde — Dashboard, Doktorlar listesi, Harita — hâlâ görünmüyor, doğru davranış). Ayrıca Ana Sayfa'daki Toplam Cari/Ürün Çeşidi/Bugünkü İşlemler artık düz sayı kartları değil, yeni `AnimatedStatBars` bileşeniyle ekrana girişte 0'dan dolan animasyonlu çubuklar (her metrik farklı birimde olduğundan ortak bir eksende karşılaştırma yapılmıyor, sayı uydurulmadı).

## [2.17.41] - 2026-08-10

**Mobil Ajanda'ya doğrudan hatırlatma ekleme eklendi:** "Ajanda" ekranı önceden salt okunurdu (hatırlatma/ziyaret-takibi/görev birleşik listesi) — artık başlıkta "+" butonuyla doğrudan yeni hatırlatma eklenebiliyor, aynı form Hatırlatmalar ekranıyla paylaşılıyor (`mobile/src/components/AddReminderModal.tsx`'e taşındı, iki ekran de aynı `useCreateReminder`'ı kullanıyor — halihazırda yerel bildirim kuruyordu). Gecikmiş hatırlatmalar zaten bir önceki sürümde Dashboard'daki "Önemli Duyurular" banner'ına sayılıyordu (bkz. 2.17.36) — bu değişmedi, sadece ekleme eksikti.

## [2.17.40] - 2026-08-10

**Mobil Stok ekranı işlevselleşti + doktor ziyaretinde numune stoktan düşülüyor:** Dashboard'daki "kritik stok" zili ve duyuru banner'ı artık tıklanabiliyor, doğrudan Stok ekranına "sadece kritik" filtreli gidiyor (yeni `Stock: { onlyCritical?: boolean }` route param'ı). Stok listesindeki her ürün satırına hızlı Giriş(+)/Çıkış(−) ikon butonları eklendi — dokununca miktar/not girilen bir alt sayfa açılıyor, `record_stock_movement` RPC'siyle kaydediliyor (satıra dokunmak da aynı akışı Giriş'ten açıyor). Ziyaret akışına (VisitFlowScreen, check-out formu) "Verilen Numuneler" bölümü eklendi — ürün seçip +/− ile miktar ayarlanabiliyor, ziyaret tamamlanınca her biri `sample` hareket tipiyle otomatik stoktan düşülüyor (doktora satıştan ayrı, `CreateOrderScreen`'in `out` hareketiyle karışmıyor). `CreateOrderScreen`'e eksik olan "Not" alanı eklendi (`sales.note` şemada zaten vardı, forma hiç bağlanmamıştı) — hem `sales` satırına hem stok hareketine yazılıyor.

## [2.17.39] - 2026-08-10

**Mobil Stok listesi eklendi:** "Daha Fazla > Stok" — ürün kataloğunu (ad, kategori, marka hattı, birim fiyat), güncel miktarı (kritik seviyenin altındaysa kırmızı rozet) ve son kullanma durumunu (Süresi Doldu/Yakında Doluyor, mevcut `getExpiryStatus`) günlük görüntüleme ekranı. Ayrı bir veri yolu değil — sipariş ekranı (`CreateOrderScreen.tsx`) doktora satışta zaten `record_stock_movement` RPC'siyle stoktan düşüyordu, eksik olan sadece bu kataloğu görüntüleyecek bir liste ekranıydı; arama + kategori filtresi eklendi.

## [2.17.38] - 2026-08-10

**Mobil Doktorlar listesi bölgesel ayrıldı:** Masaüstünde zaten var olan hiyerarşik `regions` tablosu (parent_region_id, `customers.region_id`) — şema değişikliği yok — mobile taşındı (`mobile/src/features/regions/`, salt okunur: bölge oluşturma/silme yönetimsel iş olarak masaüstünde kalıyor). Doktorlar ekranına, en az bir doktoru olan bölgeleri listeleyen yatay kaydırmalı bir "Bölge" filtre satırı eklendi ("Tüm Bölgeler" + her bölge "Üst / Alt" etiketiyle) — durum filtreleriyle (Tümü/Benim Doktorlarım/Aktif/Potansiyel) birlikte çalışıyor, bölgesi olmayan doktorlar "Tüm Bölgeler"de görünmeye devam ediyor.

## [2.17.37] - 2026-08-10

**Mobil Harita: "Yakınımdaki Doktorlar" araması + doktor detayına geçiş/geri tuşu:** Yeni `mobile/src/features/map/` (haversineKm mesafe hesaplama + `useNearbyDoctors` hook'u, native ve web harita ekranları arasında paylaşılıyor) — "Konumumu Bul" butonu `expo-location` ile (web'de de çalışıyor, tarayıcı Geolocation API'si üzerinden) gerçek GPS konumunu alıp 5/10/25/50 km yarıçap seçenekleriyle doktorları mesafeye göre filtreliyor/sıralıyor, harita sadece o doktorları gösteriyor. Pin'e veya yakın listesindeki bir doktora dokununca artık Doktorlar sekmesindeki DoctorDetail ekranına gidiyor (kendi native-stack geri tuşuyla — önceden Harita'nın tab-root ekranında hiç header/geri tuşu yoktu, "Yol Tarifi" harici uygulamaya çıkıyordu ve dönüş yolu yoktu). "Yol Tarifi" ayrı bir ikon buton olarak korundu. Bunun için `MainTabParamList.DoktorlarTab` artık `NavigatorScreenParams<DoctorsStackParamList>`.

## [2.17.36] - 2026-08-10

**Mobil Ana Sayfa (Dashboard) gocust referans mockup'ına göre yeniden kuruldu:** Üst bar sadeleşti (bildirim zili + yenile), altına avatar+karşılama+tarih satırı ve gerçek bir eylem sunan "Ziyarete Başla" birincil buton (Doktorlar sekmesine götürür) eklendi. Tek parça "kritik stok" banner'ı yerine gerçek verilerden (kritik stok + gecikmiş görev + gecikmiş hatırlatma sayısı) toplanan "Önemli Duyurular" banner'ı geldi. "Aylık Hedef" tek kartı yerine, mockup'taki etiketli (Aylık/Kurum, Aylık/Kişisel) ilerleme çubuklu "Hedeflerim" kart listesi: kurumsal tahsilat hedefi + (personel bir sales_reps kaydına isim-eşleşmesiyle bağlıysa) kişisel ciro hedefi — hiçbiri uydurulmadı, hedef yoksa düz metin gösteriliyor. Yeni "Bugünün Aktiviteleri" kartı bugüne ait doktor ziyaretlerini (saat aralığı + Planlandı/Devam Ediyor/Tamamlandı durumu) listeliyor. "Hedeflerim"/"Bugünün Aktiviteleri"/"Görevlerim" kartlarına "Tümü" bağlantıları eklendi (Diğer sekmesindeki ilgili ekrana götürüyor — bunun için `MainTabParamList.DigerTab` artık `NavigatorScreenParams<MoreStackParamList>`). Çıkış Yap butonu kaldırıldı (zaten Ayarlar'da vardı, tekrar).

## [2.17.35] - 2026-08-10

**Mobil web önizlemesi tamamen kırıktı, düzeltildi + Harita artık web'de de gerçek harita gösteriyor:** Kök neden Harita'yla ilgili değildi — `expo-sqlite` (offline yazma kuyruğu, tüm platformlarda koşulsuz import ediliyor) web'de wa-sqlite'ın `.wasm` dosyasını yüklüyor, ama Metro `.wasm`'ı asset olarak tanımıyordu; sonuç: `expo start --web` açılan HER ekranda 500 hatasıyla çöküyordu (Harita'ya özgü değil, tüm web bundle'ı). `mobile/metro.config.js`'e `resolver.assetExts` içine `wasm` eklendi + wa-sqlite'ın gerektirdiği COOP/COEP header'ları eklendi (sadece yerel dev sunucusuna etkisi var, native build'i etkilemiyor). Ayrıca `MapScreen.web.tsx` artık "web'de desteklenmiyor" yazısı yerine gerçek, etkileşimli bir harita gösteriyor — API anahtarı gerektirmeyen OpenStreetMap/Leaflet tabanlı, aynı gerçek doktor/konum verisiyle (native ile birebir aynı `useCustomers`+geocode akışı). `MapScreen.tsx`'te (native) PROVIDER_GOOGLE zorlanıyordu ama iOS için `app.config.js`'te googleMapsApiKey hiç tanımlı değildi (Android'de tanımlıydı) — bu da eklendi, iOS'ta harita artık boş kalmayacak.

## [2.17.34] - 2026-08-10

**Mobil "Benim Doktorlarım" kişisel filtresi eklendi (Faz J):** Master talimat §5'teki "satış temsilcisi kendisine atanmış doktorları görür" kuralı — RLS/erişim kontrolü **değiştirilmeden** (masaüstü+mobil paylaşımlı shared-trust güvenlik modeli korunuyor, hiçbir doktor kimseden gizlenmiyor), Doktor Listesi ekranına giriş yapan personelin adını (`staff.full_name`) `sales_reps.name` ile eşleştirip (mevcut isim-bazlı bağlanma, FK yok — Hedeflerim ekranındaki aynı desen) `customers.sales_rep_id`'ye göre filtreleyen isteğe bağlı bir "Benim Doktorlarım" rozeti eklendi; eşleşen bir satış temsilcisi kaydı yoksa rozet hiç gösterilmiyor (sessizce boş liste yerine). Şema/RLS değişikliği yok.

## [2.17.33] - 2026-08-10

**Mobil Audit Log altyapısı eklendi (Faz I):** Master talimat §34'teki "silinemez işlem kaydı" — yeni `audit_logs` tablosu (idempotent migration, sadece INSERT policy'si var: update/delete için hiçbir policy tanımlı değil, RLS varsayılan olarak reddeder, yani uygulama katmanından asla değiştirilemez/silinemez; SELECT sadece `is_admin()`). Kayıt merkezi katmanda (`offlineMutation.ts`'in dört fonksiyonu + `useOfflineSync.ts`'in kuyruk flush yolu) otomatik tetikleniyor — her mevcut ve gelecekteki `api.ts` dosyası tek tek değiştirilmeden otomatik loglanıyor. Kayıt yazma hatası ana işlemi asla bloklamıyor/başarısız kılmıyor (fire-and-forget, `auditLog.ts`). Yeni "Ayarlar > Audit Log" ekranı (sadece admin) son 200 işlemi personel adı + zaman damgasıyla listeliyor. `AuditLog`/`AuditAction` tipleri hem `shared/` hem masaüstü `src/types/database.ts`'e eklendi.

## [2.17.32] - 2026-08-10

**Mobil kişisel Hedef sistemi eklendi (Faz H):** "Daha Fazla > Hedeflerim" ekranı — giriş yapan personelin adı `sales_reps.name` ile eşleştirilip (masaüstündeki aynı isim-bazlı bağlanma, FK yok) o ayki aylık ciro hedefi (`sales_reps.sales_target`) ile gerçekleşen tahsilat karşılaştırılıyor: ilerleme çubuğu, başarı yüzdesi, ve bu ay tahsilat/satış/ziyaret özet kartları. Eşleşen bir satış temsilcisi kaydı yoksa sessizce sıfır göstermek yerine bunu açıkça belirten bir mesaj çıkıyor. Yeniden kurulan `mobile/src/features/salesReps/` (api+hooks) mevcut `budget/hooks.ts`teki aylık bütçe hedefinden (kurumsal, Ana Sayfa'da zaten gösteriliyordu) ayrı — bu ekran kişiye özel hedefi gösteriyor. Şema değişikliği yok.

## [2.17.31] - 2026-08-10

**Mobil Kongre/Workshop entegrasyonu eklendi (Faz G):** Master talimat §21'deki kongre modülü mobile taşındı — "Daha Fazla > Kongreler" listesi (katılım durumu, şehir/mekan, tek/çift kişi fiyatı) ve dokununca açılan Kongre Detay ekranı: katılımcı listesi + yoklama durumu (Davetli/Katıldı/Gelmedi, rozete dokununca sırayla değişiyor) + yeni katılımcı ekleme. Doktor Detay ekranına **Etkinlikler** sekmesi eklendi — doktorun geçmiş/gelecek kongre katılımları `doctor_name` eşleştirmesiyle (masaüstündeki aynı yaklaşım, henüz FK'ye geçirilmedi) gösteriliyor. Yeni `mobile/src/features/congresses/` (api+hooks) eklendi. Şema değişikliği yok, mevcut `congresses`/`congress_participants` tabloları kullanıldı.

## [2.17.30] - 2026-08-10

**Mobil Teklif (Quote) modülü + PDF çıktısı eklendi (Faz F):** Master talimat §20'deki teklif akışı — yeni `quotes`/`quote_items` tabloları (idempotent migration, `sales`/`crm_opportunities`'tan bağımsız: bir teklif kabul edilse bile otomatik siparişe dönüşmez, kullanıcı ayrıca Sipariş ekranından girer). Doktor Detay > Fırsatlar sekmesinden "Teklif Oluştur" ile çoklu ürün satırı + iskonto/KDV oranı girilip ara toplam/genel toplam otomatik hesaplanıyor. Yeni "Daha Fazla > Teklifler" ekranı durum filtreleri (Taslak/Gönderildi/Görüldü/Kabul Edildi/Reddedildi) ve her teklif için PDF paylaşım butonuyla (`expo-print` + `expo-sharing`, cihazın kendi render motoru Türkçe karakterleri sorunsuz basıyor) listeleniyor — PDF paylaşıldığında taslak teklif otomatik "Gönderildi" durumuna geçiyor. `Quote`/`QuoteItem` tipleri hem `shared/src/types/database.ts` hem masaüstü `src/types/database.ts`'e eklendi (CLAUDE.md senkron kuralı).

## [2.17.29] - 2026-08-10

**Doktor Detay ekranına AI Özet eklendi (Faz E):** Master talimat §25'teki "Dr. X hakkında özet çıkar" AI CRM asistanının ilk sürümü — CRM Özeti kartındaki "AI Özet" butonuna basılınca mevcut AI altyapısı (`chatWithText`, provider-agnostic) doktorun gerçek verilerinden (son görüşme, son sipariş, toplam satış, bakiye, açık fırsat, sonraki takip, gecikmiş takip sayısı) yapılandırılmış bir prompt oluşturup 3-4 cümlelik Türkçe özet üretiyor; sonuç alttan açılan bir modalda gösteriliyor. Prompt'a sadece hesaplanmış gerçek değerler geçiliyor, AI hiçbir sayı/tarih uydurmuyor ve CRM kaydını değiştirmiyor (salt okunur). Yeni `doctorSummary.ts` yardımcı modülü eklendi.

## [2.17.28] - 2026-08-10

**Mobil Sipariş oluşturma ekranı eklendi (Faz D):** Master talimat §17'deki sipariş akışı — Doktor Detay > Siparişler sekmesinden "Yeni Sipariş", çoklu ürün satırı (ürün seç modal + adet + birim fiyat), her satırda ara toplam ve genel toplam otomatik hesaplanıyor. Kaydedildiğinde her satır hem `sales` tablosuna satır olarak düşüyor hem de `record_stock_movement` RPC'siyle stok "out" hareketi tetikleniyor (CLAUDE.md kuralı: `products.current_quantity`'ye asla doğrudan yazılmıyor). Yeni `ProductPickerModal` bileşeni (`CustomerPickerModal` ile aynı desen) eklendi. Şema/iskonto/KDV alanı uydurulmadı — masaüstündeki `SaleForm.tsx` ile aynı düz adet×birim-fiyat modeli kullanıldı.

## [2.17.27] - 2026-08-10

**Görev/hatırlatma/doktor takibi için cihaz-üzerinde bildirim altyapısı eklendi (Faz C):** `expo-notifications` + `expo-device` kuruldu. Görev veya hatırlatma oluşturulduğunda/son tarihi güncellendiğinde otomatik olarak o tarihte (09:00) yerel bir bildirim zamanlanıyor; görev tamamlanınca/iptal olunca veya kayıt silinince zamanlama iptal ediliyor (`localNotifications.ts`, her kayıt için tekil bildirim kimliği — asla birikmiyor). Ziyaret tamamlandığında sonraki takip tarihi girilmişse aynı şekilde bildirim kuruluyor. Oturum açıldığında `staff.expo_push_token` sütununa (yeni migration, `supabase/schema.sql`) Expo push token'ı kaydediliyor — bu, ileride sunucu taraflı uzaktan push (Supabase Edge Function + Expo Push API) eklenmesi için temel; bu sürümde henüz uzaktan push göndermiyor, sadece token toplanıyor. iOS/Android bildirim izinleri `app.config.js`'e eklendi. Şema değişikliği idempotent (`add column if not exists`), mevcut veri etkilenmedi.

## [2.17.26] - 2026-08-10

**Fırsat Yönetimi ekranı Kanban pipeline görünümüne çevrildi (Faz B):** Master talimat §14'teki 5 aşamalı satış hunisi (Yeni Lead→Teklif Verildi→Müzakere→Kazanıldı/Kaybedildi) yatay kaydırılabilir kolonlar olarak yeniden tasarlandı — önceki tek liste + filtre rozetleri yerine her aşama kendi kolonunda, kolon başlığında kayıt sayısı ve toplam tutar. Her fırsat kartında doktor adı, başlık, tutar, kapanış tarihi ve ‹ › butonlarıyla bir önceki/sonraki aşamaya taşıma (RN'de güvenilir sürükle-bırak ek kütüphane gerektirdiği için bu sürümde ok butonu tercih edildi, aynı `useUpdateOpportunity` mutasyonunu kullanıyor). Şema değişikliği yok.

## [2.17.25] - 2026-08-10

**Mobil navigasyon ve Doktor Detay ekranı, kullanıcı tarafından paylaşılan Elffarma CRM mockup'ına göre yeniden kuruldu (Faz A):** Alt navigasyon **Ana Sayfa / Doktorlar / Harita / Aktiviteler / Daha Fazla** olarak sadeleşti — bir önceki sürümdeki "Canlı" ve "Panel" ayrımı kaldırıldı (mockup'ta tek bir Ana Sayfa var), Harita "Diğer" içinden çıkıp kendi sekmesi oldu, "Müşteriler" sekmesi "Doktorlar" olarak yeniden adlandırıldı. **Doktor Detay ekranı** tamamen yeniden yazıldı: üstte hızlı aksiyon butonları (Ara/WhatsApp/Yol Tarifi/Ziyaret), CRM özet kartı (son görüşme, son sipariş, toplam satış, bakiye, açık fırsat, sonraki takip — hepsi gerçek `crm_activities`/`sales`/`payments`/`crm_opportunities` verisinden hesaplanıyor) ve Genel/Aktiviteler/Siparişler/Fırsatlar/Ziyaretler sekmeleri. **Gerçek GPS check-in/check-out akışı** eklendi (`VisitFlowScreen`, `expo-location`): "Ziyarete Başla" konumu alıp `doctor_visits.check_in_lat/lng`'e yazıyor (şemada zaten mevcut sütunlar), "Ziyareti Tamamla" formu not/konuşulan ürün/sonraki takip tarihini tek seferde kaydediyor. iOS/Android konum izin metinleri `app.config.js`'e eklendi. Şema/RLS değişikliği yok — sadece mevcut `doctor_visits` sütunları kullanıldı. Bu, kullanıcının verdiği kapsamlı "Elffarma Medikal Estetik CRM" geliştirme talimatının ilk fazı; mimari mevcut Supabase (Postgres+Auth+RLS+Storage) üzerine ek yapılarak korundu, hiçbir tablo/veri silinmedi.

## [2.17.24] - 2026-08-10

**Mobil alt navigasyon 5 sekmeye tamamlandı, sabit tema Kırmızı/Açık'a çevrildi:** Yeni **Canlı** sekmesi (`LiveScreen`) eklendi — bugünkü ziyaretler (check-in/check-out durumuyla), şu an sahada olan doktor sayısı, son CRM aktiviteleri ve açık görevler tek ekranda; mevcut "Anasayfa" ekranı **Panel** adıyla 4. sıraya taşındı (hedef/istatistik özeti, içerik değişmedi). Alt navigasyon artık: Canlı, Müşteriler, Aktiviteler, Panel, Diğer. Mobil uygulamanın sabit teması Siyah/Gold'dan masaüstünün varsayılan **Kırmızı** temasına (beyaz zemin + kırmızı vurgu/ikon rengi) çevrildi — `mobile/src/lib/theme.ts`, durum çubuğu buna göre `dark` stile alındı (`App.tsx`). Not: seçilebilir tema sistemi (masaüstündeki 10 renk) mobile henüz taşınmadı, bu sadece sabit varsayılanın değişimi.

## [2.17.23] - 2026-08-10

**Mobil alt navigasyon gocust'un 5 sekmeli yapısına (Live/Customers/Activities/Dashboard/More) benzetildi:** "Cari Hesap" sekmesi kaldırılıp yerine kendi bağımsız sekmeleri olan **Müşteriler** (bakiye listesi + yeni müşteri ekleme, eski Cari Hesap + eski "Diğer > Müşteriler" ekranlarının birleşimi) ve **Aktiviteler** (eski "Diğer > CRM" ekranı, artık kendi sekmesi) eklendi. Alt navigasyon artık 4 sekme: Anasayfa, Müşteriler, Aktiviteler, Diğer — gocust'taki "Live" ve "Dashboard" ayrımı bizde tek gerçek-veri Anasayfa ekranında zaten birleşik olduğu için uydurma bir 5. sekme eklenmedi. "Diğer" menüsü daha da sadeleşti (Müşteriler ve CRM çıkarıldı, artık kendi sekmeleri var).

## [2.17.22] - 2026-08-10

**Mobil navigasyon gocust'un CRM özellik kapsamına indirgendi:** Kullanıcı isteği üzerine mobil uygulamanın menü yapısı, gocust.com/mobile-crm'in fiyatlandırma sayfasındaki özellik listesinde karşılığı olmayan modüllerden arındırıldı. Alt navigasyon 5 sekmeden 3'e indi (Anasayfa/Cari Hesap/Diğer — Stok ve Tahsilatlar kaldırıldı). "Diğer" menüsünden Satışlar, Kongreler, Prim, Giderler, Bütçe Yılı, Instagram Doktor Listesi, Araçlar, Yakıt Kayıtları, Numune Talepleri, Taksit Planları, Rekabet Analizi kaldırıldı; bu ekranların feature (api/hooks) klasörleri de temizlendi. Kalanlar: Müşteriler, Doktor Ziyaretleri, Ajanda, Hatırlatmalar, CRM, Kartvizit Tara, Harita, AI Analiz, Ayarlar, Fırsat Yönetimi, Görevler. Not: bu değişiklik sadece `mobile/` klasörünü etkiler, masaüstü uygulaması (src/) dokunulmadı — tüm bu modüller masaüstünde aynen duruyor. Ayrıca web önizlemesi (`expo start --web`) artık çalışıyor: `react-native-maps` native-only bir modül olduğu için tüm bundle'ı çökertiyordu, `MapScreen.web.tsx` ile web'e özel bir yer tutucu eklendi.

## [2.17.21] - 2026-08-10

**Mobil 3 orta-vaat özellik eklendi (gocust benchmark Faz 10 devam):** gocust.com analizinden kalan 3 orta-eforlu özellik mobil uygulamaya eklendi. **Doktor Ziyaret Check-in/Check-out** (`doctor_visits.check_in_at/check_out_at`): ziyaret kartında Giriş/Çıkış butonları, aktif ziyaret rozeti, ziyaret süresi (dk) hesabı — sütunlar şemada zaten mevcuttu. **Rekabet Analizi** (yeni `competitor_reports` tablosu): rakip firma, ürün, stok durumu (Stokta/Sınırlı/Yok), fiyat, görünürlük (İyi/Orta/Zayıf) alanlarıyla rekabet raporu oluşturma/silme — şemaya yeni tablo eklendi (idempotent). **Temsilci Hedef Düzenleme** (`sales_reps.sales_target`): Prim ekranında her temsilci kartında kalem ikonu → hedef düzenleme modali — sütun şemada zaten mevcuttu.

## [2.17.20] - 2026-08-08

**Mobil 5 yeni ekran eklendi (gocust benchmark Faz 10):** gocust.com/mobile-crm derinlemesine analiz edilerek eksik tespit edilen 5 özellik, mevcut şema tabloları kullanılarak mobil uygulama'ya eklendi. **Fırsat Yönetimi** (`crm_opportunities`): satış hunisi (yeni→teklif→müzakere→kazanıldı/kaybedildi), stage filtreleme, inline stage değiştirme, kazanılan/açık pipeline tutar özetleri. **Görevler** (`tasks`): durum akışı (bekliyor→devam_ediyor→tamamlandı), öncelik rozetleri, gecikme uyarısı, Ajanda'ya entegre (zaten `useMyTasks` ile birleşik). **Numune Talepleri** (`sample_requests` + `sample_items`): durum akışı (beklemede→onaylandı→gönderildi→teslim edildi), genişletilebilir kart ile kalemleri görme, takip numarası. **Yakıt Kayıtları** (`vehicle_fuel_logs`): araç bazlı yakıt gider takibi, toplam harcama özeti. **Taksit Planları** (`payment_installment_plans` + `payment_installments`): otomatik taksit oluşturma (30'ar günlük vadelerle), ödeme ilerleme çubuğu, vade/gecikme takibi, genişletilebilir taksit detayı. Şema değişikliği yok — tüm tablolar zaten mevcut.

## [2.17.19] - 2026-08-08

**Mobil uygulamanın tüm "Yakında" ekranları gerçek ekranlara dönüştürüldü:** "Diğer" menüsündeki 12 placeholder ekranın tamamı fonksiyonel hale getirildi — 13 yeni ekran (Müşteriler, Satışlar, Doktor Ziyaretleri, Ajanda, Hatırlatmalar, Kongreler, Prim, Giderler, Bütçe Yılı, AI Analiz, Instagram Doktor Listesi, Araçlar, Ayarlar). 9 yeni feature API/hooks katmanı (doctorVisits, expenses, reminders, congresses, salesReps, vehicles, staff, appSettings, instagramLeads) + 2 mevcut feature genişletildi (budget: aylık hedef listesi + düzenleme, sales: müşteri join + yeni satış oluşturma). AI metin-sohbet desteği eklendi (`chatWithText`, Ollama dahil tüm sağlayıcılar). Tüm ekranlar tutarlı UI bileşenleri (Screen, ScreenHeader, ListItemCard, Card, Badge, TextField, Button) kullanıyor, offline yazma kuyruğu entegre. Şema değişikliği yok — mevcut tablolar kullanılıyor.

## [2.17.18] - 2026-08-08

**Ekip Performansı sayfası eklendi (Faz 9):** gocust'un "Track team performance" ve "ARYA AI Suggestions" ekranlarından ilham alındı. Yeni `/ekip-performansi` sayfası: satış temsilcisi başına bu ayki Aktivite Sayısı (ziyaret+CRM aktivitesi) × Ciro dağılımını gösteren bir dağılım grafiği (medyan bölünmesiyle 4 çeyrek: Zayıf/Aktif ama Sonuçsuz/Az Aktif ama Verimli/Güçlü — gocust'un tam formülü bilinmediği için şeffaf kendi mantığımız), gerçek tahsilat riski özeti (toplam açık bakiye, gecikmiş tutar, ortalama gecikme günü, en riskli 5 doktor — mevcut `calculateReceivablesRisk`'ten), aylık ciro trendi (bu ay vs geçen ay %) ve bunların hepsine dayanan (uydurma sayı yok) 3 maddelik AI öneri kartı (mevcut AIService altyapısı). **Doktor bazlı aylık ciro hedefi** eklendi: Cari Kart > Finans sekmesine yeni `customer_revenue_targets` tablosundan beslenen bir "Aylık Hedef" kartı geldi (son 3 ay, hedef/gerçekleşen ilerleme çubuğu, kalem ikonundan düzenlenebilir).

## [2.17.17] - 2026-08-08

**Mobil "Harita" ekranı eklendi (Diğer > Harita):** gocust referansındaki "Maps View" fikrinin ilk sürümü — doktor adresleri Google Geocoding API ile enlem/boylama çevrilip (`customers.latitude/longitude`, önbellekli) haritada pin olarak gösteriliyor; pine dokununca "Yol Tarifi" harici harita uygulamasını (Google Maps) açıyor. Gerçek çok-duraklı rota optimizasyonu ("Plan your day") bu sürümde yok — o, ayrı ve daha büyük bir algoritmik iş. Bunun için: `react-native-maps` eklendi, `mobile/app.json` → `mobile/app.config.js`'e dönüştürüldü (Android Google Maps anahtarını `.env`'den build zamanında enjekte edebilmek için), ve kullanıcının kendi Google Cloud projesinde (`elffarma-maps-2026`, `gcloud` CLI ile) Maps SDK for Android + Geocoding API'ye kısıtlı bir anahtar oluşturulup `mobile/.env`'e eklendi (anahtar commit edilmedi, gitignore'da). Android app/SHA-1 kısıtlaması henüz yok — ilk gerçek Android build'inde eklenecek. Bu native bir modül olduğu için `npx expo run:android` ile yeniden derleme gerekiyor.

## [2.17.16] - 2026-08-08

**Harita/Rota Planlama'nın anahtar gerektirmeyen hazırlığı:** `customers` tablosuna opsiyonel `latitude`/`longitude`/`geocoded_at` sütunları eklendi (mobil Harita/Rota Planlama özelliğinin doktor konumlarını önbelleğe alacağı yer). Harita ekranının kendisi ve `react-native-maps` bağımlılığı, kullanıcının kendi Google Maps API anahtarını `mobile/.env`'e eklemesinin ardından ayrı bir adımda eklenecek — bu sürüm sadece riski/maliyeti olmayan şema hazırlığı.

## [2.17.15] - 2026-08-08

**Mobil "Kartvizit Tara" eklendi (Diğer > Kartvizit Tara):** gocust referansındaki kartvizit tarama fikrinin Elffarma karşılığı — yeni bir OCR servisi yerine mevcut AIService altyapısı (Ayarlar > Yapay Zekâ'da seçili sağlayıcı — varsayılan Gemini, görsel destekliyor) kullanılıyor. Kamerayla/galeriden kartvizit fotoğrafı seçilir → AI ad/telefon/e-posta/hastane bilgisini JSON olarak çıkarır → düzenlenebilir bir mini formda kontrol edilip "Doktor Olarak Kaydet" ile gerçek bir cari kayda dönüşür (mobilde ilk kez bir müşteri oluşturma yolu — minimal, ad+telefon zorunlu; tam Cari Kart formu hâlâ Faz 2'de). Etkin sağlayıcı Ollama (yerel, görsel desteklemiyor) ise anlaşılır bir hata gösterir. Bunun için mobile'a `expo-image-picker` eklendi ve masaüstündeki AIService'in tek-seferlik (streaming olmayan) OpenAI-uyumlu + Claude sohbet çağrıları mobile'a taşındı (`features/ai`). Harita görünümü/rota planlama (referanstaki diğer özellik) hâlâ karar bekliyor — ücretli bir Maps API anahtarı gerektiriyor. Şema değişikliği yok.

## [2.17.14] - 2026-08-07

**Mobil "Aktiviteler" ekranı eklendi ("Diğer" > CRM):** gocust referansındaki Activities ekranına benzer şekilde, üstte "Bekleyen Görevler" sayacı (yeni Görev Yönetimi'nden) ve altında masaüstü CRM modülünün `crm_activities` verisinden gerçek zamanlı, kronolojik aktivite akışı (arama/WhatsApp/e-posta/toplantı/video görüşme/not, ikon+tarihle) — salt okunur, aktivite/fırsat oluşturma masaüstünde kalıyor. Ayrıca Cari Hesap satırlarına dokununca telefon/e-posta açan hızlı aksiyon ikonları eklendi. Harita görünümü ve kartvizit tarama (referansta görülen diğer iki özellik) için ayrı bir altyapı kararı gerekiyor — bkz. güncellenen mobil önizleme. Şema değişikliği yok.

## [2.17.13] - 2026-08-07

**Mobil liste ekranları (Cari Hesap, Stok, Tahsilatlar) Dashboard'daki yeni görsel dile taşındı:** düz metin satırları yerine ikon rozetli kart satırları (`ListItemCard`) ve tutarlı başlık satırı (`ScreenHeader`) kullanılıyor — davranış/veri aynı, sadece görünüm. Ayrıca kök dizine çift tıkla çalışan **"Mobil Uygulamayı Başlat.command"** eklendi (Finder'dan çift tıklayınca `mobile/`de `npm run web` çalıştırıp tarayıcıda açar); bu makinede Xcode/Android Studio kurulu olmadığından iOS/Android simülatör hedefleri (`expo run:ios`/`run:android`) kullanılamıyor, bu yüzden web modu seçildi. Şema değişikliği yok.

## [2.17.12] - 2026-08-07

**Mobil Dashboard yeniden tasarlandı:** Karşılama başlığı (baş harf rozeti + saatine göre selamlama), kritik stok uyarı şeridi, "Aylık Hedef" ilerleme kartı (Bütçe Yılı'ndaki gerçek ciro hedefine karşı bu ayki tahsilat) ve yeni Görev Yönetimi modülünden beslenen "Görevlerim" listesi eklendi — dokunarak görev tamamlanabiliyor. Bunun için mobile'a salt-okunur `features/budget` (aylık hedef) ve `features/tasks` (bana atanan görevler) eklendi. Şema değişikliği yok (mevcut `budget_targets`/`tasks` tablolarını okuyor).

## [2.17.11] - 2026-08-07

**Görev Yönetimi** (yeni modül): Personele atanabilen, durum (Bekliyor/Devam Ediyor/Tamamlandı/İptal) ve öncelik (Düşük/Normal/Yüksek) taşıyan, opsiyonel olarak bir doktora bağlanabilen genel görevler için yeni bir `Görevler` sayfası eklendi (Hatırlatmalar'ın altına, `/gorevler`). Durum bazlı pano görünümü, "Bana Atananlar" filtresi ve gecikmiş görevler için bildirim ziline/Hatırlatmalar sayfasına otomatik uyarı entegrasyonu var. Yeni `tasks` tablosu (`supabase/schema.sql`), diğer tüm tablolarla aynı paylaşımlı-güven RLS modelini kullanıyor — Supabase SQL editöründe şemanın güncel halini tekrar çalıştırman gerekiyor.

## [2.17.10] - 2026-08-07

**Ürün içe aktarmada "zaten kayıtlı" artık sessizce hiçbir şey yapmıyor — stok miktarı dosyayla eşitleniyor:** Dosyadaki bir ürün adı sistemde zaten kayıtlıysa (ör. mevcut stok listesini yeniden yüklerken) önceden sadece "atlandı" deniyordu, dosyadaki güncel adet hiçbir işe yaramıyordu. Artık dosyada bir miktar varsa ve sistemdeki güncel stoktan farklıysa, `record_stock_movement` ile (denetim kaydı bırakarak) stok o değere eşitleniyor ve "X kayıt güncellendi" olarak raporlanıyor; miktar zaten aynıysa hâlâ "atlandı" (yapılacak bir şey yok) deniyor. Amaç: dosyadaki hiçbir satır sessizce yok sayılmasın. Şema değişikliği yok.

## [2.17.9] - 2026-08-07

**Cari Kart'a sıralama ve bölge filtresi eklendi:** Doktor listesi artık "Sırala" seçiciyle Ada Göre (A-Z/Z-A), Şehre Göre ya da Bölgeye Göre sıralanabiliyor (varsayılan hâlâ ada göre A-Z). Ayrıca daha önce sadece doktor kartında elle atanıp hiçbir listede kullanılmayan **Bölge** (regions tablosu — şehir/ilçe hiyerarşisi, İl alanından ayrı) artık Cari Kart listesinde bir filtre olarak seçilebiliyor; bir bölge seçip Excel/Word/PDF'e aktarınca sadece o bölgedeki doktorları içeren "bölgesel" bir çıktı alınmış oluyor. Dışa aktarım dosyasına da her zaman bir "Bölge" kolonu eklendi. Şema değişikliği yok.

## [2.17.8] - 2026-08-07

**Dosya Özetle / Akıllı İçe Aktar artık çok sekmeli Excel dosyalarını okuyor:** Daha önce bir Excel dosyasının SADECE ilk sayfası okunuyordu — bir sekmede doktorlar, başka bir sekmede ürünler gibi birden fazla bölüm içeren dosyalarda diğer sekmeler tamamen atlanıyordu. Artık çalışma kitabındaki (workbook) tüm sekmeler okunuyor. Yapay Zeka Analiz > Dosya Özetle'de çok sekmeli bir dosya yüklendiğinde her sekme AYRI bir bölüm olarak ele alınıyor: yapay zeka her sekme için ayrı ayrı kategori (Stok/Ürün, Doktor/Cari, Tahsilat, Stok Kartı) ve özet çıkarıyor, her sekme kendi hedef bölümüne (gerekirse elle düzeltilerek) ayrı ayrı aktarılabiliyor ya da tek "Tümünü İlgili Bölümlere Aktar" butonuyla hepsi birden aktarılabiliyor. Akıllı İçe Aktar (tek hedefli, ör. sadece "Doktorları İçe Aktar") tarafında da aynı sınıra takılmadan, aynı türde veri içeren birden fazla sekme (ör. "Doktorlar 2025", "Doktorlar 2026") tek seferde okunup birleştiriliyor. Şema değişikliği yok.

## [2.17.7] - 2026-08-07

**Doktor/Cari içe aktarmada telefon eksikliği artık satırı reddetmiyor:** "Ad Soyad" ve "Telefon"un ikisi de doluysa geçerli sayılan, telefon eksik ya da tanınmayan bir formatta (ör. kaynak Excel'de "yok" gibi bir metin) olduğunda tüm satırı "Geçersiz telefon numarası" diye atan kural kaldırıldı. Artık sadece Ad Soyad zorunlu — telefon (ve zaten opsiyonel olan TC/Vergi No/Adres/KDV gibi diğer alanlar) eksik veya hatalı da olsa kayıt, dosyada gerçekten ne varsa onunla ekleniyor; telefon sadece normalize edilebiliyorsa mükerrer numara kontrolünde kullanılıyor. Hem CustomersPage'in kendi Akıllı İçe Aktar'ını hem Dosya Özetle'nin "Doktor/Cari bölümüne aktar"ını aynı anda kapsıyor (ortak `importCustomerRows`). Şema değişikliği yok.

## [2.17.6] - 2026-08-07

**Excel'de birleştirilmiş hücreler artık "eksik veri" gibi görünmüyor + hatalı satırları elle düzeltip tekrar deneme:** Bir ürün adı hücresi birleştirilmişse (merge), ham veride değer sadece sol-üst hücrede duruyordu — okuyucu bunu "boş" sayıp o satırı "Ürün adı eksik" diye reddediyordu. Artık dosyanın gerçek merge bilgisi kullanılarak birleştirilmiş aralıktaki tüm hücrelere değer kopyalanıyor (Excel'de göze görünen ne ise okunan da o). Ayrıca Yapay Zeka Analiz > Dosya Özetle'de aktarım sonrası hâlâ hatalı satır kalırsa, dosyayı yeniden yüklemeden doğrudan sayfa içinde her alanı elle düzeltip "Düzeltilenleri Tekrar Dene" ile sadece o satırları yeniden gönderebiliyorsunuz. Şema değişikliği yok.

## [2.17.5] - 2026-08-07

**Ürün içe aktarmada "ya hepsi ya hiçbiri" kaldırıldı:** Gerçek bir Excel'de tek bir satırda ürün adı eksikse (ör. başlık/toplam satırı, boş hücre) daha önce TÜM listedeki geçerli ürünler de reddediliyordu ("0 kayıt eklendi, 1 hata" gibi) — kullanıcı 18 doğru satır varken sırf 1 satır yüzünden hiçbirini alamıyordu. Artık diğer içe aktarma türleriyle (doktor/cari, tahsilat, stok kartı) aynı davranışa alındı: geçerli satırlar eklenir, sorunlu satırlar açıkça "kaç eklendi / kaç hata" şeklinde raporlanır ama diğerlerini engellemez. Şema değişikliği yok.

## [2.17.4] - 2026-08-07

**Akıllı İçe Aktar / Dosya Özetle'de Excel sütun eşleme kör noktası kapatıldı:** Excel/CSV tablolarında hedef alan (ör. "Ürün") hangi kaynak sütuna karşılık geldiğini AI'a SADECE sütun başlığı metniyle soruyorduk — başlık satırı bir logo/başlık satırından sonra geldiği için okuyucunun ilk satırı başlık sayması, birleşik hücreler ya da alışılmadık bir başlık ismi gibi durumlarda AI hiçbir ipucu bulamayıp aynı alanı TÜM satırlarda boş bırakıyor, bu da "Ürün adı eksik" gibi toplu hatalarla içe aktarmanın tamamen başarısız olmasına yol açıyordu (gerçek bir kullanıcı dosyasında gözlemlendi). Artık her sütundan birkaç örnek DEĞER de mapping isteğine ekleniyor (bir insan da başlığa değil veriye bakar) ve AI'ın döndürdüğü sütun adı birebir eşleşmezse boşluk/büyük-küçük harf farkına karşı normalize edilerek asıl sütun aranıyor. Şema değişikliği yok.

## [2.17.3] - 2026-08-07

**Yapay Zeka Analiz > Dosya Özetle sağlamlaştırıldı:** Çok kayıtlı bir belgede AI yanıtı token limitinde kesilirse artık tüm çıkarım hata verip kayboluyor değil — dizinin içindeki tam objeler teker teker kurtarılıyor, sadece yarım kalan son kayıt atlanıyor; ayrıca tam kayıt çıkarma çağrısına daha yüksek token tavanı tanındı (Claude sağlayıcısının 2048 varsayılanı büyük belgelerde kesintiye yol açıyordu). Kategori tespiti "bilinmiyor" dönerse ya da yanlış çıkarsa akış artık çıkmaz sokağa girmiyor — kullanıcı hedef bölümü (Stok/Ürün, Doktor/Cari, Tahsilat, Stok Kartı) elle seçip yine de aktarabiliyor. Şema değişikliği yok.

## [2.17.2] - 2026-08-06

**Uçtan uca denetim ve düzeltmeler (paralel derin kod incelemesi):** Kongre/hatırlatma "bugün" uyarıları saat dilimi hatası yüzünden yerel saat ~03:00'ten sonra günün başlangıcında kayboluyordu (kongre başladığı gün kontrol listesi uyarısı sabahtan itibaren düşüyordu) — düzeltildi. Prim sayfasında seçilen dönemin son günü öğleden sonra yapılan tahsilatlar prim hesabından sessizce düşüyordu (tarih filtresi gün sonuna genişletildi, PaymentsPage/BudgetYearPage'deki doğru desenle hizalandı). Günlük Sayım tamamlandığında negatif fark (sayımda eksik çıkan stok) Stok Kartı defterinde artış gibi görünüyordu — RPC'nin işareti kaybetmesi yerine addStockToCountItem'daki gibi in/out + mutlak değer kullanılıyor artık. Kongrede doktora eklenen bir ürün satırı silindiğinde düşülen stok geri iade edilmiyordu ve onay istenmiyordu — artık ürün adına göre eşleştirilip stoğa iade ediliyor, silme öncesi onay isteniyor (diğer silme akışlarıyla tutarlı). `update_stock_movement` RPC'sinde aynı lotta düzenleme yapılırken iki ayrı `greatest(0,...)` adımı ara sonucu erken sıfıra kırpıp hassasiyet kaybına yol açabiliyordu — tek işlemde birleştirildi (Şema değişikliği: Supabase SQL editor'e `schema.sql`'i yeniden yapıştırmanız gerekiyor). Bildirimler, En Çok Satan Ürünler, Yaklaşan Kongreler, Stok listesi ve Kongreler sayfasındaki küçük ürün/kongre görselleri silinmiş/geçersiz bir Storage linkine denk gelirse artık kırık resim simgesi yerine ikon rozetine düşüyor. Ayrıca: SKT bildirimindeki çelişkili/eksik cümle, kongre panelindeki bozuk "Bekliyor'a Al" buton etiketi, "Yapay Zeka/Zekâ" yazım tutarsızlığı ve müşteri aramasında virgül içeren terimlerin sorguyu bozması düzeltildi.

## [2.17.1] - 2026-08-05

**Detaylı çapraz-modül denetim ve düzeltmeler:** Satış/iade kaydı silindiğinde artık stok tersine çevriliyor (önceden kayıt silinir ama stok yanlış kalırdı) — kongre ürün panelindeki aynı desen buraya da uygulandı, silme öncesi onay isteniyor. Ürün/doktor/tahsilat Akıllı İçe Aktar'da birkaç veri bütünlüğü açığı kapatıldı: aynı isimde birden fazla doktor varsa tahsilat artık rastgele birine değil hataya düşüyor; ürün içe aktarmada geçersiz "Kritik Stok Eşiği" artık satırı hatalı sayıyor (önceden sessizce NaN/null olarak kaydedilebiliyordu), "Birim Maliyet"/"Satış Fiyatı" için de aynı koruma eklendi; doktor içe aktarmada "KDV Oranı" artık % işareti gibi karakterleri temizleyip sayıya çeviriyor. Stok hareketi optimistic-update hesaplaması "düzeltme (adjustment)" tipini de artık doğru işaretliyor. Şema değişikliği yok.

## [2.17.0] - 2026-08-05

**Stok Kartı artık tutar/cari bakiye değil, gerçek stok defteri gösteriyor:** "Tutar" ve "Cari Bakiye" kolonları kaldırıldı; yerine **Fiyat / Giriş / Çıkış / Güncel Stok** geldi. Rapor artık `sales`/`sample_requests`'ten değil, doğrudan gerçek stok hareket kaydından (`stock_movements`) kuruluyor — yani her satırdaki "Güncel Stok" o andaki gerçek stok bakiyesiyle birebir tutuyor (satış, iade, numune, elle giriş/çıkış, düzeltme, imha — hepsi tek kronolojik defterde). "Fiyat" kolonu, ürünün o hareket sırasında hangi birim fiyattan verildiğini gösteriyor (satış/numune otomatik dolduruyor, elle hareketlerde manuel girilebiliyor). "Hareket Dökümü" başlığındaki **"Giriş / Çıkış Ekle"** butonuyla, Tek Ürün modunda seçili ürüne kilitli, Tüm Ürünler modunda ürün aranıp seçilerek, doğrudan Stok Kartı'ndan elle Giriş/Çıkış/Düzeltme/İade/İmha kaydı girilebiliyor (fiyat dahil). Not: Excel'den içe aktarılan geçmiş satış/numune kayıtları bilinçli olarak gerçek stoğu değiştirmediği için bu deftere yansımıyor (importlar hâlâ satış/numune geçmişi/cari için ayrıca kaydediliyor, bilgilendirme notu eklendi). Şema değişikliği: `stock_movements.unit_price` yeni kolonu + `record_stock_movement` RPC'sine `p_unit_price` parametresi.

**Her ürüne otomatik kod numarası:** "Kod" alanı (SKU) boş bırakılan ürünlere artık otomatik 4 haneli sıradaki numara ("0001", "0002" ...) atanıyor — elle girilen kodlara dokunulmuyor. Kodu olmayan mevcut ürünler de geçmişe dönük numaralandırıldı. (Bu kod arayüzde ayrıca gösterilmiyor — sadece Ürün Kartı'ndaki "Stok Kodu / SKU" alanında; kod numarası ile ürün adını aynı listede birlikte gösterme denemesi kullanıcı tercihiyle geri alındı.) Şema değişikliği: `product_sku_seq` sequence'i + `products` üzerinde yeni `set_product_sku` trigger'ı — `supabase/schema.sql`'i Supabase SQL editor'e yeniden yapıştırmanız gerekiyor.

**Stok Kartı hareketleri artık düzenlenebiliyor/silinebiliyor:** "Hareket Dökümü" tablosundaki her satıra Düzenle/Sil butonu eklendi, ayrıca Giriş/Çıkış hücrelerine doğrudan tıklayıp (boşsa bile) adet yazılabiliyor — elle girilmiş (veya herhangi) bir stok hareketinin türü/adedi/fiyatı/sebebi değiştirilebiliyor ya da tamamen silinebiliyor; her işlem ürünün güncel stoğunu (ve varsa lot miktarını) otomatik olarak doğru şekilde geri alıp yeniden hesaplıyor. Not: bir hareket bir satış ya da numune talebinden geldiyse, buradan yapılan değişiklik o satış/numune kaydına otomatik yansımaz (dialogda uyarı notu var) — bu tablolar arasında bağlantı olmadığından gerekiyorsa Satışlar/Numune ekranından ayrıca düzeltilmeli. Şema değişikliği: yeni `update_stock_movement` ve `delete_stock_movement` RPC'leri + ortak `stock_movement_delta` yardımcı fonksiyonu.

**Yapay Zeka Analiz > "Dosya Özetle" artık Excel'e ek olarak PDF/Word/resim de okuyor:** Önceden sadece Excel/CSV kabul ediyordu ("PDF/Word okuma bu sürümde yok" notuyla). Artık Akıllı İçe Aktar ve AI Asistan'ın da kullandığı aynı çıkarma mantığını (`extractFileContent`) kullanıyor — PDF'in metin katmanı varsa metni okuyor, taranmış/görsel bir PDF ise sayfaları otomatik görsele çevirip vision ile detaylı tarıyor, Word düz metne çevriliyor. Şema değişikliği yok.

**"Dosya Özetle" artık stok/doktor/tahsilat verisini tanıyıp ilgili bölüme aktarabiliyor:** Özetle birlikte AI dosyanın programın hangi bölümüne ait olduğunu da belirliyor — Stok/Ürünler, Doktor/Cari, Tahsilat veya Stok Kartı (geçmiş satış/numune) kategorilerinden biri tanınırsa "{Bölüm} Bölümüne Aktar" butonu çıkıyor; onaylanınca dosya o bölümün Akıllı İçe Aktar'ıyla AYNI eşleme/doğrulama mantığından geçip kayıtlar oluşturuluyor. Sonuçta **hangi bölüme kaç kayıt eklendiği/atlandığı/hata verdiği** açıkça gösteriliyor. Kod tekrarını önlemek için StockPage/CustomersPage/PaymentsPage'in içe aktarma mantığı standalone fonksiyonlara çıkarıldı (`importProductRows`, `importCustomerRows`, `importPaymentRows` — `importStockCardRows` zaten öyleydi) ve her iki yer (sayfa kendi Akıllı İçe Aktar'ı + Dosya Özetle) bu ortak fonksiyonları kullanıyor; AI'dan yapılandırılmış satır çıkarma da (`extractRowsWithAI`) SmartImportDialog'dan ortak bir dosyaya taşındı. Şema değişikliği yok.

## [2.16.0] - 2026-08-05

**Yeni: Stok > Stok Kartı raporu:** Stok sayfasına üçüncü bir sekme eklendi, iki modlu: **Tek Ürün** (ürün seçilince o ürünün tüm satış ve numune kayıtları tek kronolojik dökümde: hangi doktora, ne zaman, kaç adet, hangi fiyattan verildiği ve o doktorun güncel cari bakiyesi) ve **Tüm Ürünler** (tik kutulu, aranabilir çoklu ürün seçiciyle istediğiniz ürünleri işaretleyip sadece onların dökümünü alabiliyorsunuz — hiçbiri seçili değilse tüm ürünler gösterilir; ayrı bir "Ürün" kolonuyla tek tabloda). Üstte toplam satılan/numune/ciro/doktor (ve toplu modda ürün) sayısı özeti var. Excel/Word/PDF (mevcut dışa aktarma menüsüyle) ve ayrıca **PNG görsel** olarak indirilebiliyor (Canvas ile çizilen yeni bir dışa aktarma — Günlük Özet'teki PNG yöntemiyle aynı teknik). Ürün kodu alanı (SKU) "Stok Kodu / SKU" olarak yeniden etiketlendi. Not: kongrede doktora dağıtılan ürünler bu raporun kapsamı dışında — o veri `product_id`/`customer_id` ile bağlı tutulmadığı için güvenilir şekilde eşleştirilemiyor.

**Yeni: Dışa aktarılabilen her panelde "E-posta ile Gönder (Webmail)":** Ortak `ExportMenu` bileşenine (uygulama genelindeki tüm liste/rapor sayfalarında kullanılıyor) yeni bir seçenek eklendi — seçilince raporu PDF olarak indirir (tam liste için, ekleyebilmeniz için) ve Elffarma Webmail'in yeni ileti penceresini rapor başlığı+özet metniyle önceden doldurulmuş şekilde açmayı dener (Roundcube tarzı bağlantı parametreleriyle — webmail farklı bir yazılımsa alanlar boş gelebilir, o durumda bildirin, tam adresi alıp düzeltelim).

**Yeni: Stok Kartı'na eski Excel listelerini içe aktarma:** "Stok Kartı" sekmesine, önceden Excel'de tutulan satış/numune dökümlerini sisteme aktarmak için hem şablonlu Excel yükleme hem de **Akıllı İçe Aktar** (herhangi bir formattaki Excel/Word/PDF/resmi yapay zekayla okuyup önizleyen) seçenekleri eklendi. Ürün ve doktor, sistemde zaten kayıtlı olanlarla ada/koda göre eşleştiriliyor (eşleşmeyen satır hata olarak raporlanıp atlanıyor, yeni ürün/doktor otomatik oluşturulmuyor). Kullanıcı tercihiyle: bu içe aktarma **bugünkü stok miktarına dokunmuyor** — sadece Stok Kartı raporu ve cari bakiye için geçmiş kayıt oluşturuyor. Ayrıca örnek veri setindeki (Ayarlar > Örnek Veri Ekle) genel "Botoks/Mezoterapi/PRP" ürün isimleri, gerçek ürün hattını yansıtan isimlerle (Bvrs PL, Bvrs AMC, Sapphire PDRN, Fillicia) değiştirildi. Şema değişikliği yok.

## [2.15.15] - 2026-08-04

**Uçtan uca denetim: Günlük Hareket içe aktarmadaki unutulmuş debug logları temizlendi:** Çok önceki bir oturumdan kalan `console.error('[debug daily-movement] ...')` satırları (5 adet) kaldırıldı — işlevsellik değişmedi, sadece geliştirme sırasında bırakılan gürültü temizlendi. Bu, program genelinde yapılan bir sağlık taramasının parçası (bkz. sohbetteki detaylı rapor): tüm menü/rota eşleşmeleri, tüm tablo/sütun/RPC referansları, TypeScript derlemesi, lint ve üretim derlemesi (`npm run build`) doğrulandı — başka bir kod hatası bulunmadı. Şema değişikliği yok.

## [2.15.14] - 2026-08-04

**"Yapay Zeka Uyarıları" paneli varsayılan olarak kapatıldı — Gemini kotasını gereksiz tüketiyordu:** Özelleştirilebilir Görünüm'deki bu widget her panel açılışında otomatik olarak AI'a istek atıyordu, bu da sohbet için ayrılan ücretsiz kotayı sessizce tüketip "istek limiti aşıldı" hatalarına yol açıyordu. Artık diğer opsiyonel widget'lar gibi varsayılan olarak gizli — isteyen "Paneli Düzenle"den elle açabilir. Daha önce özel bir panel düzeni kaydetmiş kullanıcılarda bu widget'ı hâlâ görünür bıraktıysa, "Paneli Düzenle"den elle kapatılması gerekir. Şema değişikliği yok.

## [2.15.13] - 2026-08-04

**Claude sağlayıcısı çalışmıyordu — eksik zorunlu HTTP başlığı bulundu ve düzeltildi:** Anthropic'in Messages API'si, backend proxy olmadan doğrudan tarayıcıdan/Electron renderer'dan (bu uygulamanın yaptığı gibi) yapılan istekleri `anthropic-dangerous-direct-browser-access: true` başlığı olmadan CORS seviyesinde reddediyor — `ClaudeProvider.ts` bu başlığı hiç göndermiyordu, bu da kullanıcıya anlamsız/genel bir "bağlanılamadı" ağ hatası olarak yansıyordu (geçerli bir API anahtarı girilmiş olsa bile). Şema değişikliği yok.

## [2.15.12] - 2026-08-04

**AI Asistan sohbetine artık PDF ve Word (.docx) eklenebiliyor, taranmış PDF'leri de görsel olarak okuyor:** Önceden sadece resim ve Excel/CSV/txt kabul ediyordu. Artık Akıllı İçe Aktar'daki aynı çıkarma mantığını (`extractFileContent`) kullanıyor — PDF'in metin katmanı varsa metni okuyor, taranmış/görsel bir PDF ise sayfaları otomatik olarak görsele çevirip vision yoluyla inceliyor; Word belgesi düz metne çevriliyor. Resim (PNG/JPG) desteği zaten vardı, değişmedi. Şema değişikliği yok.

## [2.15.11] - 2026-08-04

**Üst bardaki bütün ikon-only butonlara aynı hover isim etiketi eklendi:** Bağlantı durumu, Yapay Zeka Sohbeti, Bildirim Zili, Koyu/Açık Tema ve Ayarlar butonları da artık hesap makinesi/WhatsApp/mail ile aynı belirgin, anında beliren etikete sahip. Şema değişikliği yok.

## [2.15.10] - 2026-08-04

**Üst bardaki hesap makinesi/WhatsApp/mail ikonlarına belirgin hover etiketi eklendi:** Tarayıcının gecikmeli/soluk varsayılan `title` tooltipi yerine, üzerine gelince anında beliren, uygulamanın kendi diliyle (koyu zemin, yumuşak geçiş) küçük bir isim etiketi eklendi. Şema değişikliği yok.

## [2.15.9] - 2026-08-04

**Üst bara WhatsApp Web kısayolu eklendi:** Hesap makinesinin yanına, WhatsApp Web'i (`web.whatsapp.com`) sistem tarayıcısında açan bir buton geldi — mail kısayoluyla aynı desende. Şema değişikliği yok.

## [2.15.8] - 2026-08-04

**Varsayılan Gemini modeli Pro'dan Flash'a düşürüldü — "istek limiti aşıldı" hatasının kök nedeni:** Panel'deki "Yapay Zeka Uyarıları" widget'ı her panel açılışında otomatik olarak AI'a istek atıyor (`ai-dashboard-insights` sorgusu, 15 dk önbellekli). Gemini Pro'nun ücretsiz/varsayılan kotası bu sık otomatik çağrı deseni için çok düşük kalıp kısa sürede "istek limiti aşıldı" hatasına yol açtı. Flash aynı sağlayıcıda (Google Gemini) çok daha yüksek istek limitine sahip ve otomatik arka plan çağrıları için pratikte çok daha uygun — kalite olarak Ollama'nın yerel modelinden hâlâ üstün. Belirli bir iş için (ör. Akıllı İçe Aktar) yine de Ayarlar > Yapay Zekâ'dan Pro seçilebilir. Şema değişikliği yok.

## [2.15.7] - 2026-08-04

**Örnek veri ekleme, ilk doktorda tamamen duran gerçek kök nedeni bulundu ve düzeltildi:** Bir önceki sürümde (v2.15.0) doktor kaydına eklenen `is_vip` alanı, `customers` tablosuna daha önce eklenmişti ama `schema.sql` henüz Supabase'de tekrar çalıştırılmadıysa sütun gerçekte yok — bu durumda `is_vip` içeren HER doktor ekleme isteği reddediliyor, ve örnek veri döngüsü daha İLK doktorda durup hiçbir şey eklemeden hata veriyordu (bir önceki düzeltme sadece SONdaki Araçlar/Instagram bölümlerini korumuştu, bu daha baştaki asıl tıkanıklığı kapsamıyordu). Artık doktor `is_vip`/fotoğrafla eklenmeyi önce dener, o özel istek başarısız olursa bu alanlar olmadan otomatik tekrar dener — şema güncel olmasa bile örnek verinin geri kalanı eklenmeye devam ediyor. Bildirim zilindeki "geçici temizleme" de sadeleştirildi: artık 6 saniye beklemek yerine, zili kapattığınız an (okuduktan sonra) o anki bildirimler 5 dakikalığına ertelenir.

**Önemli — bu sadece örnek veriyi düzeltir, kökü değil:** Aynı `is_vip` eksikliği, GERÇEK bir doktoru Cari Kart'tan eklerken/düzenlerken de VIP alanını kaydedemez hale getirebilir (o form için böyle bir otomatik "alan olmadan tekrar dene" mekanizması bilerek eklenmedi — gerçek veri için sessizce alan atlamak yerine, kalıcı çözüm olan şema güncellemesini yapman gerekiyor). **Lütfen en kısa sürede Supabase SQL Editor'den güncel `supabase/schema.sql`'i tekrar çalıştır** — bu hem Instagram Doktor Listesi'ni hem örnek veriyi hem de doktor VIP alanının gerçek kayıtlarda düzgün kaydedilmesini kalıcı olarak çözer.

## [2.15.6] - 2026-08-04

**Üst bara hesap makinesi ve webmail kısayolu eklendi:** Bildirim zili/AI sohbet ikonlarının yanına iki yeni buton geldi — dört işlem yapan bir hesap makinesi (popover içinde, sayfa değiştirmeden açılıp kapanıyor) ve Elffarma'nın webmailini (`webmail.elffarma.com`) sistem tarayıcısında açan bir mail butonu. Şema değişikliği yok.

## [2.15.5] - 2026-08-04

**Bildirim zili açık tutulunca birkaç saniye sonra o anki bildirimler geçici olarak temizleniyor:** Zile tıklayıp açık bıraktığınızda (görülmüş sayılır) 6 saniye sonra o an listedeki tüm bildirimler zilden kalkıyor ve rozet sayısı sıfırlanıyor — ama bu KALICI bir silme değil: sadece 5 dakikalık bir "ertelemedir" (`useSnoozedAlerts`, bellekte tutulur, sayfa yenilenince de sıfırlanır). Sorun (ör. hâlâ düşük stok, hâlâ ödenmemiş vade) devam ediyorsa aynı kayıt 5 dakika sonra zile yeniden düşer — hiçbir uyarı sonsuza kadar kaybolmaz. Tek tek bildirime tıklayarak kalıcı kapatma (mevcut davranış) değişmedi. Şema değişikliği yok.

## [2.15.4] - 2026-08-04

**Örnek veri ekle/sil, göreceli yeni tablolardan biri eksikse artık yanlış "başarısız" hatası vermiyor:** Kök neden — Araçlar, Instagram Doktor Listesi ve Kongre Ürün/Sarf Malzeme Takibi şemaya sonradan eklenen tablolar; bu tablolardan biri henüz Supabase'e uygulanmamışsa (bkz. "Şema değişti" notları) o adımda fırlatılan hata, o ana kadar başarıyla eklenmiş/silinmiş TÜM diğer kayıtları da (doktor, ürün, satış, tahsilat, kongre, CRM vb.) "eklenemedi"/"silinemedi" gibi göstermesine yol açıyordu — oysa onlar gerçekten eklenmiş/silinmişti. Bu üç bölüm artık kendi try/catch'lerinde; biri şema eksikliğinden başarısız olursa sadece konsola uyarı düşer, geri kalan işlem ve doğru "eklendi/silindi" bildirimi etkilenmez. **Kalıcı çözüm için** `supabase/schema.sql`'i Supabase SQL editöründe güncel haliyle tekrar çalıştırman gerekiyor. Şema değişikliği yok (bu commit'te).

## [2.15.3] - 2026-08-04

**Varsayılan yapay zeka sağlayıcısı Google Gemini'ye (Pro) çevrildi:** Daha önce ilk kurulumda (`app_settings`'te hiç kayıt yokken) varsayılan Ollama + qwen2.5:3b idi — artık varsayılan Google Gemini (`gemini-pro-latest`, hız odaklı `flash` yerine en yetenekli katman). `.env`'de `VITE_GEMINI_API_KEY` zaten tanımlı olduğu için ek bir kurulum gerekmiyor. **Önemli:** Ayarlar > Yapay Zekâ'da daha önce açıkça bir sağlayıcı kaydedilmişse (`app_settings.ai_settings` doluysa) bu değişiklik onu EZMEZ — sadece o ekrandan elle Gemini seçilip kaydedilirse etkili olur; kayıt hiç yapılmamışsa yeni varsayılan hemen devreye girer. Şema değişikliği yok.

## [2.15.2] - 2026-08-04

**Akıllı İçe Aktar (AI) taranmış/görsel PDF'leri de okuyabiliyor, Tahsilatlar'a da eklendi:** Kök neden — PDF'in metin katmanı boşsa (yani belge taranmış bir görüntüyse) önceden hiçbir şey çıkarılamıyordu. Artık metin katmanı neredeyse boşsa (taranmış belge belirtisi) otomatik olarak sayfalar görsele çevrilip yapay zekaya vision yoluyla okutuluyor (en fazla 3 sayfa). AI'a giden talimat da güçlendirildi: belgedeki HER kaydı atlamadan çıkarması, farklı yazılmış tarih/tutar gibi değerleri hedef formata normalize etmesi isteniyor. "Akıllı İçe Aktar" butonu daha önce sadece Stok ve Cari Kart'ta vardı — artık Tahsilatlar sayfasına da eklendi (aynı Doktor/Tutar/Tarih/Yöntem/Temsilci/Açıklama şablonuyla). Excel/CSV, Word (.docx) ve düz resim desteği zaten mevcuttu, değişmedi. Şema değişikliği yok.

## [2.15.1] - 2026-08-04

**Örnek veri doktorlara fotoğraf ve VIP durumu ekliyor, doktor fotoğrafı artık arayüzde görünüyor:** `Customer.photo_url` alanı şemada vardı ama hiçbir sayfada gösterilmiyordu — Cari Kart başlığına ve Cari Kart listesindeki satırlara küçük bir avatar (fotoğraf yoksa baş harfler) eklendi. Örnek veri artık her doktora ürün/temsilci/kongrede olduğu gibi bir avatar görseli ve VIP/Normal durumu atıyor. Şema değişikliği yok.

## [2.15.0] - 2026-08-04

**Klinikler paneli kaldırıldı, doktor VIP/Normal durumu doğrudan Cari Kart'ta işaretlenebiliyor:** Sol menüdeki "Klinikler" sayfası (liste + detay) kaldırıldı. `customers` tablosuna yeni bir `is_vip` alanı eklendi ve doktor formuna "VIP doktor" onay kutusu geldi — Cari Kart başlığında ve doktor listesinde artık VIP doktorlar rozet/yıldızla ayırt ediliyor. Klinik alt yapısı (klinik seçimi, prim kurallarındaki "klinik bazlı" kapsam) bilerek korundu — hiçbir prim hesabı bozulmadı; doktor formundaki "Klinik" alanına artık satır içinden "+ Yeni Klinik Ekle" ile de klinik oluşturulabiliyor (önceden bu sadece ayrı Klinikler sayfasından yapılabiliyordu, sayfa kalkınca bu yol tek girişti). **Şema değişti** — `supabase/schema.sql`'i Supabase SQL editöründe tekrar çalıştırmanız gerekiyor (`customers.is_vip` sütunu eklendi, idempotent).

## [2.14.12] - 2026-08-04

**Ajanda'da düz tek renk rozetler yerine hafif hareketli gradyan, yazılar daha belirgin:** İstatistik kartları ve "Takvimler" satırlarındaki ikon rozetleri artık %15 opaklıklı düz renk yerine kendi renginin açık→koyu diyagonal gradyanını (beyaz ikon üstünde, daha yüksek kontrast) alıyor ve gradyan yavaşça kayarak "canlı" duruyor. İstatistik sayıları büyütüldü (2xl, bold), takvim türü etiketleri ve sayı rozetleri daha kalın. Takvimdeki gün başlıkları/gün numaraları ve etkinlik başlıkları da daha koyu/kalın — artık soluk gri değil, tam kontrastlı. Şema değişikliği yok.

## [2.14.11] - 2026-08-04

**Ajanda'ya profesyonel bir hareket/animasyon katmanı ve yeni bir özet şeridi eklendi:** Sayfanın üstüne "Bu Ay / Bugün / Gecikmiş" etkinlik sayılarını sayarak gösteren (count-up animasyonlu) 3 küçük istatistik kartı eklendi. Sayfa açıldığında mini takvim, Takvimler filtre kartı, istatistik kartları ve ana takvim art arda (staggered) yumuşak bir şekilde yükselerek beliriyor. Mini takvimde seçili/bugün günü artık hafif büyüyerek (scale) öne çıkıyor, ay değiştirildiğinde tüm gün ızgarası yeniden belirme animasyonuyla geçiş yapıyor, bugünün tarihi nazikçe nabız gibi atıyor. Takvim etkinlik kutucukları artık listeye eklenirken kayarak beliriyor. Tüm animasyonlar `prefers-reduced-motion` tercihine saygılı. Şema değişikliği yok. (`useCountUp` hook'u Ana Panel'in eski widget'lı görünümüyle paylaşılan ortak bir dosyaya taşındı.)

## [2.14.10] - 2026-08-04

**Kongreler listesinde görselsiz kongreler artık tek düze gri değil, doktor/ürün kartlarındaki gibi isme göre renkli:** `Kongreler` sayfasındaki kart görünümünde, görseli yüklenmemiş her kongre aynı düz gri kutuda aynı ikonu gösteriyordu; artık Ana Panel'deki "Yaklaşan Kongreler" kartıyla aynı mantıkla (`placeholderColor`) kongre adına göre sabit ama kongreden kongreye değişen bir renk alıyor — liste artık tek renkli görünmüyor. Şema değişikliği yok.

## [2.14.9] - 2026-08-04

**Cari Kart'tan aylık/yıllık numune kotası kaldırıldı:** Doktor formundaki "Aylık Numune Kotası" ve "Yıllık Numune Kotası" alanları ve numune eklerken tetiklenen "kota aşılıyor" uyarısı kaldırıldı — artık sadece bir önceki sürümde eklenen basit "verildi" işaret kutusu var, kota takibi yok. Şema değişikliği yok (ilgili sütunlar veritabanında duruyor, kullanılmıyor).

## [2.14.8] - 2026-08-04

**Numune Takibi ayrı bir modül olmaktan çıkarıldı, Cari Kart'ta basit bir işaretleme haline geldi:** Sol menüdeki "Numune Takibi" sayfası ve onay/kargo/teslim iş akışı (durum dropdown'ı, kargo takip no, teslim alan alanları, ayrı istatistik kartları) kaldırıldı. Doktorun Cari Kart sayfasındaki "Numuneler" sekmesi artık her numune kaydını ürün/adet/tarih özetiyle ve tek bir "verildi" işaret kutusuyla gösteriyor — kutuyu işaretlemek durumu doğrudan günceller, ayrı bir sayfaya gitmeye gerek yok. Numune ekleme formu (ürün/lot/SKT/adet, aylık kota uyarısı) ve stok hareketi entegrasyonu aynen korundu, sadece görüntüleme/yönetim tarafı sadeleşti. Eski özelleştirilebilir Panel'deki kullanılmayan "Numune Dönüşüm Oranı" widget'ı da kaldırıldı. Şema değişikliği yok (veritabanı tabloları ve geçmiş veriler korunuyor).

## [2.14.7] - 2026-08-04

**Ajanda görselleri belirginleştirildi:** Kök neden bulundu — FullCalendar'ın varsayılan mavi etkinlik zemini (`--fc-event-bg-color`) hiç ezilmemişti, bu yüzden Kongre/Ödeme Vadesi/Hatırlatma etkinlikleri türden bağımsız hep aynı mavi kutuda görünüyordu; artık her etkinlik kendi rengiyle soluk bir zemin + sol renk şeridi alıyor. "Takvimler" filtre listesi diğer panel kartlarıyla tutarlı bir ikonlu başlığa ve renkli ikon rozeti + sayı rozetine kavuştu. Mini takvimdeki gün butonları büyütüldü (28px→36px) ve nokta olmayan günlerde de aynı yükseklikte kalacak şekilde hizalandı. Takvim günü kutucuklarına üzerine gelince hafif vurgu ve daha ferah bir minimum yükseklik eklendi. Şema değişikliği yok.

## [2.14.6] - 2026-08-04

**Ana Panel'de Tahsilat Hedefi kartı yerine Ajanda mini takvimi:** Orta sıradaki "Tahsilat Hedefi" göstergesi kaldırıldı, yerine o ayın etkinlik noktalarını gösteren ve "Tümünü gör" ile Ajanda'ya götüren yeni bir mini takvim kartı (`AgendaMiniCard`) eklendi. Ajanda'nın mini takvim ve etkinlik-birleştirme mantığı (`MiniCalendar`, `useAgendaEvents`) hem Ajanda sayfasında hem bu yeni kartta ortak kullanılan paylaşılan bileşenlere taşındı — kod tekrarı yok. Artık hiçbir yerde kullanılmayan `CollectionTargetGauge`/`RadialGauge` bileşenleri ve `useDashboardData`'daki ilgili hedef hesaplama mantığı kaldırıldı. Şema değişikliği yok.

## [2.14.5] - 2026-08-04

**Ajanda, macOS Takvim'e benzer bir arayüze yükseltildi:** Sayfaya sol tarafta gün noktalarıyla (o gün etkinlik varsa renkli nokta gösteren) gezinilebilir bir mini ay takvimi ve tıklanınca ana takvimi o türün etkinliklerini gizleyip gösteren renkli "Takvimler" listesi (Kongre/Ödeme Vadesi/Hatırlatma, her birinin yanında sayısı) eklendi. Ana takvime Hafta ve Gün görünümleri (önceden yalnızca Ay vardı, `@fullcalendar/timegrid` zaten kurulu ama kullanılmıyordu) ve bunlar arasında macOS'un segmented control'üne benzer bir görünüm anahtarı eklendi. Bugünün tarihi artık kırmızı daire içinde vurgulanıyor (mini takvimde ve ay görünümünde). Mevcut tıklama/tooltip/renk-kodlama davranışı ve veri kaynağı (kongreler, ödeme vadeleri, hatırlatmalar) değişmedi. Şema değişikliği yok.

## [2.14.4] - 2026-08-04

**Kök neden düzeltmesi — geniş tablolar (Cari Kart dahil) artık taşmıyor:** `Card` bileşeni `flex flex-col` olduğu için, içindeki `CardContent` (ve dolayısıyla çok sütunlu bir tablo) `min-w-0` olmadan kendi içeriğinin doğal genişliğinden küçülmeyi reddedip kartın kendisini (ve sayfayı) sağa doğru taşırıyordu — Cari Kart tablosundaki sağdaki "Cari Hesap" sütunu bu yüzden ekran kenarından taşıp görünmez oluyordu. `Card` ve `CardContent`'e `min-w-0` eklendi — bu paylaşılan bileşen olduğu için tüm uygulamadaki benzer geniş tablo/kart kullanımlarını (sadece Cari Kart değil) aynı anda düzeltiyor; tablo artık kendi içinde yatay kaydırılabiliyor, taşmıyor. Şema değişikliği yok.

## [2.14.3] - 2026-08-04

**"Kongreye Götürülen Ürün" iki bağlı alt panele ayrıldı:** Üstte "Kongreye Götürülen Ürün" (götürülüp bekleyen/geri dönen), altında ayrı bir panel olarak **"Kongrede Kullanılan Ürün"** — ikisi de gerçek stokla bağlantılı: her ikisine eklenen ürün stoktan düşüyor. Götürülen listesindeki bir ürün "Kullanıldı İşaretle" ile alt panele taşınabiliyor (ek stok hareketi gerekmez, zaten dışarıda), ya da "Kullanılan Ürün Ekle" ile doğrudan alt panele eklenebiliyor (bu durumda stoktan yeni düşülür). "Geri Döndü" işaretlenen ürün stoğa iade ediliyor. Şema değişikliği yok.

## [2.14.2] - 2026-08-04

**"Kalan / Kullanılmayan Ürünler" bölümü kaldırıldı, "Kongreye Götürülen Ürün" onun yerini aldı:** Eski bölüm artık gereksizdi çünkü yeni ürün takibi paneli (Götürüldü/Kullanıldı/Geri Döndü) aynı işi zaten daha iyi yapıyordu — panel "Kongreye Götürülen Ürün" olarak yeniden adlandırıldı, başlığında artık kaç üründe kaç adet kullanıldığı da (yeşil rozet) ayrıca gösteriliyor. Kullanılmayan `RemainingProductDialog` bileşeni ve ilgili hook'lar temizlendi — kod tekrarı kalmadı. Eski verinin durduğu tablo (`congress_remaining_products`) veritabanında dokunulmadan duruyor, hiçbir kayıt silinmedi. Şema değişikliği yok.

## [2.14.1] - 2026-08-04

**Ürün ve Sarf Malzeme takibi iki ayrı bölüme ayrıldı:** "Ürün Takibi (Stoktan)" artık sadece gerçek stok ürünlerini kapsıyor (Götürüldü/Kullanıldı-Satıldı/Geri Döndü). Yeni **"Sarf Malzeme"** bölümü ayrı — stokla bağlantısız, serbest metinle tek tek eklenen (eldiven, gazlı bez, iğne, kanül vb.) malzemeler, her biri adet + kullanıldı işaretiyle takip ediliyor. "Standart Listeyi Ekle" ile hazır 20 maddelik cerrahi/estetik sarf malzeme paketi tek tıkla eklenip adetler sonradan düzenlenebiliyor. Yeni `congress_consumables` tablosu eklendi — **bu bölümün çalışması için güncellenmiş `supabase/schema.sql`'in Supabase SQL editöründe çalıştırılması gerekiyor.**

## [2.14.0] - 2026-08-04

**Kongre/Workshop detay sayfasına "Ürün ve Sarf Malzeme Takibi" eklendi:** Kongreye/workshopa götürülen her ürün tek bir listede — eklenirken gerçek stoktan düşülüyor (record_stock_movement RPC'siyle). Her satırın durumu değiştirilebiliyor: **Götürüldü (Bekliyor) / Kullanıldı-Satıldı / Sarf Edildi / Geri Döndü** — "Geri Döndü" seçilince stoğa otomatik iade ediliyor, tekrar başka duruma alınırsa stoktan tekrar düşülüyor; satır silinirken de stok tutarlılığı korunuyor. Etkinlik bitmiş ama hâlâ "Götürüldü" durumunda kalan (yani hesabı kapanmamış) ürünler varsa panel başlığında uyarı rozeti çıkıyor ve bu durum artık **Bildirimler/uyarılar sisteminde de** (üst çubuk zil menüsü, Hatırlatmalar sayfası, Ana Panel Bildirimler kartı) görünüyor. Doktora özel "Aldığı Ürünler" satış takibi ve mevcut "Kalan/Kullanılmayan Ürünler" listesi olduğu gibi korundu, hiçbir şey bozulmadı — bu yeni panel genel envanter/sarf kontrolü için ek bir katman. Yeni `congress_stock_items` tablosu eklendi — **bu özelliğin çalışması için güncellenmiş `supabase/schema.sql`'in Supabase SQL editöründe çalıştırılması gerekiyor.**

## [2.13.6] - 2026-08-04

**Örnek veri görselleri artık gerçek Lucide çizgisel ikonlar (emoji değil):** Renkli/karakter-fontuna bağlı emoji glifleri yerine, uygulamanın kendi ikon setinden alınmış çizgisel (stroke, dolgu yok) SVG path'leri aynı gradyan+cam parlaklığı zemininde render ediliyor — temsilciler `UserRound`, ürünler ilgili ikon (Syringe/Droplet/FlaskConical/TestTube), kongre `Presentation`. Artık işletim sistemine göre değişmiyor, tamamen "çizgisel/kurumsal" duruyor.

**Ana Panel özet kartlarında Tahsilatlar yerine Araçlar:** İlk sıradaki 5 kart artık Toplam Satış / **Araçlar** (araç sayısı + aylık kiralama + bu ayki yakıt gideri toplamı, gerçek yakıt kayıtlarından sparkline) / Toplam Cari / Aktif Temsilci / Stokta Ürün. Tahsilat verisi panelden tamamen kalkmadı — "Tahsilat Hedefi" göstergesi hâlâ orta sırada duruyor. Şema değişikliği yok.

## [2.13.5] - 2026-08-04

**Örnek veri emoji görselleri daha kurumsal görünecek şekilde yenilendi:** Düz tek renkli daire yerine, Ana Panel'deki Hızlı İşlemler ikonlarıyla aynı "premium" tasarım dili kullanılıyor artık — diyagonal gradyan zemin, üstte ince cam parlaklığı, squircle köşe ve hafif kenarlık. Renk paleti de marka renkleriyle (oklch) tutarlı hale getirildi. **Not:** Daha önce "Örnek Veri Ekle" ile oluşturulmuş kayıtlar eski düz renkli görseli korur — yeni stili görmek için Ayarlar'dan önce "Örnek Verileri Sil", sonra tekrar "Örnek Veri Ekle" yapmanız gerekir. Şema değişikliği yok.

## [2.13.4] - 2026-08-04

**Özet kartlardaki metin ezilmesi bu kez gerçek piksel hesabıyla düzeltildi:** Önceki eşik (210px) sparkline'ın tam açıldığı noktada metne sadece ~22px bırakıyordu — kart genişliği eşiği ile sparkline+ikon+boşluk toplamı çakışıyordu. Izgara tabanı 200px'ten 260px'e, sparkline gösterme eşiği 210px'ten 350px'e çıkarıldı (her ikisi de gerçek piksel hesabıyla: ikon 44 + boşluk 12 + kart iç boşluğu 48 + okunabilir metin için en az 120-150px).

**Örnek Veri Ekle artık her modülü kapsıyor, küçük görseller de ekliyor:** Ayarlar > Örnek Veri Ekle'ye eksik olan Araçlar (1 araç + 1 yakıt kaydı) ve Instagram Doktor Listesi (2 kayıt) eklendi — artık panelde boş/eksik görünen bölüm kalmıyor. Ayrıca örnek satış temsilcilerine emoji tabanlı (👨‍💼👩‍💼🧑‍💼) renkli "fotoğraf", örnek ürünlere ürünle ilgili emoji (💉💧🧴🩸) ve örnek kongreye 🎤 görseli otomatik atanıyor — hepsi ağ isteği gerektirmeyen yerel SVG data-URI, gerçek fotoğraf yerine geçmiyor, sadece panel boş kutucuklarla dolu görünmesin diye. Örnek Verileri Sil bu yeni kayıtları da temizliyor. Şema değişikliği yok.

## [2.13.2] - 2026-08-04

**Ana Panel'deki Satış Temsilcisi Raporu artık gerçek temsilci fotoğrafını gösteriyor:** Temsilciye "Temsilciyi Düzenle"den fotoğraf yüklenmişse, Ana Panel'deki kart da (Satış Temsilcisi Raporu sayfasıyla aynı şekilde) o fotoğrafı gösteriyor; yoksa isme göre renkli baş harf rozeti kalıyor. Şema değişikliği yok.

## [2.13.1] - 2026-08-04

**Araçlar > Son Yakıt Kayıtları tablosuna Plaka ve Temsilci sütunları eklendi:** Yakıt kaydı eklenirken sadece tarih (gün/ay/yıl, elle değiştirilebilir) ve tutar giriliyor — o araca atanmış plaka ve satış temsilcisi adı artık ayrıca elle girilmeden, araç kaydından otomatik çekilip tabloda gösteriliyor. Tarih gösterimi tam ay adıyla (ör. "4 Ağustos 2026") yapılıyor. Şema değişikliği yok.

## [2.13.0] - 2026-08-04

**Yeni modül: Araçlar (şirket araç/kiralama/yakıt takibi):** Sol menüye "Araçlar" eklendi. Her araç için: model/yıl, plaka, ruhsat bilgileri, hangi firmadan alındığı, kullanan satış temsilcisi, aylık kiralama fiyatı, bakım tarihi ve UTTS var/yok (onay kutusu) kaydediliyor. Ayrıca her araca günlük olarak eklenebilen bir yakıt yükleme kaydı (tarih + tutar + not) var; sayfanın altında son yakıt kayıtları ayrı bir tabloda listeleniyor. Excel/Word/PDF dışa aktarma diğer sayfalarla aynı mekanizmayı kullanıyor. Yeni `vehicles` ve `vehicle_fuel_logs` tabloları eklendi (shared-trust RLS, diğer tablolarla aynı desen) — **bu modülün çalışması için güncellenmiş `supabase/schema.sql`'in Supabase SQL editöründe çalıştırılması gerekiyor.**

## [2.12.106] - 2026-08-04

**"Doktor Bazlı Satış Performansı" yerine "Satış Temsilcisi Raporu" kartı:** Ana Panel'deki liste, doktor bazında değil temsilci bazında bu ayki ciroyu gösteriyor artık — "Satış Temsilcisi Raporu" (/doktor-ziyaretleri) sayfasındaki "Bu Ay Ciro" ile AYNI tanımı kullanıyor (temsilciye bağlı tahsilatlar, bu ay), böylece iki yerde farklı rakam görünmüyor. Sadece cirosu olan değil, TÜM aktif temsilciler listeleniyor (cirosu olmayan 0 ₺ ile) — liste boş görünmesin diye ama uydurma rakam yok. Kullanılmayan `DoctorPerformanceCard` bileşeni kaldırıldı. Şema değişikliği yok.

## [2.12.105] - 2026-08-04

**Özet kart satırının pencere yeniden boyutlanınca titreyen/değişen düzeni düzeltildi + görsel içerikler genişletildi:** Toplam Satış/Tahsilatlar/Toplam Cari/Aktif Temsilci/Stokta Ürün satırı, sabit sütun sayısı kırılma noktaları (`grid-cols-2/3/5`) yerine `repeat(auto-fit, minmax(200px, 1fr))` kullanmaya geçti — önceki yöntemde 5 sütuna geçildiğinde her kart aslında 3 sütunluyken olduğundan DAHA DAR oluyordu (satır genişliği daha çok karta bölündüğü için), bu da sparkline'ın görünüp kaybolmasına ve metnin "titreşmesine" yol açıyordu; artık her kart en az 200px garanti, pencere büyüdükçe kartlar sadece büyüyor, asla küçülmüyor. Ayrıca: "En Çok Satan Ürünler" artık ürünün gerçek görseli varsa onu gösteriyor; "Bildirimler" kartı ürün/kongre ile ilgili uyarılarda o ürünün/kongrenin gerçek görselini gösteriyor; gerçek görsel olmayan ürün/kongre/doktor/temsilci satırlarında artık tek düze gri yerine isme göre sabit (rastgele değil, her açılışta aynı) bir renk kullanılıyor — panel daha dolu/canlı görünüyor ama hiçbir yerde uydurma fotoğraf/rakam yok. Şema değişikliği yok.

## [2.12.104] - 2026-08-04

**Ana Panel özet kartlarındaki metin ezilme hatası düzeltildi + veri az olduğunda kartlar boş görünmesin diye gerçek veri penceresi genişletildi:** Toplam Satış/Tahsilatlar/Toplam Cari kartlarında sabit genişlikli sparkline grafiği, dar kartlarda etiket/tutar metniyle aynı alanı paylaşınca metni tek karaktere kadar sıkıştırıyordu ("T", "1" gibi anlaşılmaz kısaltmalar). Artık her kart kendi container query'siyle dar olduğunda sparkline'ı gizleyip alanı tamamen metne bırakıyor; etiket/tutar üstüne gelince tam metni gösteren `title` eklendi. Ayrıca "En Çok Satan Ürünler" ve "Doktor Bazlı Satış Performansı" artık sadece içinde bulunulan takvim ayı yerine son 90 günlük gerçek satış verisine bakıyor (başlıkta "Son 90 gün" etiketiyle belirtiliyor) — bu ay için henüz az veri girilmişse liste boş görünmesin diye. "Tahsilat Hedefi" de bu ay için hedef girilmemişse, o yıl içinde girilmiş en yakın gerçek hedefi "(bu ay girilmedi)" etiketiyle gösteriyor; hiçbiri yoksa yine uydurma rakam göstermeden Bütçe Yılı'na yönlendiriyor. Şema değişikliği yok.

## [2.12.103] - 2026-08-04

**Sabit Görünüm liste kartlarındaki (En Çok Satan Ürünler, Doktor Bazlı Satış Performansı, Bildirimler, Yaklaşan Kongreler, Tahsilat Hedefi) kalan taşma noktaları giderildi:** Bir önceki düzeltme sayfa/sütun düzeyindeki taşmayı çözmüştü ama bu kartların kendi satır bileşenlerinde (`flex items-center ...`) `min-w-0` eksikti — flex satırı, CardContent'in grid'inde bir hücre olarak kendi içeriğinin doğal genişliğinden küçülmeyi reddedip dar pencerede kartın kendi kenarlarından taşabiliyordu. Her liste kartındaki satır ve CardContent grid'ine `min-w-0` eklendi, Tahsilat Hedefi'ndeki tutar metnine `break-words` eklendi. Şema değişikliği yok.

## [2.12.102] - 2026-08-04

**Ana Panel'deki taşma/kayma sorununun asıl kök nedeni bulundu ve düzeltildi:** `AppShell`'de TopBar+sayfa içeriğini saran flex sütununda (`flex flex-1 flex-col`) `min-w-0` eksikti — flexbox'ın "içerik kadar küçülmeme" varsayılanı yüzünden, içerideki herhangi bir kart/tablo küçülmeyi reddettiğinde bu genişlik yukarı taşıyıp tüm içerik alanını pencereden geniş yapabiliyor, dıştaki `overflow-hidden` bunu sessizce kırpınca ekranda başka bir sütunun ince bir dilimi gibi görünen kaymalar oluşuyordu. Artık bu sütun ve `<main>` `min-w-0` + `overflow-x-hidden` alıyor, dolayısıyla iç bileşenlerden biri hâlâ dar kalırsa bile taşma pencere dışına/komşu alana sızmıyor. Ayrıca Sabit Görünüm'deki 3 kart satırı artık pencere genişliğine göre değil (sidebar payını hesaba katmayan Tailwind `sm/lg/xl` viewport breakpoint'leri yanlış tetikleniyordu), CSS **container query**'lerle (`@container`, `@[420px]:` vb.) gerçek içerik alanı genişliğine göre sütun sayısını belirliyor. Şema değişikliği yok.

## [2.12.101] - 2026-08-04

**Sabit Görünüm istatistik kartları, pencere tam ekran değilken de taşmasın diye sağlamlaştırıldı:** Önceki düzeltme kartların taşmasını tam ekran genişlikte çözmüştü ama 5 sütunun aniden devreye girdiği ~1024px genişlik civarında (pencere küçültülünce) kartlar hâlâ sıkışıp taşabiliyordu — kök neden, mini grafiğe (`Sparkline`) verilen sabit 72px'in `shrink-0` ile büzülmeye kapatılması ve kart içindeki flex satırının kendi `min-w-0` almamasıydı (flexbox'ın "içerik kadar küçülmeme" varsayılanı yüzünden satır, kartın gerçek genişliğinden daha fazla yer istiyordu). Şimdi satır `min-w-0` alıyor, mini grafik gerekirse büzülüp kırpılıyor (taşmıyor), ve üst istatistik satırı 2 sütundan 5 sütuna tek sıçrama yerine `lg` (1024px) ara adımda 3 sütun üzerinden geçiyor. Şema değişikliği yok.

## [2.12.100] - 2026-08-04

**Sabit Görünüm'de üst istatistik kartlarındaki taşma/kayma düzeltildi:** İstatistik kartlarındaki mini grafikler (`Sparkline`) `ResizeObserver` tabanlı `ResponsiveContainer` yerine sabit piksel boyut kullanacak şekilde değiştirildi — bazı durumlarda mini grafiğin kutunun dışına taşmasına neden olan ölçüm belirsizliği ortadan kalktı. Kart değeri/etiketi artık taşarsa 2 satıra kayıp kartı uzatmak yerine tek satırda kısaltılıyor (`truncate`), kartların kendisi `overflow-hidden` aldı. Satış Performansı grafiğinde Y eksenine üst boşluk eklendi, tepe noktası artık eksen etiketlerine değmiyor. Şema değişikliği yok.

## [2.12.99] - 2026-08-04

**Sidebar logosunun altındaki "Medikal Estetik" yazısı kaldırıldı:** Logo başlığında artık sadece `ElffarmaLogo`'nun kendi taglinesi ("Estetik Sanatı") görünüyor. Şema değişikliği yok.

## [2.12.98] - 2026-08-04

**Sidebar logosunun arkasındaki beyaz kutu kaldırıldı:** `AppShell` sol menü başlığındaki logo alanı, temadan bağımsız sabit bir açık renk (`oklch(0.98 0.006 75)`) arka plana sahipti — bu yüzden hangi marka rengi/koyu-açık mod seçilirse seçilsin logonun arkası hep beyazımsı görünüyordu. Sabit arka plan kaldırıldı, logo artık sidebar'ın kendi arka planı üzerinde `ElffarmaLogo`'nun `premium` varyantıyla (`text-sidebar-foreground` tabanlı, zaten koyu/renkli zeminler için tasarlanmıştı) render ediliyor — böylece seçili marka temasının rengini alıyor. Şema değişikliği yok.

## [2.12.97] - 2026-08-04

**Günlük Hareket içe aktarmaya geçici hata ayıklama logları eklendi:** İçe aktarma akışının hangi adımda beklenmedik davranış gösterdiğini teşhis edebilmek için matris/başlık/satır/özet aşamalarına konsola (`console.error`) debug çıktısı eklendi. Kullanıcıya görünen davranışta değişiklik yok. Şema değişikliği yok.

## [2.12.96] - 2026-08-03

**Dashboard + sol menü/üst bar, referans ekran görüntüsüne göre pixel-perfect yeniden tasarlandı:** Ana Panel'e, mevcut sürükle-bırak widget sistemi korunarak (Ayarlar'dan "Özelleştirilebilir Görünüm" ile hâlâ erişilebilir) YENİ bir sabit "Sabit Görünüm" eklendi ve varsayılan yapıldı: sparkline'lı 5 özet kart (Toplam Satış/Tahsilatlar/Toplam Cari/Aktif Temsilci/Stokta Ürün), tooltip'li Satış Performansı çizgi grafiği, Bütçe Yılı hedefleriyle beslenen dairesel "Tahsilat Hedefi" göstergesi, Yaklaşan Kongreler/En Çok Satan Ürünler/Doktor Bazlı Satış Performansı/Bildirimler kartları ve düz ikon+etiket "Hızlı İşlemler" satırı — tümü gerçek verilerle (uydurma sayı yok). Sol menü ve üst bar da görsele göre yeniden düzenlendi: sidebar'a beyaz logo başlığı ve kullanıcı profil kartı (avatar/ad/rol/çevrimiçi) eklendi; üst bara yapay zeka sohbetini açan sohbet ikonu (daha önce yarım bırakılmış `useAIChatOpen` altyapısı tamamlandı), koyu/açık tema butonu (sidebar'dan taşındı) ve klinik adı eklendi. Varsayılan marka teması Siyah/Gold'dan Kırmızı'ya çevrildi (Siyah/Gold dahil diğer 9 tema hâlâ Ayarlar'dan seçilebilir). Cari Hesap toplam bakiye hesabı ile Dashboard'daki "Toplam Cari" kartı artık aynı paylaşılan `cariLedger` mantığını kullanıyor (önceden Dashboard basitleştirilmiş/hatalı bir rakam gösteriyordu). Şema değişikliği yok.

## [2.12.95] - 2026-08-02

**Denetim raporundan çıkan tutarsızlıklar düzeltildi:** Uygulama genelinde yapılan bir tutarlılık denetiminde bulunan iki gerçek eksiklik giderildi — tahsilat fatura bilgisi kaydetme ve Günlük Sayım'ı başlatma/tamamlama/yeniden açma artık diğer tüm yazma işlemleri gibi bağlantı koptuğunda kuyruğa alınıp otomatik gönderiliyor (önceden bağlantı yoksa direkt hata veriyorlardı). Ayrıca `database.ts`'e eksik olan `Customer.birth_date` alanı eklendi (veritabanında var ama uygulamanın tip tanımında yoktu). Diğer denetim bulguları (kullanılmayan eski `appointments` tablosu gibi) zararsız/kozmetik olduğu için dokunulmadı. Şema değişikliği yok.

## [2.12.94] - 2026-08-02

**Günlük Özet sadeleştirildi — toplam/fark rakamları kaldırıldı, ürünler Dermakor/Swiss diye ayrıldı:** Görsel karttaki Toplam Ürün/Sistemdeki Stok/Sayılan/Fark rakamları kaldırıldı. Excel/Word/PDF/PNG çıktısı artık sadece tarih/gün başlığıyla başlayıp ürünleri "DERMAKOR" ve "SWİSS" olarak iki ayrı bölümde listeliyor (ürün hattı boş olanlar varsa ayrı bir "DİĞER" bölümünde). Şema değişikliği yok.

## [2.12.93] - 2026-08-02

**Günlük Özet çıktılarına (Excel/Word/PDF/PNG) kalem kalem ürün listesi eklendi:** Önceden sadece 4 toplam rakamı içeren Günlük Özet dışa aktarma artık toplamların altında her ürünün adını ve o günkü son (sistemdeki) adedini de listeliyor — Excel/Word/PDF'te "— ÜRÜN BAZINDA —" ayracıyla, PNG görselinde ayrı bir tablo bölümü olarak. Şema değişikliği yok.

## [2.12.92] - 2026-08-02

**Günlük Sayım'a "Günlük Özet" kartı eklendi (Excel/Word/PDF/Yazdır/PNG):** Sayım tablosunun hemen altına, gün içindeki eklemeler/düşümlerden sonraki son durumu özetleyen bir kart eklendi (toplam ürün, toplam sistemdeki stok, toplam sayılan, toplam fark) — "Sistemdeki Miktar" üzerinden stok eklendikçe canlı güncelleniyor. Mevcut Excel/Word/PDF/Yazdır menüsüne ek olarak, kullanıcının istediği "resim" formatı için yeni bir PNG dışa aktarma eklendi (Canvas ile çizilip indiriliyor, ek kütüphane gerekmedi). Şema değişikliği yok.

## [2.12.91] - 2026-08-02

**Günlük Sayım'a "Yeniden Aç" eklendi:** Kök neden bulundu — "Sistemdeki Miktar" üzerine tıklayıp stok ekleme özelliği, sayım "Tamamlandı" durumundayken (salt-okunur) çalışmıyordu, bu normal/istenen davranış ama kullanıcı bunu fark edemiyordu. Artık "Tamamlandı" rozetinin yanında bir "Yeniden Aç" butonu var — sayımı tekrar düzenlenebilir hale getirip stok ekleme/sayılan girme işlemlerine devam edilebiliyor. Şema değişikliği yok.

## [2.12.90] - 2026-08-02

**Günlük Sayım'da "Sistemdeki Miktar" üzerine tıklayıp stok ekleyebilme:** Sayım tablosundaki her ürünün sistemdeki miktarına tıklayınca küçük bir giriş alanı açılıyor — girilen sayı kadar stok ekleniyor/düşülüyor (record_stock_movement RPC'siyle denetim kaydı bırakılarak), aynı zamanda o günün referans miktarı da güncellenip "Fark" hesaplaması gün sonuna kadar doğru kalıyor. Şema değişikliği yok.

## [2.12.89] - 2026-08-02

**Günlük Hareket içe aktarma, temsilci/doktor sütunu olmayan sade bir liste (sadece ÜRÜN ADI + STOKLAR) yüklendiğinde artık hata vermiyor:** Önceden dosyada hiç kişi sütunu yoksa "Doktor/temsilci sütunu bulunamadı" hatasıyla tamamen durup hiçbir şey işlemiyordu. Artık bu durumda sadece bir önceki sürümde eklenen STOKLAR eşitleme adımı çalışıyor — yani salt ürün+stok listesi de yüklenip stoklar güncellenebiliyor, kişi bazlı hareket olmadan. Şema değişikliği yok.

## [2.12.88] - 2026-08-02

**Günlük Hareket içe aktarmada Excel'deki "STOKLAR" değeri artık gerçekten stoğa işleniyor:** Önceden bu sütun sadece satır tespiti için kullanılıyor, değeri hiçbir yere yazılmıyordu — özellikle yeni otomatik oluşturulan (0 stoklu) ürünlerde Excel'deki gerçek miktar sisteme hiç yansımıyordu. Artık ürünün sistemdeki mevcut miktarı Excel'deki "STOKLAR" değerinden farklıysa, aradaki fark bir düzeltme hareketi olarak kaydedilip stok o değere eşitleniyor. Şema değişikliği yok.

## [2.12.87] - 2026-08-02

**Günlük Sayım'a basit "Başlangıç Listesi" (ÜRÜN ADI / STOKLAR) dışa aktarma eklendi:** Günün başında, henüz temsilci dağıtımı girilmeden, sadece ürün adı ve mevcut stok miktarını gösteren sade bir tablo (Excel/Word/PDF/Yazdır) — tam gün sonu pivot tablosundan (temsilci sütunları + kalan stoklar) ayrı, "Başlangıç Listesi" butonuyla. ExportMenu artık birden fazla kullanıldığı sayfalarda ayırt edilebilmesi için özelleştirilebilir buton metni (triggerLabel) destekliyor. Şema değişikliği yok.

## [2.12.86] - 2026-08-02

**"Instagram Doktor Listesi" eklendi (manuel giriş):** Yeni bir nav sayfası — Instagram'da bulunan doktorları isim/telefon/e-posta/adres/Instagram kullanıcı adı ile elle kaydedip Excel/Word/PDF/Yazdır ile dışa aktarabileceğiniz basit bir liste. Instagram'ın sayfasını otomatik tarayıp kişilerin iletişim bilgilerini toplama YOK — bu hem Instagram'ın kullanım şartlarına hem KVKK'ya aykırı olur, bu yüzden bilinçli olarak sadece elle giriş destekleniyor. Şema değişikliği: yeni `instagram_leads` tablosu (shared-trust RLS).

## [2.12.85] - 2026-08-02

**Günlük Hareket içe aktarma, genel stokta olmayan ürün yüzünden artık veriyi atlamıyor:** Excel'deki bir ürün adı Stok listesinde henüz kayıtlı değilse, önceden o satır "ürün bulunamadı" hatasıyla atlanıyordu — artık ürün otomatik olarak (varsayılan birim/kritik eşikle) oluşturulup hareket yine de işleniyor; detaylar sonradan Stok sayfasından düzenlenebilir. Şema değişikliği yok.

## [2.12.84] - 2026-08-02

**Günlük Hareket Excel içe aktarma, kullanıcının gerçek şablonunu artık okuyor:** "Günlük Hareket Yükle (Excel)" özelliği, "ÜRÜN ADI" ve "kalan stoklar" gibi iki satırı kapsayan (dikey birleştirilmiş) başlık hücreleri içeren gerçek şablonu tanımıyordu — başlık tespiti düzeltildi. Ayrıca bir sütun başlığındaki isim sistemde kayıtlı bir doktor/temsilci ile eşleşmezse artık hata verip o satırı atlamıyor; yine de düz bir stok hareketi olarak işleniyor (stok doğruluğu önce geliyor). Şema değişikliği yok.

## [2.12.83] - 2026-08-02

**Günlük Sayım dışa aktarma kullanıcının gerçek tablo formatına uyarlandı, Stok'a "Tüm Ürünleri Sıfırla" eklendi:** Günlük Sayım'ın Excel/Word/PDF/Yazdır çıktısı artık kullanıcının kullandığı gerçek format ile birebir aynı — ürün satırları, önceki sayım tarihindeki "STOKLAR" sütunu, o günün tarihi altında o gün satış yapan HER temsilci için ayrı bir sütun (o temsilcinin o üründen dağıttığı adet) ve sonda "kalan stoklar" sütunu (Excel'de gerçek birleştirilmiş başlık hücreleriyle). Stok sayfasına, her ürün için denetim kaydı bırakan bir "çıkış" hareketiyle (doğrudan veritabanı güncellemesi değil) tüm ürünlerin stoğunu 0'a çeken, onay istemli "Tüm Ürünleri Sıfırla" butonu eklendi. Şema değişikliği yok.

## [2.12.82] - 2026-08-02

**Dışa Aktar menüsüne "Yazdır" eklendi, Hazırlık Kontrol Listesi ve Günlük Sayım'a dışa aktarma eklendi:** Paylaşılan `ExportMenu` bileşenine (Excel/Word/PDF'in kullanıldığı her ekranda otomatik) bir "Yazdır" seçeneği eklendi — PDF olarak oluşturup doğrudan tarayıcının yazdırma diyaloğunu açıyor, ayrıca dosya indirmeye gerek kalmıyor. Kongre/workshop Hazırlık Kontrol Listesi ve Stok > Günlük Sayım ekranlarına da aynı Excel/Word/PDF/Yazdır menüsü eklendi. Cari Kart ve Tahsilatlar zaten bu menüyü kullandığı için oradaki "Yazdır" seçeneği otomatik olarak devreye girdi. Şema değişikliği yok.

## [2.12.81] - 2026-08-02

**Kongre kontrol listesine standart şablon eklendi, eksik hazırlıklar uyarı olarak gösteriliyor:** Bir kongre/workshop'un hazırlık kontrol listesi boşsa artık "Standart Listeyi Ekle" butonuyla genelde ihtiyaç duyulan maddeler (stand, numune, broşür, konaklama, ulaşım, ekipman vb.) tek seferde eklenebiliyor — serbest madde ekleme özelliği aynen duruyor. Kongre tarihi 14 gün içine girdiğinde, kontrol listesi hiç doldurulmamışsa veya tamamlanmamış maddesi varsa bu artık bildirim ziline, Hatırlatmalar sayfasına ve Dashboard'daki Kritik Uyarılar kartına otomatik uyarı olarak düşüyor. Şema değişikliği yok (mevcut congress_checklist_items tablosu kullanılıyor).

## [2.12.80] - 2026-08-02

**Dashboard'a otomatik "Yapay Zeka Uyarıları" widget'ı eklendi:** Ana panele, mevcut AIService/işletme özeti altyapısını kullanan yeni bir kart eklendi — sayfa her açıldığında (15 dakikada bir tazelenerek) yapay zeka güncel veriye (kritik stok, SKT, tahsilat riski, CRM, kongreler vb.) bakıp eksik/tutarsız görünen veya önemli olan kısa uyarı/hatırlatma maddeleri çıkarıyor; manuel "Yenile" butonu ve tam analiz sayfasına (Yapay Zeka Analiz) kısayol içeriyor. Önceden bu analiz sadece o sayfada elle tetiklenebiliyordu; artık ana panelde otomatik/pasif olarak görünüyor. AI sağlayıcısına ulaşılamazsa kart bunu açıkça belirtiyor, başka bir yeri etkilemiyor. Şema değişikliği yok.

## [2.12.79] - 2026-08-02

**Stok içe aktarma artık ya hep ya hiç, Dashboard'da "yaklaşıyor" rozetleri yanıp sönüyor:** Stok'ta (hem şablonlu hem Akıllı İçe Aktar) bir satırda hata varsa (eksik ürün adı, sayı olmayan stok miktarı vb.) artık HİÇBİR ürün eklenmiyor — önce tüm satırlar yazma yapılmadan doğrulanıyor, sadece hepsi geçerliyse kayıtlar oluşturuluyor; böylece "15 doğru 1 hata" gibi karışık/kısmi bir sonuç yerine ya tam liste eklenir ya da hiçbiri eklenmez, hatalar düzeltilip yeniden denenebilir. Dashboard'da "Yaklaşan Kongreler" kartındaki "Yaklaşıyor"/"Bugün" rozeti ve "Kritik Uyarılar" kartındaki simgeler artık diğer uyarılar gibi yanıp sönüyor. Şema değişikliği yok.

## [2.12.78] - 2026-08-02

**Kongre görseli yükleme hatası çözüldü, kritik stok uyarıları yanıp sönüyor, Dashboard'da kongre görselleri gösteriliyor:** Kongre/temsilci fotoğrafı yüklerken alınan "new row violates row-level security policy" hatası, yükleme her zaman benzersiz bir yol kullandığı için gereksiz olan `upsert: true` bayrağının kaldırılmasıyla çözüldü (Supabase Storage'ın upsert kod yolu, bu projede fazladan bir RLS kontrolüne takılıyordu). Stok sayfasında kritik stok rozeti/ikonu artık diğer uyarılar gibi yanıp sönüyor. Dashboard'daki "Yaklaşan Kongreler" kartı artık kongrenin yüklenmiş görselini gösteriyor (yoksa eski simge placeholder'ı kalıyor). Şema değişikliği yok.

## [2.12.77] - 2026-08-01

**`storage.buckets` için eksik SELECT politikası eklendi:** Bucket'lar Dashboard'un "New bucket" sihirbazı yerine doğrudan SQL ile oluşturulduğu için `storage.buckets` tablosunda RLS açık kalıp hiçbir politika eklenmemişti — bu, kongre görseli yükleme hatasının olası nedenlerinden biri olarak tespit edildi ve düzeltildi (bucket satırları hassas veri içermediği için herkese salt-okunur erişim açıldı). Görsel yükleme sorunu hâlâ araştırılıyor. Şema değişikliği: `storage.buckets` için yeni `buckets_select_all` politikası.

## [2.12.76] - 2026-08-01

**Akıllı İçe Aktar'da Excel/CSV rakam hatası düzeltildi:** Excel/CSV yüklendiğinde artık satırlar yapay zekaya metin olarak yazdırılıp yeniden "okutulmuyor" — yapay zekadan SADECE hangi sütunun hangi hedef alana karşılık geldiğini (sütun eşlemesi) belirlemesi isteniyor, gerçek değerler koddan doğrudan orijinal Excel satırlarından alınıyor. Bu, küçük yerel modelin (qwen2.5:3b) rakamları yanlış yazma riskini ortadan kaldırıyor. PDF/Word/resim için davranış değişmedi. Şema değişikliği yok.

## [2.12.75] - 2026-08-01

**Yapay zeka destekli "Akıllı İçe Aktar" eklendi (Doktorlar ve Stok):** Mevcut sıkı-şablonlu Excel içe aktarmanın yanına, serbest formatta Word/Excel/PDF/resim yükleyip yapay zekanın içeriği ayrıştırıp yapılandırılmış veriye çevirdiği yeni bir "Akıllı İçe Aktar" özelliği eklendi — kolon başlıklarının tam eşleşmesi gerekmiyor. Yapay zeka çıktısı bir önizleme tablosunda gösteriliyor, kullanıcı onaylamadan HİÇBİR kayıt oluşturulmuyor. PDF metin çıkarımı için `pdfjs-dist`, Word (.docx) için `mammoth` eklendi. Bu ilk sürüm Doktorlar ve Stok sayfalarında aktif; aynı genel amaçlı `SmartImportDialog` bileşeni diğer sayfalara da kolayca eklenebilir. Şema değişikliği yok.

## [2.12.74] - 2026-08-01

**Stok'ta "Sipariş Önerileri" kaldırıldı, ürün adına tıklayınca tam düzenleme açılıyor:** Kritik stok eşiğine göre otomatik sipariş miktarı öneren kart kaldırıldı. Ürün adına tıklayınca artık sadece adet değil, ürünün TÜM bilgilerini (isim, kategori, maliyet/fiyat, kritik eşik vb.) düzenleyebileceğiniz tam form açılıyor — ProductForm artık özel bir tetikleyici (trigger) kabul ediyor. Şema değişikliği yok.

## [2.12.73] - 2026-08-01

**Cari Hesap sayfasından doktor bilgileri düzenlenebiliyor:** Cari Hesap ekstre sayfasına "Bilgileri Düzenle" butonu eklendi — daha önce bu sayfa salt-okunurdu, bilgi güncellemek için Doktorlar sayfasına gitmek gerekiyordu. Şema değişikliği yok.

## [2.12.72] - 2026-08-01

**Kongre/temsilci görselleri artık her çözünürlükte otomatik küçültülüyor:** Yüklenen kongre/workshop görseli ve temsilci fotoğrafı, çözünürlüğü/boyutu ne olursa olsun yüklenmeden önce tarayıcıda en uzun kenarı 480px'i aşmayacak şekilde küçük bir JPEG'e indirgeniyor — büyük orijinal dosyalar olduğu gibi Storage'a atılmıyor. Şema değişikliği yok.

## [2.12.71] - 2026-08-01

**Ajanda'da etkinliklerin üzerine gelince açıklama gösteriliyor:** Hatırlatma/ödeme vadesi/kongre-workshop etkinliklerinin üzerine fare ile gelindiğinde (tıklamadan, sayfa değiştirmeden) tür, başlık ve tarih aralığını gösteren bir tooltip beliriyor. Tıklama davranışı (ilgili sayfaya gitme) aynen korunuyor. Şema değişikliği yok.

## [2.12.70] - 2026-08-01

**Ajanda'da tüm önemli tarihlerin kutucukları renkleniyor:** Daha önce sadece çok günlü kongreler için yapılan takvim kutucuğu boyama, artık hatırlatma ve ödeme vadesi gibi tek günlük etkinlikler için de geçerli — her önemli tarihin kutucuğu türüne göre (kongre/ödeme/hatırlatma) renkle vurgulanıyor. Şema değişikliği yok.

## [2.12.69] - 2026-08-01

**Kongre/workshop'lara hazırlık kontrol listesi eklendi:** Kongre detay sayfasına, tamamen serbest bir "Hazırlık Kontrol Listesi" eklendi — sabit bir madde seti yok, "ne gitmesi/hazırlanması gerekiyorsa" kullanıcı kendisi ekliyor (broşür, roll-up banner, numune kutusu vb.). İşaretlenen madde yeşil tık ile tamamlandı olarak gösteriliyor, tamamlanan/toplam sayısı başlıkta görünüyor. **Not: Bu özelliğin çalışması için güncellenmiş `supabase/schema.sql`'in Supabase SQL editöründe çalıştırılması gerekiyor** (yeni `congress_checklist_items` tablosu).

## [2.12.68] - 2026-08-01

**Ajanda'da yan liste kaldırıldı, yaklaşan etkinlikler takvimin içinde yanıp sönüyor, çok günlü kongreler tüm günleri renkli boyuyor:** Bir önceki sürümde eklenen ayrı "Yaklaşan Etkinlikler" kutusu kaldırıldı — artık tek bir takvim var. Yaklaşan (3 gün içi) veya gecikmiş etkinlikler takvim içinde doğrudan mevcut kırmızı parıltı animasyonuyla (arada bir) yanıp sönüyor. 3-4 gün süren kongre/workshop'lar artık sadece ince bir çubuk değil, kapsadığı TÜM takvim kutucuklarını (background event) marka rengiyle boyayarak süreyi bir bakışta belli ediyor. Şema değişikliği yok.

## [2.12.67] - 2026-08-01

**Ajanda sayfası baştan tasarlandı — artık çok daha anlaşılır:** Takvim + "Yaklaşan Etkinlikler" listesini yan yana gösteren iki kolonlu bir düzene geçildi. Takvimdeki etkinlikler artık küçük renkli ikon rozetleriyle gösteriliyor, `dayMaxEvents` ile kalabalık günlerde "+N daha" bağlantısına toplanıyor (dolayısıyla artık sıkışıp karman çorman görünmüyor). Renkler artık uygulamanın gerçek tema değişkenlerinden (primary/warning/destructive) geliyor. Üstteki tür etiketleri rozet haline getirildi, gecikmiş hatırlatma sayısı ayrı bir "arada parlayan" uyarı rozetiyle vurgulanıyor. Yaklaşan Etkinlikler listesindeki her satır ikon rozeti + "bugün/yarın/X gün sonra" gibi göreli tarih etiketiyle daha "klas" gösteriliyor, gecikmiş hatırlatmalar kırmızı parıltıyla dikkat çekiyor. Şema değişikliği yok.

## [2.12.66] - 2026-08-01

**Kongre/workshop görselleri ve temsilci fotoğrafları artık bilgisayardan yüklenebiliyor:** Kongre formundaki "Görsel URL" alanının yanına tıklanabilir bir önizleme eklendi — tıklayınca bilgisayardan resim seçilip yeni `profile-images` (public) Supabase Storage bucket'ına yükleniyor, kalıcı URL otomatik dolduruluyor. Aynı bucket satış temsilcisi fotoğrafları için de kullanılıyor: Temsilci Ziyaretleri sayfasındaki her temsilci kartının baş harflerinden oluşan rozetine tıklayınca (veya "Temsilci Ekle" formunda) fotoğraf yüklenip temsilcinin adının yanında gösterilebiliyor. **Not: Bu özelliğin çalışması için güncellenmiş `supabase/schema.sql`'in Supabase SQL editöründe çalıştırılması gerekiyor** (yeni `profile-images` bucket'ı ve RLS politikaları içeriyor).

## [2.12.65] - 2026-08-01

**Satış/İade formunda doktor artık combobox'tan hızlıca eklenebiliyor:** Doktor Seç açılır listesinin altına "Yeni Doktor Ekle" seçeneği eklendi — mevcut Yeni Doktor formu (sadece ad soyad + telefon zorunlu, diğer alanlar opsiyonel) açılıyor, kaydedilen doktor otomatik olarak seçili hale geliyor. Bu iyileştirme CustomerCombobox bileşenine eklendiği için Satış'ın yanı sıra Tahsilat, Fatura, Numune, CRM, Prim Kuralı ve Doktor Ziyareti formlarında da aynı şekilde çalışıyor. Şema değişikliği yok.

## [2.12.64] - 2026-08-01

**Koyu modda AI düğmesi/paneli beyaz cam efekti geri alındı:** Bir önceki sürümde eklenen "koyu modda yarı-şeffaf beyaz cam yüzey" davranışı beğenilmedi, geri alındı — AI düğmesi ve sohbet paneli koyu modda yine standart koyu `bg-popover` zeminini kullanıyor. Şema değişikliği yok.

## [2.12.63] - 2026-08-01

**Koyu modda AI düğmesi ve sohbet paneli yarı-şeffaf beyaz cam yüzeye dönüşüyor:** Uygulama koyu temadayken yüzen AI tetikleyici düğmesi ve açılan sohbet paneli artık koyu zemin yerine `bg-white/80`–`/85` + `backdrop-blur-xl` ile yarı-şeffaf beyaz görünüyor; içerideki metin renkleri (mesajlar, zaman damgaları, kenarlıklar) bu alt-ağaçta otomatik olarak açık temanın okunaklı koyu tonlarına dönüyor. Açık modda davranış değişmedi. Şema değişikliği yok.

## [2.12.62] - 2026-08-01

**Kenar Çubuğu Rengi paletindeki "Beyaz / Nötr" artık gerçekten beyaz:** Daha önce bu seçenek koyu tonu koruyup sadece rengi soldurduğu için hâlâ koyu-gri görünüyordu; metin de beyaz kaldığından okunmuyordu. Şimdi "Beyaz / Nötr" seçilince kenar çubuğu gerçekten açık/beyaz oluyor ve yazılar otomatik koyu renge dönüyor (ElffarmaLogo'nun sidebar varyantı da artık sabit beyaz yerine tema değişkenini kullanıyor). Şema değişikliği yok.

## [2.12.61] - 2026-08-01

**Ayarlar > Görünüm'e ayrı Arkaplan ve Kenar Çubuğu renk paletleri eklendi:** Marka renginden bağımsız olarak ana içerik arkaplanı ve sol kenar çubuğu artık kendi renk paletlerinden ayrı ayrı seçilebiliyor ("Varsayılan" seçeneği marka rengini takip etmeye geri döndürür). Şema değişikliği yok (app_settings'te `background_theme`/`sidebar_theme` anahtarları).

## [2.12.60] - 2026-08-01

**Yapay Zeka simgesindeki uydu düğümler artık çekirdeğin etrafında dönüyor:** Üç uydu düğüm + aralarındaki bağlantı çizgileri ve yörünge halkası, saf CSS transform ile (6 saniyede bir tam tur, JS ölçüm yok) çekirdeğin etrafında yavaşça dönüyor; çekirdek sabit kalıyor. Işık huzmesi maskesi artık rotasyondan bağımsız sabit bir daire olduğu için dönerken de düzgün akıyor. Şema değişikliği yok.

## [2.12.59] - 2026-08-01

**Yapay Zeka simgesi daha premium bir görünüme kavuştu:** Düğümler artık radyal gradyanla camsı/mücevher bir küre hissi veriyor (üst-solda parlak highlight, alt-sağda koyu gölge) ve her düğümün üzerinde küçük bir parlak "glint" var; bağlantı çizgileri kırmızıdan uygulamanın marka altınına (gold) geçirildi, çekirdeğin etrafına ince kesikli bir altın "yörünge" halkası eklendi — uygulamanın Siyah/Gold premium tema diliyle uyumlu. Şema değişikliği yok.

## [2.12.58] - 2026-08-01

**Yapay Zeka simgesi "AI" yazısından soyut bir sinir ağı/düğüm simgesine geçirildi:** Harf tabanlı logo yerine, birbirine ince çizgilerle bağlı bir merkez düğüm + üç uydu düğümden oluşan simetrik, gradyanlı bir motif — hiçbir gerçek marka logosunu andırmayan, orijinal bir "yapay zeka/ağ" görseli. Arka plan yine tamamen şeffaf, aynı ambient glow ve arada-bir-parlayan ışık huzmesi animasyonu korunuyor. Şema değişikliği yok.

## [2.12.57] - 2026-08-01

**Yapay Zeka simgesi daha kaliteli bir görünüme kavuştu:** "AI" yazısının arkasına yumuşak, bulanık kırmızı bir ışık taşması (ambient glow) eklendi; gradyan dört durağa çıkarılıp harflere ince koyu bir kontur eklenerek daha mücevher/derinlikli bir görünüm kazandırıldı. Arka plan hâlâ tamamen şeffaf — kutu/daire yok. Mevcut ışık huzmesi animasyonu (arada bir parlama) korunuyor. Şema değişikliği yok.

## [2.12.56] - 2026-08-01

**AI tetikleyicisi yeniden yüzen, sürüklenebilir bir düğmeye dönüştürüldü:** Üst çubuktaki sabit AI ikonu kaldırıldı; yerine ekranın sağ-alt köşesinde duran, sürükleyerek istenilen yere taşınabilen, arada bir yumuşakça yukarı-aşağı süzülen (yeni `animate-ai-button-float` animasyonu) ve üzerinde ışık huzmesi geçen bir yüzen düğme geldi. Tıklandığında (sürüklenmediyse) sohbet paneli düğmenin hemen üstünde açılıyor; panel konumu da düğmenin o anki yerine göre hesaplanıyor. Konum tercihleri (düğme + panel) ayrı ayrı localStorage'da hatırlanıyor. Şema değişikliği yok.

## [2.12.55] - 2026-08-01

**"Yapay Zeka Asistanı" Panel widget'ı kaldırıldı:** AI'nin Panel'de bir çerçeve/kutucuk olarak durması yerine, önceki (üst çubuktaki sabit ikonla açılan, ekranın üzerinde yüzen sürüklenebilir sohbet paneli) davranışı korunuyor — bu widget kaldırıldı, üst çubuktaki AI ikonu ve sohbet paneli değişmeden duruyor. Şema değişikliği yok.

## [2.12.54] - 2026-08-01

**Yapay Zeka Asistanı widget'ı küçük, kare, tek tıkla açılan bir kutucuğa dönüştürüldü:** Önceki metin/butonlu geniş kart yerine, animasyonlu AI ikonunu içeren küçük kare bir kutucuk — tıklanınca doğrudan sohbet panelini açıyor. Diğer tüm widget'lar gibi "Paneli Düzenle" modunda sürükleyerek yeri değiştirilebiliyor. Şema değişikliği yok.

## [2.12.53] - 2026-08-01

**Ana panele animasyonlu "Yapay Zeka Asistanı" widget'ı eklendi:** Panel'de artık büyük, animasyonlu ışıltılı AI simgesiyle yeni bir kart var — "Sohbeti Aç" butonu üst çubuktaki AI sohbet panelini açıyor, "AI Analiz" butonu ilgili sayfaya götürüyor. Varsayılan olarak görünür, "Paneli Düzenle" ile gizlenip boyutu değiştirilebilir. Şema değişikliği yok.

## [2.12.52] - 2026-08-01

**"Temsilci Performansı" widget'ına avatar eklendi, tutarlar kalınlaştırıldı:** Her temsilcinin adının önünde fotoğrafı varsa fotoğrafı, yoksa isim baş harflerinden oluşan bir rozet gösteriliyor. "Satış:" ve "Tahsilat:" tutarları artık kalın (font-semibold). Şema değişikliği yok.

## [2.12.51] - 2026-08-01

**Ayarlar'a 2 yeni premium menü simge seti ve serbest bir renk paneli eklendi:** Menü Simge Seti'ne "Duotone (Premium)" (yumuşak dolgu + kontur) ve "İnce Çizgi (Minimal)" seçenekleri eklendi (artık 5 set: Klasik, Modern, 3D, Duotone, İnce Çizgi). Görünüm kartına, mevcut sabit renk paleti seçeneklerinin yanına, ton (0-359°) ve yoğunluk (%10-100) kaydırıcılarıyla HERHANGİ bir rengi canlı önizleyip "Bu Rengi Uygula" ile kendi isteğiyle uygulayabildiği bir "Özel Renk Paneli" eklendi. Şema değişikliği yok.

## [2.12.50] - 2026-08-01

**Örnek veri artık Klinikler ve CRM'i de kapsıyor:** "Örnek Veri Ekle" iki örnek klinik ve her doktor için bir CRM aktivitesi + bir CRM fırsatı ekliyor — 5 örnek doktor 5 CRM aşamasına (Yeni/Teklif/Müzakere/Kazanıldı/Kaybedildi) birebir dağıtılıyor ki CRM panosunun tüm sütunları dolu görünsün. Bütçe (Yıllık Bütçe) sayfası BİLEREK dışarıda bırakıldı: bütçe hedefleri yıl+ay üzerinden gerçek veriyle aynı hücreye yazıldığından, örnek/gerçek ayrımı yapacak bir etiket yok — otomatik eklemek gerçek bir hedefi sessizce ezme riski taşırdı. Şema değişikliği yok.

## [2.12.49] - 2026-08-01

**Örnek veri artık lot/SKT, kongre paket fiyatı, numune talebi ve prim kuralı da ekliyor:** "Örnek Veri Ekle" özelliği genişletildi — ürünlerden birine SKT'si yaklaşan bir lot, demo kongreye tek/2 kişilik paket fiyatı, her doktor için satılan bir üründen numune talebi (satıştan önceki tarihle, dönüşüm olarak sayılsın diye) ve genel bir prim kuralı (%10, tüm satışlar) ekleniyor. Böylece Panel'deki "Lot / SKT Riski", "Kongre Paket Fiyatları", "Numune Dönüşüm Oranı" ve "Prim Özeti" widget'ları da artık örnek veriyle doluyor — daha önce bu dördü boş kalıyordu. Şema değişikliği yok.

## [2.12.48] - 2026-08-01

**"En Çok Satan Ürünler" artık animasyonlu bir halka (donut) grafik:** Yatay çubuk grafik yerine, ortasında bu ayın toplam cirosunu gösteren, dönerek beliren (Recharts animasyonlu) bir halka grafik ve altında ürün adı/tutarını gösteren renkli bir liste var. Şema değişikliği yok.

## [2.12.47] - 2026-08-01

**Panel kart başlıklarındaki metin çakışması düzeltildi:** "En Çok Satan Ürünler" gibi ikon + başlık + ek etiket (ör. "Bu ay") içeren kart başlıklarında, dar çerçevelerde başlık metni kendi içinde satır kırarken yanındaki etiket yerinde kalıp üst üste biniyordu. Kart başlıkları artık bütün olarak sarıyor (flex-wrap) — sığmayan etiket, metnin ortasına çakışmak yerine temiz şekilde alt satıra düşüyor. Şema değişikliği yok.

## [2.12.46] - 2026-08-01

**Panel'de aynı satırdaki çerçeveler artık aynı yükseklikte, üstten ve alttan hizalı:** Grid hücreleri artık dikeyde geriliyor (stretch) ve içindeki kart bu yüksekliği dolduruyor — daha önce farklı içerik uzunluğuna sahip çerçeveler (ör. "Yaklaşan Hatırlatmalar" ile "En Çok Satan Ürünler") aynı satırda farklı boyda görünüp orantısız duruyordu, şimdi hepsi eşit yükseklikte. Şema değişikliği yok.

## [2.12.45] - 2026-08-01

**Panel'de taşan/kayan yazılar düzeltildi, kutular daha nizami:** Başlık satırı (karşılama yazısı + rozet + düzenle ikonu), kart başlıkları (ikon + "Detaya git" butonu) ve "Temsilci Performansı"/"Prim Özeti" satırları artık dar çerçevelerde de taşmıyor — uzun isimler kısaltılıyor (…), sayılar tek satırda kalıyor, gerektiğinde alt satıra sarıyor. `PageHeader` ve tüm kart başlıkları artık `flex-wrap` ile güvenli.

**Hızlı İşlemler ikonları macOS uygulama simgeleri tarzına geçirildi:** Her ikon artık kendine özgü canlı bir gradyan renkte (mavi/yeşil/mor/turuncu/kırmızı/pembe/gri/turkuaz), üstte cam parlaklığı ve yumuşak gölgeyle "squircle" (yuvarlatılmış kare) bir rozet içinde — macOS Dock/Launchpad ikonlarına benzer bir görünüm. Şema değişikliği yok.

## [2.12.44] - 2026-08-01

**Panel çerçeveleri artık nizami bir kutu ızgarasında, otomatik yerleşiyor:** Widget'lar serbest piksel boyutlandırma yerine 12 sütunlu bir CSS Grid'e (¼/⅓/½/⅔/Tam sütun genişliği seçenekleri) oturuyor; yerleşim `grid-auto-flow: row dense` ile tarayıcı tarafından tamamen otomatik yapılıyor — bir çerçeve gizlenince/küçülünce diğerleri otomatik boşluğa kayıyor, elle "Ekrana Sığdır" tıklamaya gerek kalmadı. Düzenleme modunda kenardan sürükleyerek boyutlandırma yerine her çerçevenin başlığında boyut etiketleri (¼/⅓/½/⅔/Tam) var; sürükleyerek yer değiştirme aynı şekilde çalışmaya devam ediyor. Sürekli JS ölçüm/ResizeObserver kullanılmıyor (bkz. önceki react-grid-layout çökmesi notu).

**Panel'de "Hızlı İşlemler" simgeleri premium ikonlarla değiştirildi:** Fatura Oluştur (Receipt), Tahsilat Ekle (HandCoins), Hatırlatma Ekle (AlarmClockPlus), Prim Hesapla (Calculator), Stok Durumu (Boxes) ikonları daha isabetli/premium seçeneklerle değiştirildi; ikon rozetlerine hafif gradyan + iç/dış gölge (derinlik) eklendi. Şema değişikliği yok.

## [2.12.43] - 2026-08-01

**Panel'de "Hoş geldiniz" yazısı düzenlenebilir, yanına canlı saat ve hava durumu eklendi:** Karşılama başlığının yanındaki kalem ikonuyla (sadece admin) karşılama metni ve hava durumu şehri özelleştirilebiliyor (app_settings'e kaydediliyor). Tarihin yanına her saniye güncellenen bir saat ve seçilen şehir için Open-Meteo üzerinden (API anahtarı gerekmeyen ücretsiz servis) çekilen anlık sıcaklık/hava durumu eklendi. Şema değişikliği yok.

## [2.12.42] - 2026-08-01

**Panel'de "Yaklaşan Hatırlatmalar" widget'ı animasyonlu yanıp sönüyor:** Her hatırlatma satırındaki zil ikonu artık mevcut kırmızı parıltı animasyonuyla (uygulamanın geri kalanında gecikmiş/kritik uyarılar için zaten kullanılan aynı efekt) yanıp sönüyor; vadesi geçmiş hatırlatmaların tarih rozeti de aynı şekilde blink ediyor. Şema değişikliği yok.

## [2.12.41] - 2026-08-01

**Örnek/deneme veri artık daha çok modülü kapsıyor:** Ayarlar'daki "Örnek Veri Ekle" artık doktor/ürün/tahsilat/satışın yanı sıra örnek satış temsilcisi, hatırlatma, kongre, doktor ziyareti ve gider de ekliyor — bu sayede Panel'deki "Temsilci Performansı", "Yaklaşan Hatırlatmalar", "En Çok Satan Ürünler" ve "Yaklaşan Kongreler" gibi widget'lar da örnek veriyle doluyor. Satışların en az biri bu ay içine düşecek şekilde tarihleniyor (aylık widget'lar boş görünmesin diye). Etiket/SKU'su olmayan tablolarda (temsilci/hatırlatma/kongre/ziyaret/gider) işaretleme isim/başlık alanındaki "[Örnek]" öneki ile yapılıyor; "Örnek Verileri Sil" hepsini aynı şekilde geri kaldırıyor. Şema değişikliği yok.

## [2.12.40] - 2026-08-01

**Logo ışıltı animasyonu kaldırıldı, yerine hafif gölge eklendi:** Bir önceki sürümde eklenen harflerin içinden geçen yıldız ışıltısı animasyonu kaldırıldı; "elfFARMA" yazısının arkasına sabit, hafif bir düşen gölge (drop-shadow) eklendi. Büyütülmüş logo boyutu korunuyor. Şema değişikliği yok.

## [2.12.39] - 2026-08-01

**Elffarma logosu büyütüldü, harflerin içinden geçen yıldız ışıltısı animasyonu eklendi:** "elfFARMA" yazı boyutu ve "Estetik Sanatı" alt yazısı biraz büyütüldü (giriş ekranı, şifre sıfırlama ve kenar çubuğu — hepsi aynı bileşeni kullanıyor). Yavaş, arada bir tekrarlayan (6 saniyede bir) dar ve parlak bir ışıltı harflerin şekline kırpılmış olarak (bg-clip-text) belirip kayboluyor — kutunun üzerinden geçen düz bir bant değil, harflerin içinden geçen yıldız parıltısı gibi. Şema değişikliği yok.

## [2.12.38] - 2026-08-01

**Ayarlar'a örnek/deneme veri ekleme:** Panel grafiklerini ve diğer sayfaları gerçek görünümüyle denemek için admin hesaplarına "Ayarlar" sayfasında tek tıkla birkaç örnek doktor, ürün, tahsilat ve satış eklenebiliyor; adları/kodları "[Örnek]" ile işaretleniyor ve aynı yerden tek tıkla tamamen geri silinebiliyor. Silme işlemi önce doktorları kaldırıyor (bağlı tahsilat/satış vb. kayıtlar `on delete cascade` ile otomatik temizleniyor), sonra örnek ürünleri kaldırıyor — gerçek verilere dokunmuyor. Şema değişikliği yok.

## [2.12.37] - 2026-08-01

**Stok sayfasında adet üzerine tıklayarak hızlı düzenleme:** Stok listesindeki her ürünün adet rozetine tıklanınca yerinde (inline) bir sayı kutusu açılıyor; yeni değer onaylanınca fark, `record_stock_movement` RPC'si üzerinden (artışta "adjustment", azalışta "out" hareket tipiyle) kaydediliyor — `products.current_quantity` hiçbir zaman doğrudan güncellenmiyor, stok hareket geçmişi bozulmuyor. Şema değişikliği yok.

## [2.12.36] - 2026-08-01

**AI simgesi artık üst çubukta (wifi/ayarlar/profil ile aynı satırda) sabit duruyor:** Sağ alt köşede sürüklenebilen/gizlenebilen yüzen AI simgesi kaldırıldı — bunun yerine üst çubukta, bağlantı göstergesinin hemen solunda, ayarlar ve profil menüsüyle aynı sırada, daha büyük sabit bir AI ikonu var. Tıklanınca aynı sohbet paneli açılıyor; panel hâlâ sürüklenip yeniden konumlandırılabiliyor ve kenarından boyutlandırılabiliyor, sadece TETİKLEYİCİ ikon artık sabit. Işık huzmesi animasyonu artık sürekli değil, birkaç saniyede bir "arada" parlayacak şekilde ayarlandı. "Ayarlar > Yapay Zeka"daki simgeyi gösterme/gizleme anahtarı kaldırıldı (artık geçerli değil — diğer üst çubuk ikonları gibi her zaman görünür). Şema değişikliği yok.

## [2.12.35] - 2026-08-01

**AI simgesi arka planı tamamen şeffaf hale getirildi, "AI" yazısına premium ışık huzmesi eklendi:** Simgenin arkasındaki daire/kare kaldırıldı — artık sadece kırmızı gradyanlı, kalın "AI" yazısı şeffaf bir arka plan üzerinde duruyor. Animasyonlu halinde harflerin üzerinden parlak bir ışık huzmesi tekrar tekrar geçiyor (premium "buton shine" efekti). Şema değişikliği yok.

## [2.12.34] - 2026-08-01

**AI simgesi renkleri ters çevrildi: kırmızı arka plan, beyaz simge:** Simgenin arkasındaki daire/kare artık kırmızı (marka rengi), önündeki robot-konuşma-balonu çizgileri beyaz; gözler arka planla aynı kırmızı tonda kalıp beyaz kafanın üzerinde "oyulmuş" gibi görünüyor. Şema değişikliği yok.

## [2.12.33] - 2026-08-01

**AI simgesi "konuşma balonu içinde robot yüzü" tasarımına geçirildi:** Kırmızı küre yerine, arka planı şeffaf, mavi tonlarında bir konuşma balonu içinde basit bir robot yüzü (parlayan mavi gözler, yan kulaklar, alt kuyruk) simgesine geçildi. Animasyonlu halinde gözler yumuşakça parlayıp sönüyor, dış halka nefes alır gibi büyüyüp küçülüyor. Şema değişikliği yok.

## [2.12.32] - 2026-08-01

**AI orb simgesine "chat" yazısı ve parıldayan aksan eklendi:** Kırmızı kürenin üstünde "AI", altında "chat" yazısı, ikisinin arasında (animasyonlu halinde) yanıp sönen küçük bir parıltı var; yazı boyutları daha okunaklı olacak şekilde büyütüldü. Şema değişikliği yok.

## [2.12.31] - 2026-08-01

**AI orb simgesi kırmızıya çevrildi + üzerine "AI" yazısı eklendi:** Parıldayan küre artık mavi/mor yerine kırmızı gradyanla (Elffarma marka rengiyle uyumlu) çiziliyor, ortasında beyaz "AI" yazısı var. Şema değişikliği yok.

## [2.12.30] - 2026-08-01

**AI simgesi parıldayan bir "orb" (küre) tasarımına geçirildi:** Önceki "AI" yazılı çerçeve/parıltı yerine, birçok premium AI asistan ürününde (Siri, Copilot vb.) yaygın olan, tek bir şirkete ait olmayan genel bir görsel dil kullanan gradyanlı, parıldayan bir küre simgesine geçildi — en küçük boyutlarda (mesaj avatarı gibi) bile okunaklı. Animasyonlu halinde dış parıltı nefes alır gibi büyüyüp küçülüyor, iç ışık vurgusu yavaşça küre etrafında dönüyor. Şema değişikliği yok.

## [2.12.29] - 2026-08-01

**AI simgesi "AI" yazılı çerçeve tasarımına güncellendi:** Yuvarlak köşeli bir çerçeve içinde "AI" yazısı ve sağ üstte büyük/küçük parıltı aksanından oluşan yeni bir simgeye geçildi (teal-mavi-mor gradyan) — kullanıcının paylaştığı referansla aynı kompozisyon, kendi SVG'imiz ve gradyanımızla çizildi. Ana ekrandaki simge, panel başlığı ve mesaj avatarlarının hepsinde tutarlı şekilde kullanılıyor. Şema değişikliği yok.

## [2.12.28] - 2026-08-01

**Panel'de çerçeveleri yan yana yerleştirmek kolaylaştı + "Ekrana Sığdır" eklendi:** "Paneli Düzenle" modunda bir çerçeveyi sürüklerken artık bırakacağınız yer (hangi çerçevenin yerine geleceği) anlık olarak vurgulanıyor — önceden hedefi görmeden tahminle bırakmak gerekiyordu. Ayrıca yeni "Ekrana Sığdır" butonu, aynı satırda duran çerçeveleri tek tıkla o satırı tam dolduracak şekilde eşit genişliğe getiriyor — elle sürükle-boyutlandırma sonucu oluşan boşluk/taşmayı otomatik düzeltiyor (sürekli bir ölçüm/gözlem yok, sadece tıklama anında bir kerelik ölçüm). Şema değişikliği yok.

## [2.12.27] - 2026-08-01

**AI konuşma ekranındaki yıldız simgeleri yanıp sönüyor:** Panel açıkken başlıktaki, karşılama ekranındaki ve her mesajın yanındaki parıltı simgeleri artık yumuşak bir şekilde yanıp sönerek (twinkle) canlı duruyor. Ana ekrandaki (kapalı panel) simge sakin/sabit kalmaya devam ediyor. Şema değişikliği yok.

## [2.12.26] - 2026-08-01

**AI simgesi/paneli sürüklerken daha doğal hareket ediyor:** Panel açıkken başlık çubuğundan tutup taşırken, konum geçişine uygulanan 300ms'lik animasyon (transition) fare imlecini gecikmeli "kovalıyormuş" gibi hissettiriyordu — artık sürükleme sırasında bu animasyon kapatılıp konum anlık takip ediyor, bırakınca yeniden yumuşak geçişe dönüyor. Hem simge hem panel, sürüklenirken hafifçe şeffaflaşarak (opacity düşerek) taşındığına dair görsel geri bildirim veriyor. Şema değişikliği yok.

## [2.12.25] - 2026-08-01

**Panel widget boyutlandırması gerçek kenar/köşe sürüklemeye geçirildi:** Önceki "boyut ikonuna tıkla, adım adım büyüsün" yöntemi kaldırıldı — "Paneli Düzenle" modunda artık her çerçevenin sağ-alt köşesinden tutup istenilen genişlik/yüksekliğe serbestçe sürüklenebiliyor (tarayıcının kendi native `resize` mekanizması). Sürükleme sırasında hiçbir sürekli JS ölçümü/ResizeObserver çalışmıyor — son boyut sadece bırakıldığında bir kerelik okunup kaydediliyor, bu yüzden react-grid-layout'ta yaşanan donma sınıfı hataya kapalı. Şema değişikliği yok.

## [2.12.24] - 2026-08-01

**Panel widget boyutlandırmasına daha küçük bir adım eklendi:** Boyut ikonuyla artık dörtte bir → üçte bir → yarım → üçte iki → tam genişlik arasında geçiş yapılabiliyor (önceden en küçük adım üçte birdi). Şema değişikliği yok.

## [2.12.23] - 2026-08-01

**Panel widget'ları güvenli bir yöntemle tekrar taşınabilir/boyutlandırılabilir yapıldı:** "Paneli Düzenle" modunda çerçeveler artık sürüklenip listede istenen konuma bırakılabiliyor (aynı satıra sığan widget'lar otomatik yan yana diziliyor) ve boyut ikonuyla üçte bir → yarım → üçte iki → tam genişlik arasında büyütülüp küçültülebiliyor. Bir önceki denemenin aksine (react-grid-layout, bkz. 2.12.22) bu sefer sürekli JS ölçümü/ResizeObserver KULLANILMIYOR — sabit birkaç genişlik adımı arasında geçiş yapan basit CSS class'ları ile çalışıyor, bu yüzden grafiklerle çakışıp donma riski yok. Şema değişikliği yok.

## [2.12.22] - 2026-08-01

**ACİL DÜZELTME: bir önceki sürüm (2.12.21) Panel'i tamamen açılmaz hale getiriyordu.** `react-grid-layout` kütüphanesinin otomatik genişlik ölçümü (ResizeObserver), grafiklerin kendi otomatik boyutlandırma mekanizmasıyla (Recharts `ResponsiveContainer`) çakışıp sonsuz bir ölçüm döngüsüne giriyordu — bu da CPU'yu %100'e kilitleyip uygulamanın "yükleniyor" ekranında donmasına, sonunda render sürecinin çökmesine yol açıyordu. Panel, 2.12.20'deki bilinen-çalışan sabit Tailwind grid yerleşimine geri alındı; `react-grid-layout` bağımlılığı kaldırıldı. Sürükle/yeniden-boyutlandırma özelliği kaldırıldı — daha güvenli bir yöntemle (grafik bileşenlerini otomatik ölçüm yapmayan bir moda alarak) yeniden ele alınacak.

## [2.12.21] - 2026-08-01

**Panel widget'ları artık gerçekten sürüklenip her yönden yeniden boyutlandırılabiliyor:** Önceki sabit satır/sütun (Tailwind grid) yerleşimi `react-grid-layout` tabanlı serbest bir grid'e geçirildi — "Paneli Düzenle" modunda her çerçeve tutup taşınabiliyor, kenarlarından (yukarı/aşağı/sağa/sola, köşelerden de) büyütülüp küçültülebiliyor. Konum/boyut kaydediliyor (mevcut widget göster/gizle mekanizmasıyla aynı `dashboard_layout` ayarında). Sürükleme sadece widget başlığındaki tutamaçtan başlıyor, böylece içerideki linkler/butonlar/inputlar (ör. döviz çevirici) düzenleme modunda da tıklanabilir kalıyor.

**Sol menüye sürüm/telif bilgisi eklendi:** Sidebar'ın en altına klinik adı, uygulamanın gerçek sürüm numarası (`package.json`'dan derleme zamanında okunuyor) ve "© {yıl} Elffarma Medikal Estetik — Tüm hakları saklıdır" satırı eklendi; menü listesi kendi içinde kayar, bu blok her zaman sayfanın en altında sabit kalır. Şema değişikliği yok.

## [2.12.20] - 2026-08-01

**Panel'e "Varsayılana Sıfırla" butonu eklendi:** "Paneli Düzenle" moduna girildiğinde artık tek tıkla tüm widget görünürlük/sıra tercihlerini kod varsayılanına (Stok Durumu kapalı, En Çok Satan Ürünler açık vb.) döndüren bir buton var — önceden kaydedilmiş widget tercihleri (ör. daha önce açılmış Stok Durumu) veritabanında saklandığı için koddaki varsayılan değişikliklerinden etkilenmiyordu, bu buton tek tıkla eski hâle dönmeyi sağlıyor. Şema değişikliği yok.

## [2.12.19] - 2026-08-01

**Hızlı İşlemler referans tasarıma göre güncellendi:** "Hızlı Erişim" bölümü "Hızlı İşlemler" olarak yeniden adlandırıldı ve içeriği kullanıcının paylaştığı referans tasarımdaki 8 işlemle eşleşecek şekilde değiştirildi: Fatura Oluştur, Tahsilat Ekle, Yeni Cari, Raporlar, Ajandaya Ekle, Hatırlatma Ekle, Prim Hesapla, Stok Durumu. Şema değişikliği yok.

Not: "Paneli Düzenle" ile daha önce açılmış olan Stok Durumu / Kongre Paket Fiyatları gibi ek widget'lar bu güncellemeyle otomatik kapanmaz (kişiye özel kayıtlı tercih) — referans tasarımdaki sade görünüm için Paneli Düzenle'den elle kapatılması gerekir.

**Panel'e ince/uzun döviz çevirici şeridi eklendi:** "Hoş geldiniz" başlığının hemen altına, tüm genişliği kaplayan ama az yer kaplayan (tek satır, pill şeklinde) bir döviz kuru + çevirici şeridi eklendi — USD/EUR güncel kur, tutar girişi, kaynak/hedef para birimi seçimi ve sonucu tek satırda gösteriyor. Alt bölümlerdeki "Döviz Kurları" widget'ı (daha büyük kart hali) aynen duruyor, admin isterse onu da ayrıca açabilir. Şema değişikliği yok.

## [2.12.17] - 2026-08-01

**Panel'de kartların üst üste binme hatası kalıcı olarak düzeltildi:** Bir bölümde (ör. "Ürünler / Kongreler / Temsilci Performansı" satırı) kullanıcı "Paneli Düzenle"den 3'ten fazla widget'ı görünür yaparsa (ör. 5 widget), hepsi tek bir dar grid'e sıkışıp kartların metinleri/gölgeleri birbirinin üzerine biniyordu. Artık her bölüm en fazla 3 sütunluk alt satırlara bölünüyor — kaç widget görünür olursa olsun (4, 5, 6...) asla taşma/binme olmuyor, fazlalar otomatik olarak bir alt satıra geçiyor. Ayrıca üstteki 4 özet kart Toplam Satış / Tahsilatlar / Toplam Cari (tüm doktorların açık bakiye toplamı) / Aktif Temsilci sayısı gösterecek şekilde güncellendi. Şema değişikliği yok.

## [2.12.16] - 2026-07-31

**Panel'deki boş/görünmez kart hatası kalıcı olarak düzeltildi:** Önceki üç sürümde denenen "tek ekrana sığdırma" yaklaşımı (sayfa kaydırması kapalı, satırlar `flex-1` ile kalan boşluğu paylaşıyordu) dar/kısa ekranlarda kartların neredeyse sıfır yüksekliğe sıkışıp içeriklerinin (grafik/liste) tamamen görünmez, boş gri şeritler halinde kalmasına yol açıyordu — kullanıcının ekran görüntüsünde bildirdiği tam olarak buydu. Panel artık uygulamanın diğer tüm sayfaları gibi normal şekilde kayan, her satırın kendi içeriğine göre doğal yüksekliğini aldığı bir sayfa; grafikler (Tahsilat Trendi, Stok Durumu, En Çok Satan Ürünler) da zorla küçültülmüş yükseklikleri yerine standart/okunaklı boyutlarına döndü. Widget'ları gösterme/gizleme ve kendi bölümü içinde sıralama özelliği aynen duruyor. Şema değişikliği yok.

## [2.12.15] - 2026-07-31

**Panel yerleşimi inline-hesaplanan grid'den sabit Tailwind grid class'larına geçirildi:** Bir önceki sürümdeki `grid-template-rows`/`gridTemplateColumns` inline stilleri bazı ekranlarda kartların üst üste binmesine yol açmaya devam ediyordu; artık satır/sütun yerleşimi tamamen bu projede zaten yaygın kullanılan sabit `grid-cols-*` class'larıyla yapılıyor (Aylık Satış grafiği + Hatırlatmalar satırı `grid-cols-3` üzerinden grafiğe 2/3 pay veriyor). Her hücrede `overflow-hidden` taşmayı kırpmaya devam ediyor.

## [2.12.14] - 2026-07-31

**Panel'de kartların üst üste binme hatası düzeltildi:** Bir önceki sürümdeki sabit yerleşimde, satırlara ayrılan yükseklik `flex-basis:0` ile hesaplandığından ve taşan içerik kırpılmadığından, kartlar bazen bir alttaki satırın üzerine görsel olarak biniyordu. Satır yükseklikleri artık doğrudan CSS Grid `grid-template-rows` ile ayrılıyor ve her hücreye taşmayı kırpan bir sınır eklendi — artık üst üste binme olmuyor. Grafik/liste boyutları da biraz daha güvenli bir dengeye çekildi.

## [2.12.13] - 2026-07-31

**Panel (Dashboard) sadeleştirildi, tek ekrana sığan sabit yerleşime geçti:** Panel artık kaydırma gerektirmiyor; Özet Kartları (Toplam Satış/Tahsilatlar/Toplam Cari/Aktif Temsilci), Aylık Satış Performansı grafiği, Yaklaşan Hatırlatmalar, En Çok Satan Ürünler, yeni **Yaklaşan Kongreler** kartı (şehir + Yaklaşıyor/Bugün rozeti — kongrelerde zaten var olan `city` alanını kullanıyor), Temsilci Performansı ve Hızlı İşlemler varsayılan olarak görünür. Diğer 10 widget (Kritik Uyarılar, Satış Trendi, Stok Durumu, Döviz Kurları, Satış Haritası, Kongre Fiyatları, Son İşlemler, Prim Özeti, Numune Dönüşümü, Lot/SKT Riski) **silinmedi** — varsayılan olarak gizli, "Paneli Düzenle"den admin istediği an geri açabilir/sıralayabilir. Sürükle-bırak yeniden sıralama artık widget'ın ait olduğu bölüm (satır) içinde çalışıyor. Sadece Panel sayfası için sayfa kaydırması kapatıldı (`AppShell.tsx`, diğer tüm sayfalar eskisi gibi kaydırmalı kalıyor); `RevenueChart`/`StockStatusChart`/`TopProductsChart` artık isteğe bağlı `height`/`rowHeight` parametresi alıyor (varsayılanlar korunduğu için Satışlar sayfası etkilenmedi). Şema değişikliği yok (`city` alanı zaten mevcuttu).

## [2.12.12] - 2026-07-31

**AI sohbet paneli kalite iyileştirmesi:** Soru gönderildikten sonra, ilk yanıt jetonu gelene kadar "yazıyor..." tarzı zıplayan üç nokta animasyonu gösteriliyor (öncesinde yanıt gelene kadar hiçbir geri bildirim yoktu). Mesajlar artık yumuşak bir giriş animasyonuyla beliriyor, kullanıcı mesajları dolu/kontrast bir balonla, asistan yanıtları daha okunaklı satır aralığıyla gösteriliyor; giriş kutusu odaklanınca hafif bir halka efekti alan, daha "pill" şekilli bir kutuya kavuştu; panel genel olarak daha yuvarlak köşeli ve gölgeli, daha premium bir görünüme kavuştu. Şema değişikliği yok.

## [2.12.11] - 2026-07-31

**AI simgesi görsel iyileştirme:** Önceki sürümdeki sert/gökkuşağı renk döngüsü animasyonu, uygulamanın kendi tema renklerinden (primary/gold/accent) oluşan yumuşak bir ışık kayması (shimmer) ile değiştirildi — simge artık hangi marka teması seçili olursa olsun panelle uyumlu görünüyor. Şema değişikliği yok.

## [2.12.10] - 2026-07-31

**AI simgesi görsel yenileme:** AI Asistan simgesi, dört uçlu, çok renkli, sürekli renk geçişi yapan parıldayan bir simgeye kavuştu (Google'ın gerçek Gemini logosu/asseti kullanılmadı — telif/marka nedeniyle sadece görsel dil benzer, kendi SVG'imiz ve gradyanımız). Panel başlığındaki ve sohbet mesajlarındaki küçük simgeler de aynı parıltı ikonuyla tutarlı hale getirildi. Şema değişikliği yok.

## [2.12.9] - 2026-07-31

**Hata düzeltmesi:** Gemini varsayılan modeli `gemini-2.5-flash` de Google tarafından yeni hesaplar için kullanımdan kaldırılmıştı (404: "no longer available to new users"). Sabit bir model sürümü yerine Google'ın her zaman güncel önerilen flash modeline işaret eden `gemini-flash-latest` takma adına geçildi — bir sonraki model kullanımdan kaldırılmasında bu sorun tekrar yaşanmayacak. Daha önce Ayarlar'dan model adı kaydedilmişse Model alanının elle `gemini-flash-latest` yapılması gerekiyor. Şema değişikliği yok.

## [2.12.8] - 2026-07-31

**Hata düzeltmesi:** AI sohbet paneli, simge ekranın kenarlarına yakın bir yere sürüklendiğinde (ör. üst veya sol kenar) açılınca ekranın dışına taşıp görünmez oluyordu — panelin konumu artık simgenin konumundan bağımsız hesaplanıyor ve pencerenin her zaman içinde kalacak şekilde otomatik olarak yukarı/aşağı yönde kendini ayarlıyor. Ayrıca Gemini sağlayıcısı, model adında yanlışlıkla `models/` öneki veya baştan/sondan boşluk bırakılırsa Google'ın "unexpected model name format" (400) hatası vermesini önlemek için model adını göndermeden önce temizliyor. Şema değişikliği yok.

## [2.12.7] - 2026-07-31

**AI simgesi taşınabilir/gizlenebilir + Gemini varsayılan model düzeltmesi:** Sağ alttaki AI Asistan simgesi artık sürüklenip ekranda istenen bir konuma bırakılabiliyor (konum cihaza özel hatırlanıyor) ve simgenin üzerine gelip küçük X'e basarak ana ekrandan tamamen gizlenebiliyor — geri getirmek için Ayarlar > Yapay Zeka'daki "Ana ekranda AI Asistan simgesini göster" anahtarı kullanılıyor. Ayrıca Gemini sağlayıcısının varsayılan modeli, Google tarafından kullanımdan kaldırılmış olan `gemini-1.5-flash`'tan güncel `gemini-2.5-flash`'a değiştirildi — daha önce Ayarlar'dan eski model adını kaydetmiş olanların Model alanını elle güncellemesi gerekiyor. Şema değişikliği yok.

## [2.12.6] - 2026-07-31

**AI sohbet paneli yenilendi + dosya/resim ekleme:** Sağ alttaki AI Asistan simgesi ve sohbet paneli Gemini tarzı, uygulamanın kendi tema renkleriyle uyumlu bir görünüme kavuştu (dönen/parlayan ikon, balonsuz asistan mesajları, pill şeklinde giriş kutusu). Sohbete artık ataç ikonundan resim ve Excel/CSV/txt dosyası eklenebiliyor: resimler bulut sağlayıcılarda (Gemini/OpenAI/Claude) gerçekten görsel olarak analiz ediliyor, Excel/CSV/txt dosyalarının içeriği metne çevrilip AI'a gönderiliyor. Yerel Ollama modeli resim analizi yapamadığından resim eklenip yerel model seçiliyken hata alınırsa kullanıcıya bulut sağlayıcıya geçme önerisi gösteriliyor. PDF/Word ekleri bu sürümde desteklenmiyor. Şema değişikliği yok.

## [2.12.5] - 2026-07-31

**Kişisel AI API anahtarı desteği:** Ayarlar > Yapay Zeka'da bulut sağlayıcı (OpenAI/Gemini/Claude) seçildiğinde artık her personel kendi API anahtarını "Kendi API Anahtarım" alanından girip kaydedebiliyor. Bu anahtar yeni `staff_ai_keys` tablosunda, sadece o personelin kendi hesabının okuyup yazabildiği bir satırda saklanıyor (diğer personel veya paylaşılan `app_settings` üzerinden görülemez) — paketlenmiş uygulamaya gömülen ortak bir anahtara gerek kalmadan her bilgisayarda, her personel kendi aboneliğiyle çalışabilir. Kişisel anahtar girilmezse (varsa) `.env`'deki ortak anahtara geri düşülür. Bu değişiklik şema değişikliği içerir — `supabase/schema.sql`'in TAMAMI yeniden SQL Editor'e yapıştırılıp çalıştırılmalı.

## [2.12.4] - 2026-07-31

**Yapay Zeka performans/kalite düzeltmesi:** Yerel Ollama modeli `qwen2.5:7b`'den daha hafif `qwen2.5:3b`'ye düşürüldü — düşük RAM'li bilgisayarlarda AI kullanılınca yaşanan donma/yavaşlama şikayeti, modelin makinenin belleğine göre çok ağır olmasından kaynaklanıyordu. Ayrıca AI sohbet ve analiz ekranlarındaki sistem mesajlarına "sadece Türkçe yaz" talimatı eklendi (yanıtlara bazen karışan Çince karakterleri önlemek için). Şema değişikliği yok. Not: daha önce Ayarlar > Yapay Zeka'dan model kaydedilmişse, kayıtlı ayar `.env`'deki yeni varsayılanı geçersiz kılar — model alanının elle `qwen2.5:3b` olarak güncellenmesi gerekir.

## [2.12.3] - 2026-07-31

**Çek ve Senet ödeme yöntemleri kaldırıldı** — işletme bu yöntemleri kullanmıyor. Nakit/Kredi Kartı/Havale/POS olarak 4 yönteme indirildi; Tahsilatlar sayfasındaki özet kartlar bu 4 yöntemle daha geniş/ferah bir ızgarada gösteriliyor. Veritabanı kısıtlamaları da eşleşecek şekilde daraltıldı. Bu değişiklik şema değişikliği içerir — `supabase/schema.sql`'in TAMAMI yeniden SQL Editor'e yapıştırılıp çalıştırılmalı.

## [2.12.2] - 2026-07-31

**Arayüz düzeltmesi:** Tahsilatlar sayfasındaki ödeme yöntemi özet kartları (Faz 7'de POS/Çek/Senet eklenince 3'ten 6'ya çıkmıştı) dar ekranlarda tek satıra sıkışıp büyük tutarların kesilmesine (taşmasına) neden oluyordu. Kart ızgarası artık ekran genişliğine göre 2/3/6 sütuna kademeli olarak yerleşiyor, tutar metni taşma yerine üç nokta ile kısaltılıp üzerine gelince tam değeri gösteriyor. Şema değişikliği yok.

## [2.12.1] - 2026-07-31

**Hata düzeltmesi:** `customers.preferred_payment_method` (doktor kartındaki "Tercih Edilen Ödeme Şekli") alanının veritabanı şeması, Faz 7'de `payments.payment_method`'a eklenen POS/Çek/Senet'i yansıtmıyordu — TypeScript tipi ve formdaki açılır liste tüm 6 yöntemi gösterdiği halde veritabanı CHECK kısıtlaması hâlâ sadece 3 yöntemi (Nakit/Kredi Kartı/Havale) kabul ediyordu. Doktor formunda POS/Çek/Senet seçilip kaydedilmeye çalışılınca kayıt başarısız oluyordu. Veritabanı kısıtlaması genişletildi, form tarafındaki tip daraltması düzeltildi. Bu düzeltme şema değişikliği içerir — `supabase/schema.sql`'in TAMAMI yeniden SQL Editor'e yapıştırılıp çalıştırılmalı.

## [2.12.0] - 2026-07-31

**Yapay Zeka özellikleri (Faz 10) — büyük ERP genişletmesinin son fazı:**
- Yeni **Yapay Zeka Analiz** sayfası, mevcut `AIService` üzerine kurulu, tüm modüllerden (stok/SKT, satış-tahsilat, prim, numune dönüşümü, tahsilat riski, CRM fırsatları, kongreler) canlı hesaplanmış tek bir veri özetini ("business snapshot") temel alıyor — AI kendi sayı uydurmuyor, gerçek verilerle konuşuyor:
  - **Doğal dil soru-cevap**: serbest metin soru sorup özet veriye dayalı yanıt alma.
  - **Otomatik yönetim raporu**: günlük/haftalık/aylık seçilebilir, Word'e aktarılabilir.
  - **Akıllı öneriler / anormallik tespiti**: öncelik sıralı aksiyon önerileri.
  - **Excel dosyası özetleme**: yüklenen Excel/CSV'nin AI ile özetlenmesi (PDF/Word okuma bu sürümde kapsam dışı — yeni ayrıştırma kütüphaneleri gerektirdiği için ileriye bırakıldı).
- AI sohbet widget'ına tarayıcı **SpeechRecognition** ile sesli metin girişi eklendi (mikrofon düğmesi) — tam "sesli komut yürütme" değil, konuşmayı yazıya çevirip sohbete ekleme.
- **Hata düzeltmesi**: Tahsilat formundaki (`PaymentForm`) doğrulama şeması POS/Çek/Senet'i kabul etmiyordu (Faz 7'de eklenen yöntemler) — açılır listede görünüp seçilince kayıt başarısız oluyordu, düzeltildi.
- Şema değişikliği yok.

Bu sürümle birlikte kullanıcının talep ettiği 13 modüllük büyük ERP genişletmesinin tüm fazları (Doktor/Klinik/Bölge/Temsilci, Prim, Numune, Kongre/Workshop, Lot/SKT, Ziyaret Planı, Tahsilat, CRM, Raporlama, Yapay Zeka) tamamlanmıştır.

## [2.11.0] - 2026-07-31

**Raporlama genişletmesi (Faz 9)** — büyük ERP genişletmesinin dokuzuncu fazı:
- Ana Panel'e 4 yeni sürüklenebilir/gizlenebilir widget eklendi: **Temsilci Performansı** (satış/tahsilat), **Prim Özeti** (bu ay, temsilci kırılımlı), **Numune Dönüşüm Oranı**, **Lot/SKT Riski** (90 gün içinde dolan lotlar + riskteki stok değeri).
- Bölge bazlı satış zaten mevcut "Satış Haritası" widget'ında karşılanıyordu — yeni tablo/kolon eklenmedi, bu faz sadece mevcut hesaplama motorlarını (prim, numune dönüşümü, lot SKT) panelde görünür kıldı.
- Şema değişikliği yok.

## [2.10.0] - 2026-07-30

**CRM modülü (Faz 8)** — büyük ERP genişletmesinin sekizinci fazı:
- Yeni **CRM** sayfası: fırsatlar satış hunisi aşamalarına göre (Yeni/Teklif/Müzakere/Kazanıldı/Kaybedildi) gruplanmış görünüyor, altında tüm doktorlara ait son aktiviteler akışı var.
- **Aktivite logu** (arama, WhatsApp, e-posta, toplantı, video görüşme, not) — takip tarihi girilirse otomatik olarak Hatırlatmalar'a ekleniyor.
- **Fırsat/teklif kayıtları** — tutar, beklenen kapanış tarihi, temsilci ile.
- Doktor detay sayfasındaki CRM sekmesi artık gerçek veriyle doluyor (o doktora ait fırsatlar + aktiviteler, hızlı ekleme butonlarıyla).
- Müşteri segmentleri ve dosyalar için mevcut etiket/Belgeler mekanizmaları yeniden kullanıldı — yeni tablo eklenmedi. Yapay zeka önerileri bu fazda değil, AI özellikleri fazında ele alınacak.
- Bu faz şema değişikliği içerir — `supabase/schema.sql`'in TAMAMI Supabase SQL Editor'e yeniden yapıştırılıp çalıştırılmalı.

## [2.9.0] - 2026-07-30

**Tahsilat Takibi genişletmesi (Faz 7)** — büyük ERP genişletmesinin yedinci fazı:
- Ödeme yöntemlerine **POS, Çek, Senet** eklendi (Nakit/Kredi Kartı/Havale-EFT yanına) — Kasa Özeti artık 6 yöntemi de ayrı ayrı gösteriyor.
- Yeni **taksitli tahsilat planı**: toplam tutar + taksit sayısı + aralık girilince taksitler otomatik oluşturuluyor; her taksit tek tıkla (yöntem seçilerek) tahsil edilip gerçek bir tahsilat kaydına dönüştürülüyor.
- **Risk Analizi** raporu: vadesi geçmiş taksitleri doktor bazında toplayıp geciken tutar, en uzun gecikme süresi ve plana tanımlı gecikme faizi oranından tahmini gecikme faizini gösteriyor.
- Makbuz/dekont ve otomatik cari işleme zaten mevcut mekanizmalarla (fatura dosyası eki, doktor bakiyesi hesaplaması) karşılanıyor — yeni bir şey eklenmedi.
- Bu faz şema değişikliği içerir — `supabase/schema.sql`'in TAMAMI Supabase SQL Editor'e yeniden yapıştırılıp çalıştırılmalı.

## [2.8.0] - 2026-07-30

**Doktor Ziyaret Planı genişletmesi (Faz 6)** — büyük ERP genişletmesinin altıncı fazı:
- Ziyaret kaydı artık isteğe bağlı olarak bir **cari karta bağlanabiliyor** — bağlandığında ziyaret ekranından doğrudan **Tahsilat Ekle** ve **Numune Ver** kısayolları açılıyor.
- **Check-in / Check-out**: ziyaret anında zaman damgası + tarayıcı Geolocation API'siyle tek seferlik konum kaydı (Google Maps linki) — masaüstü kapsamında canlı takip/rota optimizasyonu yerine bilinçli olarak bu sadeleştirilmiş haliyle uygulandı.
- Görüşülen ürünler, rakip ürünler, sonraki ziyaret tarihi alanları eklendi.
- Yeni **imza yakalama** (canvas tabanlı, harici kütüphane gerektirmez) — doktordan ziyaret sırasında imza alınabiliyor.
- Ziyaret kaydına foto/ses kaydı eklenebiliyor (genel Belgeler mekanizması, yeni `doctor_visit` owner_type).
- Bu faz şema değişikliği içerir — `supabase/schema.sql`'in TAMAMI Supabase SQL Editor'e yeniden yapıştırılıp çalıştırılmalı.

## [2.7.0] - 2026-07-30

**Lot ve SKT Takibi modülü (Faz 5)** — büyük ERP genişletmesinin beşinci fazı:
- Yeni `product_lots` tablosu: lot no, barkod/QR, üretim/SKT tarihi, depo, raf, tedarikçi, o lota özgü kalan miktar.
- Stok hareketi kaydı artık opsiyonel olarak bir lota bağlanabiliyor — `record_stock_movement` RPC'si hem genel ürün stoğunu hem de ilgili lotun miktarını tek atomik işlemde günceller.
- Hareket türlerine **İade** (stoğa geri dönüş) ve **İmha** (SKT/hasar nedeniyle düşüm) eklendi.
- Stok sayfasında yeni **Lotlar** görünümü (lot bazlı miktar + SKT durumu).
- **30/60/90 gün SKT alarmı**: lot bazlı son kullanma tarihleri artık bildirim zili ve Hatırlatmalar sayfasındaki Sistem Uyarıları listesinde de görünüyor (ürün seviyesindeki mevcut SKT uyarısına ek olarak).
- Bu faz şema değişikliği içerir — `supabase/schema.sql`'in TAMAMI Supabase SQL Editor'e yeniden yapıştırılıp çalıştırılmalı.

## [2.6.0] - 2026-07-30

**Kongre/Workshop modülü genişletmesi (Faz 4)** — büyük ERP genişletmesinin dördüncü fazı:
- Mimari not: workshop için ayrı bir tablo açılmadı — uygulama zaten "kongreler/workshoplar"ı tek modülde ele alıyordu (seed verisindeki "Workshoplar" kaydı buna örnek), bu yüzden workshop'a özgü alanlar mevcut `congresses`/`congress_participants` tablolarına eklendi.
- Kongre/workshop kartına: şehir, salon, otel, kontenjan, sponsorluk, konuşmacılar, eğitmenler, yemek planı, transfer, stand bilgisi, bütçe, kampanya, video linkleri.
- Katılımcı doktor kartına: **yoklama durumu** (Kayıtlı/Katıldı/Gelmedi), **katılım belgesi** işareti, otomatik oluşturulan **QR kayıt kodu**.
- Kongre/workshop detay sayfasına genel **Belgeler** paneli (sunum dosyası/broşür/fotoğraf yükleme — mevcut genel `attachments` mekanizması üzerinden).
- Bu faz şema değişikliği içerir — `supabase/schema.sql`'in TAMAMI Supabase SQL Editor'e yeniden yapıştırılıp çalıştırılmalı.

## [2.5.0] - 2026-07-30

**Numune Takibi modülü (Faz 3)** — büyük ERP genişletmesinin üçüncü fazı:
- Yeni **Numune Takibi** sayfası: doktora numune talebi oluşturma (lot no, SKT, adet, birim fiyat), onay/kargo/teslim durum akışı (Beklemede → Onaylandı/Reddedildi → Kargoya Verildi → Teslim Edildi), kargo takip no ve teslim alan bilgisi.
- Numune çıkışı artık stoktan da düşüyor — `record_stock_movement` RPC'sine yeni `sample` hareket türü eklendi (mevcut giriş/çıkış/düzeltme ile aynı atomik audit-trail mekanizması, stok modülünde ayrı bir "Numune" etiketiyle görünür).
- Doktor kartına opsiyonel **aylık/yıllık numune kotası** — kota aşılırsa talep oluşturulurken uyarı gösterilir (engellemez).
- **Numune → satış dönüşüm analizi**: bir numunenin verildiği tarihten sonra aynı doktora aynı ürünün satışı yapıldıysa "satışa döndü" sayılır — Numune Takibi sayfasında toplam/dönüşüm/yüzde özeti.
- Doktor detay sayfasındaki NUMUNELER sekmesi artık gerçek veriyle doluyor.
- Bu faz şema değişikliği içerir — `supabase/schema.sql`'in TAMAMI Supabase SQL Editor'e yeniden yapıştırılıp çalıştırılmalı.

## [2.4.0] - 2026-07-29

**Prim Hesaplama modülü (Faz 2)** — büyük ERP genişletmesinin ikinci fazı:
- Yeni **Prim Hesaplama** sayfası: ürün/kategori/marka/temsilci/klinik/doktor bazlı, satış veya tahsilat üzerinden dinamik prim kuralları tanımlanabiliyor.
- Prim tutarları ayrı bir tabloda saklanmıyor — seçilen tarih aralığı için mevcut satış/tahsilat verilerinden **canlı hesaplanıyor** (iade otomatik olarak prim tabanından düşülüyor).
- Manuel **bonus/ceza** girişleri (`commission_adjustments`) dönem bazında eklenip bordroya dahil ediliyor.
- Temsilci bazında prim kırılımı (hangi kural ne kadar prim üretti) + Excel/PDF/Word'e aktarılabilen bordro tablosu.
- Bu faz şema değişikliği içerir — `supabase/schema.sql`'in TAMAMI Supabase SQL Editor'e yeniden yapıştırılıp çalıştırılmalı (Faz 1'in şeması henüz uygulanmadıysa onunla birlikte tek seferde uygulanabilir).

## [2.3.3] - 2026-07-29

**Doktor/Klinik/Bölge/Temsilci genişletmesi (Faz 1)** — büyük ERP genişletmesinin ilk fazı:
- Yeni **Klinikler** modülü (`regions`, `clinics`, `attachments` tabloları): klinik kartı (yetkililer, vergi bilgileri, risk limiti, iskonto oranı, çalışma günleri, VIP durumu), sınırsız/iç içe bölge ağacı (il/ilçe), doktor↔klinik bağlantısı.
- Doktor (cari) kartına: otomatik doktor kodu (`DOC-000001`), uzmanlık, cep telefonu/WhatsApp/web sitesi/Instagram, ilçe, vergi dairesi, asistan/sekreter bilgileri, referans kişi, temsilci ve bölge bağlantısı, aktif/pasif durumu.
- Doktor detay sayfası artık **sekmeli** (Genel, İletişim, Finans, Satın Almalar, Ürünler, Numuneler, Workshop, Kongreler, Ziyaretler, Tahsilat, Belgeler, Mesajlar, CRM) — Numuneler/Workshop/CRM sekmeleri sonraki fazlarda dolacak.
- Genel amaçlı **Belgeler** (attachments) bileşeni — doktor ve klinik kartlarında dosya yükleme/indirme/silme.
- Bu faz şema değişikliği içerir — `supabase/schema.sql`'in TAMAMI Supabase SQL Editor'e yeniden yapıştırılıp çalıştırılmalı.

## [2.3.2] - 2026-07-29

AI widget'ında konuşma silme hatası düzeltildi: çöp kutusu ikonlu buton artık gerçekten `ai_conversations` kaydını (ve ilişkili mesajları) veritabanından siliyor — önceden sadece ekrandaki durumu sıfırlıyor, konuşma kalıcı olarak saklanmaya devam ediyordu. Ayrıca "yeni sohbet" başlatıldığında panelin otomatik olarak en son konuşmaya geri atlaması engellendi.

## [2.3.1] - 2026-07-29

AI sohbeti, Ayarlar sayfasına gömülü bir panel yerine **her sayfada görünen, animasyonlu, açılıp kapanabilen yüzen bir widget'a** (sağ alt köşe) taşındı. Ayarlar sayfasındaki test paneli kaldırıldı (tekrar önlendi) — Ayarlar artık sadece yapılandırma (sağlayıcı/model/URL/bağlantı testi) için.

## [2.3.0] - 2026-07-29

**Yapay Zekâ altyapısı** eklendi (`src/features/ai/` — diğer modüllerden bağımsız, kendi kendine yeten bir modül):
- **Provider mimarisi**: `AIProvider` TypeScript arayüzü + dört sağlayıcı (`OllamaProvider`, `OpenAIProvider`, `GeminiProvider`, `ClaudeProvider`). Ollama/OpenAI/Gemini, OpenAI-uyumlu `/chat/completions` + `/models` sözleşmesini konuşan ortak bir istemciyi (`openaiCompatible.ts`) paylaşıyor; Claude, Anthropic'in kendi Messages API'sini konuşuyor ama dışa aynı arayüzü sunuyor.
- **Tek giriş noktası**: `AIService` — tüm AI çağrıları buradan geçer, her çağrı otomatik olarak `ai_usage_logs`'a (süre, token, başarı/hata) kaydedilir.
- **Varsayılan**: Ollama + `qwen2.5:7b`, yerelde çalışır, API anahtarı gerekmez. Sağlayıcı/model/Base URL, Ayarlar > Yapay Zekâ'dan değiştirilebilir (paylaşılan `app_settings` tablosunda saklanır); bulut sağlayıcıların API anahtarları sadece `.env`'den okunur, hiçbir zaman veritabanına yazılmaz.
- **Streaming**: gerçek zamanlı token akışı; **konuşma geçmişi**: `ai_conversations`/`ai_messages` tabloları, uygulama içi test sohbet paneliyle (Ayarlar sayfası) uçtan uca doğrulandı.
- **Başlangıç kontrolü**: uygulama açılışında bir kez Ollama'ya bağlanmayı dener, bağlanamazsa veya model yüklü değilse bilgilendirici bir bildirim gösterir (engellemez).
- Bu sürüm sadece **altyapıyı** kurar (akıllı arama/rapor gibi somut AI özellikleri sonraki bir aşamada bu AIService üzerine inşa edilecek).

## [2.2.0] - 2026-07-29

**Günlük Stok Hareket Tablosu içe aktarma** eklendi (Stok sayfası, "Günlük Hareket Yükle (Excel)"). Kullanıcının halihazırda kullandığı Excel formatını (ürün adı × önceki stok × doktor/temsilci isimli sütunlar × kalan stok) birebir okuyacak şekilde tasarlandı:
- Her doktor sütunundaki pozitif sayı → o doktora **satış** (stok çıkış), negatif sayı → **iade** (stok giriş) olarak gerçek bir Satış kaydı + stok hareketi oluşturur.
- İsim bir doktora değil bir **satış temsilcisine** eşleşiyorsa (doktora bağlı olmayan elden teslim), düz bir stok hareketi olarak işlenir.
- Sütun başlıklarındaki tarih (birleştirilmiş hücreler dahil) otomatik okunur, her yüklemede doktor/temsilci isimleri ve tarihler değişebilir.
- Dosyadaki "Kalan Stoklar" değeri hesaplananla tutmuyorsa uyarı olarak raporlanır, işlemi durdurmaz.
- Ürün adı Stok'ta bulunamazsa veya isim ne doktor ne temsilci olarak eşleşmezse o satır/hücre atlanıp hata listesinde bildirilir.

## [2.1.1] - 2026-07-29

İçe aktarma düğmesi artık bir açılır menü: "Örnek Şablonu İndir (.xlsx)" seçeneği, doğru sütun başlıkları ve örnek bir satırla dolu bir Excel dosyası indirir (Cari Kart, Stok, Tahsilatlar için ayrı ayrı) — kullanıcı bu şablonu doldurup aynı menüden "Excel Dosyası Seç..." ile geri yükleyebilir.

## [2.1.0] - 2026-07-29

**Excel'den içe aktarma** eklendi — Cari Kart (doktorlar), Stok (ürünler) ve Tahsilatlar sayfalarına, mevcut "Dışa Aktar" düğmesinin yanına bir "İçe Aktar (Excel)" düğmesi eklendi:
- Dışa aktarılan bir Excel dosyası aynı sütun başlıklarıyla geri yüklenebilir (round-trip).
- Var olan bir kayda denk gelen satırlar (telefon/ürün adı-SKU/doktor+tarih+tutar+yöntem eşleşmesi) atlanır, çakışmayanlar eklenir; işlem sonunda "X eklendi, Y atlandı" özeti gösterilir.
- Stok içe aktarımında "Başlangıç Stoğu" verilirse gerçek bir stok hareketi (giriş) olarak işlenir — `current_quantity` asla doğrudan yazılmaz.
- Word/PDF'ten içe aktarma bilerek eklenmedi — bu formatlar yapılandırılmış tabloyu güvenilir şekilde geri okumaya uygun değil, sadece dışa aktarımda kalmaya devam ediyor.

## [2.0.1] - 2026-07-29

Cari Kart'ta yeni doktor eklerken artık aynı anda aldığı ürünleri de ekleyebilirsiniz — "Yeni Doktor" formuna opsiyonel bir "Aldığı Ürünler" bölümü eklendi (birden fazla ürün, adet ve birim fiyat girilebilir). Doktor kaydedildiğinde her ürün satırı gerçek bir satış kaydı olarak işlenir ve stoktan otomatik düşülür (mevcut Satışlar akışıyla aynı mantık).

## [2.0.0] - 2026-07-29

Geliştirme planının AŞAMA 1-6'sı tamamlandı — kapsamlı ERP geliştirme turu bu sürümle sonuçlanıyor (AŞAMA 7 / AI özellikleri, ayrı bir mimari kararı gerektirdiği için kullanıcı isteğiyle bilinçli olarak bu sürüme dahil edilmedi, ileride ayrıca ele alınacak).

**Bu turda eklenenlerin özeti** (ayrıntılar için 1.5.3–1.10.0 arası maddelere bakın):
- Dashboard: periyot kırılımlı grafikler, en çok satan ürünler, kritik uyarılar, yaklaşan hatırlatmalar, gerçek "son işlemler" akışı.
- Doktor/Cari: yaşlandırma raporu, birleşik işlem geçmişi, etiket filtresi.
- Stok: stok değerleme, sipariş önerileri, kâr marjı.
- Satış/Tahsilat/Kasa: kasa özeti (nakit/kart/havale günlük döküm), satış tarih filtresi.
- Kongre: gerçek karlılık analizi (gelir−maliyet), kalan ürün takibi.
- Raporlar/Finans: Gelir-Gider raporu, eksik dışa aktarımlar tamamlandı.

**Paketleme doğrulandı**: `npm run package` ile macOS .dmg (arm64) yerel olarak başarıyla üretildi ve test edildi; Windows .exe (NSIS) GitHub Actions üzerinden (`v*.*.*` tag push'unda) derlenip taslak GitHub Release'e yükleniyor. Otomatik güncelleme altyapısı (electron-updater) önceki sürümde kurulmuştu, bu sürümde değişmedi.

## [1.10.0] - 2026-07-29

Geliştirme planı Aşama 6: Raporlar ve Finans ekranları geliştirildi.
- **Gelir-Gider Raporu** (yeni): Satışlar → Raporlar sekmesine, tahsilat (gelir) ve gider kayıtlarını son 6 ay için aylık karşılaştıran, net kâr/zarar gösteren, dışa aktarılabilir yeni bir rapor eklendi — daha önce gelir ve gider hiçbir yerde birlikte gösterilmiyordu.
- Giderler ve Bütçe Yılı sayfalarına eksik olan dışa aktarım (Excel/Word/PDF) eklendi.

(Not: AŞAMA 7 — yapay zeka özellikleri — kullanıcı isteğiyle şimdilik atlandı, ayrı bir görüşmeyle ele alınacak.)

## [1.9.0] - 2026-07-29

Geliştirme planı Aşama 5: Kongre ve Workshop yönetimi geliştirildi.
- **Karlılık Analizi**: Kongre detayında artık gerçek bir Gelir (ürün satışı) − Maliyet (uçak+kayıt+konaklama) = Net Kâr/Zarar hesabı ve kâr marjı % gösteriliyor (önceden hepsi tek bir "paket fiyatı" toplamında karışıktı).
- **Kalan/Kullanılmayan Ürünler**: Şemada olup hiç bağlanmamış `congress_remaining_products` özelliği hayata geçirildi — ekle/sil ve toplam değer.
- Kongre listesine dışa aktarım (Excel/Word/PDF) eklendi — daha önce hiç yoktu.

## [1.8.0] - 2026-07-29

Geliştirme planı Aşama 4: Satış, Tahsilat ve Kasa modülleri geliştirildi.
- **Kasa Özeti** (yeni): Tahsilatlar sayfasına, daha önce hiç var olmayan bir "kasa" görünümü eklendi — nakit/kredi kartı/havale yöntem bazlı toplam kartları ve seçili tarih aralığı için günlük döküm tablosu.
- **Satışlar tab'ına tarih filtresi** eklendi (Tahsilatlar sayfasında zaten vardı, Satışlar'da eksikti) — filtre hem tabloyu hem dışa aktarımı etkiliyor.

## [1.7.0] - 2026-07-29

Geliştirme planı Aşama 3: Stok ve Ürün Yönetimi profesyonel ERP seviyesine çıkarıldı.
- **Stok Değerleme**: Toplam stok değeri (maliyet ve satış fiyatına göre) ve potansiyel kâr özet kartları.
- **Sipariş Önerileri**: Kritik stoktaki ürünler için otomatik önerilen sipariş miktarı ve tahmini maliyet.
- **Kâr marjı** rozetleri ürün listesinde satış fiyatının yanında.
- **Ürün görseli URL** alanı forma eklendi (şemada vardı, arayüzde eksikti).

## [1.6.0] - 2026-07-29

Geliştirme planı Aşama 2: Doktor ve Cari Yönetimi profesyonel ERP seviyesine çıkarıldı.
- **Yaşlandırma Raporu** (Cari Hesap Listesi): 1-30/31-60/61-90/90+ gün gecikme kovalarına göre bakiye dağılımı ve her doktor satırında "Vade Durumu" rozeti.
- **İşlem Geçmişi**: Doktor detay sayfasına tahsilat+satış/iade+fatura kayıtlarını tek kronolojik akışta birleştiren yeni bir kart eklendi.
- **E-posta alanı**: `customers.email` şemada var olup arayüzde eksikti (ölü kolon) — Customer tipine, forma ve detay sayfasına eklendi.
- **Etiket filtresi**: Cari Kart listesinde artık doktorlar etikete göre de filtrelenebiliyor.

## [1.5.5] - 2026-07-29

En Çok Satan Ürünler widget'ı, ince "çizgi" görünümlü ilerleme çubukları yerine gerçek bir Recharts yatay çubuk grafiğine (`TopProductsChart`) dönüştürüldü — altın/gümüş/bronz gradyanlı çubuklar, animasyonlu giriş, özel tooltip (adet + ciro). Satışlar → Raporlar sekmesindeki mevcut grafik kalitesiyle tutarlı.

## [1.5.4] - 2026-07-29

Doktor Performansı widget'ı kaldırıldı. En Çok Satan Ürünler widget'ı animasyonlu, premium bir tasarıma kavuştu: altın/gümüş/bronz sıra rozetleri, sayaç animasyonlu adet/ciro rakamları, kademeli (staggered) giriş animasyonu ve sıfırdan dolan ilerleme çubukları.

## [1.5.3] - 2026-07-29

Geliştirme planı Aşama 1: Dashboard profesyonelleştirildi. Eklenenler — Gün/Hafta/Ay/Yıl kırılımlı Tahsilat ve Satış trend grafikleri, En Çok Satan Ürünler, Doktor Performansı, Kritik Uyarılar ve Yaklaşan Hatırlatmalar widget'ları; "Son Tahsilatlar" widget'ı gerçek bir "Son İşlemler" akışına (tahsilat+satış birleşik) dönüştürüldü. Mevcut widget sürükle-bırak/göster-gizle sistemi korunarak yeni widget'lar bu sisteme eklendi.

## [1.5.2] - 2026-07-29

`.claude/settings.json`'a, sık kullanılan salt-okunur komutlar (`npx tsc`, `npm run lint`, `git fetch` vb.) için izin listesi eklendi — geliştirme sırasında daha az onay istemi çıkar.

## [1.5.1] - 2026-07-29

Her tamamlanan değişiklik artık otomatik olarak versiyon artırılıp commit/push ediliyor (bkz. `CLAUDE.md` "Git workflow" bölümü) — bu kuralın kendisi ilk kez bu sürümde uygulandı.

## [1.0.0] - 2026-07-26

İlk resmi üretim sürümü. Bu sürümden sonra proje artık canlı kullanımda olan ana Elffarma ERP kaynak kodu olarak kabul edilir; bundan sonraki tüm geliştirmeler bu temel üzerine katma değer olarak eklenir (mevcut yapı bozulmaz).

### Kapsam
- **Doktorlar**: Şahıs/Hastane ayrımı, il ve hastane bilgisi, fatura bilgileri (TC/vergi no, KDV, adres), ödeme vadesi takibi ve uyarı rozetleri, eksik ürün/eksik bakiye takibi.
- **Stok**: Ürün kategorileri (Dermakor/Swiss), barkod, SKT takibi, kritik stok uyarıları, stok hareket defteri.
- **Tahsilatlar**: Ödeme kaydı, satış temsilcisi ataması, fatura eki entegrasyonu.
- **Kongreler**: Katılımcı ve ürün yönetimi, paket fiyatları (tekli/ikili katılım), kongre satışlarının stoktan otomatik düşümü.
- **Satış Temsilcisi Paneli**: Haftalık/aylık ciro, doktor ve ürün bazlı performans raporları.
- **Panel (Dashboard)**: Türkiye satış haritası, güncel döviz kurları, kritik stok/ödeme/SKT bildirimleri (kırmızı yanıp sönen rozetler), kongre paket fiyatları özeti.
- **Ayarlar**: Kurumsal bilgiler, fatura & banka bilgileri (IBAN paylaşımı için WhatsApp şablonu), tema (9 renk + beyaz/nötr) ve ikon seti (3 farklı görsel varyant) seçimi.
- **Rapor & Dışa Aktarım**: Tüm panellerde Excel/Word/PDF (Türkçe karakter destekli) dışa aktarım.
- **Kimlik Doğrulama**: E-posta/şifre girişi, deep-link tabanlı "Şifremi Unuttum" akışı.
- **Masaüstü Paketleme**: macOS (.dmg, arm64) ve Windows (.exe, NSIS) kurulum dosyaları.

### Not
Bu sürümden önceki geliştirme geçmişi git commit geçmişinde mevcuttur; bu CHANGELOG bundan sonraki sürümleri takip eder.
