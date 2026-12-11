# 🕌 Vakit Rehberim (v1.3.5)

**Vakit Rehberim**, Türkiye'nin 81 il ve tüm ilçeleri için internet bağlantısına ihtiyaç duymadan çalışan, çevrimdışı namaz vakti hesaplama motoruna sahip modern bir **Web (PWA)** ve **Android** ibadet rehberidir.

---

## ✨ Neler Yeni? (v1.3.5 Sürüm Notları)

- **🔇 Namaz Vaktinde Otomatik Sessize Alma (DND / Rahatsız Etmeyin):** Vakit girdiğinde veya ezandan belirlediğiniz süre (0–15 dk) sonra telefonu otomatik sessize alır; namaz süresi (15–45 dk) bittiğinde eski ses profiline geri döndürür.
- **📅 Kaza Namazı "Otomatik Planlayıcı" (`kaza.html`):** Günlük kaza hedefinize göre toplam borcunuzun tam hangi tarihte biteceğini hesaplar ve vakit namazlarından 30 dakika sonra *"Şimdi 1 kaza kılarsan bitiş tarihin öne çekiliyor"* motivasyon bildirimi gönderir.
- **☀️ Kıble + Güneş & Ay Hizası (`kible.html`):** Manyetik pusula sensörü olmayan veya şaşan telefonlar için seçili konum ve saate göre Güneş ile Ay'ın gökyüzündeki gerçek açısını hesaplayıp sensörsüz kıble hizalama sunar.
- **⏰ Otomatik Uyku & Sabah Namazı Uyandırma Koruyucusu:** Gece `00:00 – 04:30` arasında ekran kilitli kaldığında uyuyakaldığınızı algılar ve sabah namazını kaçırmamanız için İmsak veya Güneş vaktine göre otomatik yedek alarm kurar.
- **🧳 GPS'siz Yolcu (Seferi) Modu Otomatiği:** Konum izni istemeden, yaşadığınız şehirden **90 km veya daha uzak** bir il/ilçe seçtiğinizde otomatik devreye girerek 4 rekâtlık farzların 2 rekât kılınacağını hatırlatır.
- **🕌 Cuma & Bayram Modu (Canlı Diyanet Hutbesi & Cami Sessizliği):** Cuma günleri güncel Diyanet Cuma Hutbesi özetini ve PDF bağlantısını gösterir; DND açıksa Cuma namazında ezandan 15 dakika önce telefonu otomatik sessize alır.
- **📖 Kur'an Okuma Hızı, Hatim Bitiş Hesaplayıcı & Fotoğrafla Sayfa Tanıma (`hatim.html`):** Günlük ayırdığınız süre ve sayfa okuma hızınıza göre (600–606 sayfalık Mushaf seçenekleriyle) hatim bitiş tarihini hesaplar; Mushaf sayfasının fotoğrafını çektiğinizde Latin (`0–9`) ve Arapça (`٠–٩`) rakamları tanıyıp kaldığınız sayfayı otomatik işaretler.
- **👨‍👩‍👧‍👦 Aile & Grup Vakit & Hatim Takibi (`aile.html`):** Sunucu veya üyelik gerektirmeden **4 haneli oda kodu** ile aile bireylerinin 30 cüzü paylaşmasını ve birbirine vakit hatırlatması göndermesini sağlar.
- **🖼️ Vakit Arka Plan Resim Değiştirici:** Ayarlar menüsünden her vakit için galeriden özel arka plan görseli seçme ve tek tuşla sıfırlama desteği eklendi.
- **📿 Esmaül Hüsna (99 İsim) & Tek Tuşla Zikirmatik Aktarımı (`esma.html`):** 99 ismin tamamı Arapça yazılışı, okunuşu, anlamı ve ebced hedefiyle doğrudan Zikirmatik ekranına aktarılır.
- **📜 İslami Tarihte Bugün & Kalibre Edilmiş Hicri Takvim:** Diyanet hilal gözlem takvimiyle uyumlu Hicri tarih ve her güne özel İslam tarihi dönüm noktaları.
- **🔐 İmzalı Release APK:** GitHub Actions derleme hattı Android 6.0+ (API 23+) uyumlu imzalı `app-release.apk` üretir.

---

## 🚀 Temel Özellikler

1. **%100 Çevrimdışı Vakit Motoru:** 81 il ve tüm ilçelerin vakitleri cihaz içinde hesaplanır; internet olmasa dahi kesintisiz çalışır.
2. **Canlı Ana Ekran Widget'ı:** Günün 6 vaktini, Miladi ve Hicri tarihi, canlı saati ve bir sonraki vakte kalan süreyi ana ekranda gösterir.
3. **Sessiz ve Görünür Sabit Bildirim Servisi:** Bildirim panelinde sonraki vakte kalan süreyi ve günün tüm vakitlerini tek bakışta sunar.
4. **Gerçek Kıble Pusulası + Güneş/Ay Hizası (`kible.html`):** Hem manyetometre sensörüyle hem de sensörsüz gökyüzü hizalamasıyla Kâbe yönünü derece hassasiyetiyle gösterir.
5. **Hedefli LCD Zikirmatik (`zikir.html`):** Hedef belirleme, titreşim geri bildirimi, ilerleme kaydı ve Esmaül Hüsna entegrasyonu içerir.
6. **Dini Günler ve Geceler Takvimi (`dini_gunler.html`):** Kandiller, üç aylar, bayramlar ve mübarek geceleri listeler ve bildirim hatırlatıcısı kurar.

---

## 📂 Proje Yapısı

```text
vakit-rehberim/
├── index.html              # Ana ekran (Vakitler, geri sayım, Seferi & Cuma/Bayram rehberi, ayarlar)
├── hatim.html              # Kur'an okuma hızı ölçer, hatim bitiş hesaplayıcı ve OCR sayfa tanıma
├── aile.html               # 4 haneli oda kodlu P2P Aile & Grup 30 Cüz hatim paylaşımı
├── esma.html               # 99 Esmaül Hüsna listesi ve Zikirmatik aktarımı
├── kaza.html               # Kaza namazı çizelgesi ve takvimli borç bitirici planlayıcı
├── kible.html              # Sensör + Güneş/Ay hizalı Kıble pusulası
├── zikir.html              # Hedefli Zikirmatik
├── dini_gunler.html        # Dini günler ve geceler takvimi
├── manifest.json           # PWA yapılandırması
├── sw.js                   # Çevrimdışı Service Worker önbellek yönetimi
├── css/
│   └── style.css           # Vakit bazlı dinamik tema ve arayüz stilleri
├── js/
│   ├── app.js              # Ana uygulama mantığı, DND, Seferi, Cuma hutbesi, widget ve bildirimler
│   ├── esma_tarih.js       # 99 Esmaül Hüsna veritabanı ve İslami Tarihte Bugün kronolojisi
│   └── ...                 # İl/ilçe ve vakit hesaplama verileri
├── icons/
│   └── icon-512.png        # Uygulama ve bildirim ikonu
└── .github/workflows/
    └── apk.yml             # Capacitor + Native Android Java bileşenleri + İmzalı APK derleme hattı
```

---

## 🛠️ Kurulum ve Derleme

### Web (PWA) Olarak Kullanım
Depoyu GitHub Pages üzerinden yayınlayabilir veya herhangi bir statik sunucuda doğrudan `index.html` dosyasını açarak tarayıcıdan *"Ana Ekrana Ekle"* seçeneğiyle uygulama gibi kullanabilirsiniz.

### Android APK Derleme (GitHub Actions)
1. Depoda yapılan her `push` işleminde veya **Actions → Android Imzali APK Derle** sekmesinden manuel tetiklendiğinde GitHub Actions otomatik olarak çalışır.
2. Capacitor projeyi Android'e dönüştürür; native widget (`VakitWidgetProvider.java`), sabit bildirim servisi (`VakitForegroundService.java`), otomatik sessize alma (`DndReceiver.java`), uyku koruyucusu (`UykuKoruyucuReceiver.java`, `SabahAlarmReceiver.java`) ve kaza sorusu alıcılarını (`VakitSoruReceiver.java`, `KazaActionReceiver.java`) projeye entegre eder.
3. İşlem tamamlandığında **Artifacts** bölümünden **`Vakit-Rehberim-v1.3.5-Imzali`** paketini indirip Android 6.0 (API 23) ve üzeri tüm cihazlara kurabilirsiniz.

---

## 🔜 Sıradaki Eklenecekler (v1.3.9)

- **🏠 Misafir / Ev Sahibi Kıble Paylaşım Kartı:** Eve veya iş yerine gelen misafirler *"Kıble ne tarafta?"* diye sorduğunda pusulayla uğraşmak yerine, kullanıcının bir kere evinin/iş yerinin krokisine göre işaretlediği kayıtlı oda kıble yönünü (örneğin *"Salondaki televizyon ünitesinin sağ çaprazı"*) tek tuşla gösteren kişisel not/kroki kartı.

- **🧮 Kaza Namazı "Hızlı Hesap Sihirbazı" (Yaş & Tarih Bazlı):** Kullanıcının ergenlik yaşını ve düzenli namaza başladığı yılı girdiğinde aradaki yılları otomatik hesaplayıp *"Toplam X yıllık, yani her vakitten Y adet kaza borcun var"* sonucunu çıkaran ve otomatik çeteleye aktaran tek seferlik hesaplama sihirbazı.

- **🖥️ Eski / İkinci Telefon İçin "Duvar / Masa Saati" Modu (Always-On Display / Vakitmatik):** Evde, okulda veya dükkânda kullanılmayan yedek bir telefonu şarja takıp masaya koyduğunda; ekranı hiç kapatmadan devasa dijital saat, sıradaki ezan vakti ve kalan süreyi gösteren tam ekran Mescit / Masa Panosu modu.

- **📚 Fıkıh & İlmihal "Hızlı Durum Kartları" (Diyanet Fetva Modu):** Uzun metinler okumak yerine günlük hayatta en sık takılınan sorulara (*"Uçakta/otobüste namaz nasıl kılınır?"*, *"Seferilik hesabı nasıl yapılır?"*, *"Teyemmüm hangi durumda alınır?"* gibi) 2 cümlelik net cevap veren hızlı kartlar ve Diyanet kaynaklı fetva arama modu.

- **🔊 Kıble Sesli Sinyal Bulucu (Görme Engelliler ve Karanlık Ortam İçin):** Ekrana hiç bakmadan telefonu çevirdikçe Kâbe yönüne yaklaştıkça hızlanan radar bip sesi ve titreşim frekansı verip tam `0°` açıyı bulduğunda kesintisiz onay tonu çalan radar modu.

- **⏯️ Oto-Duraklatan Medya & Ses Kontrolü (Vakit Gelince Videoyu/Müziği Durdur):** Kullanıcı telefonunda YouTube, müzik veya oyun açıkken ezan vakti girdiği an arka plandaki sesi otomatik duraklatıp ezan bitince (veya 3 dakika sonra) kaldığı yerden devam ettiren akıllı medya koruyucusu.

- **🏔️ Şehir / Rakım Bazlı İmsak & İftar Farkı Karşılaştırıcı:** Yüksek binalarda oturanlar veya yayla/dağlık bölgeye çıkanlar için bulundukları rakıma göre güneşin gerçek batış/doğuş farkını gösteren ve başka bir şehirdeki yakınlarının iftar/ezan saatini aynı ekranda yan yana kıyaslayan çift şehir görünümü.

---

## 📄 Lisans

Bu proje **NovaLang (`novalang-dev`)** tarafından açık kaynak olarak geliştirilmiştir.