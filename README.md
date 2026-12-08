# 🕌 Vakit Rehberim (v1.3.0)

**Vakit Rehberim**, Türkiye'nin 81 il ve tüm ilçeleri için internet bağlantısına ihtiyaç duymadan çalışan, çevrimdışı namaz vakti hesaplama motoruna sahip modern bir **Web (PWA)** ve **Android** ibadet rehberidir.

---

## ✨ Neler Yeni? (v1.3.0 Sürüm Notları)

- **📿 Esmaül Hüsna (99 İsim) & Tek Tuşla Zikirmatik Aktarımı (`esma.html`):** Allah'ın 99 isminin tamamı Arapça yazılışı, Türkçe okunuşu, anlamı ve ebced zikir sayısıyla listelenir. Herhangi bir ismin yanındaki zikir butonuna dokunulduğunda o ismin adı ve ebced hedefi doğrudan **Zikirmatik** ekranına aktarılır.
- **📋 Kaza Namazı Çizelgesi (`kaza.html`) & Akıllı Bildirim Entegrasyonu:** Sabah, Öğle, İkindi, Akşam, Yatsı ve Vitir namazları için borç takibi sunar.
  - **Bildirimden Otomatik Ekleme:** Vakit girdiğinde (örneğin Akşam vakti girdiğinde) bildirim panelinde *"Akşam vakti girdi. İkindi namazınızı kıldınız mı?"* sorusu ve **Evet / Hayır** butonları çıkar. **Hayır** butonuna basıldığında uygulamayı açmaya gerek kalmadan ilgili vakit kaza çizelgesine `+1` olarak eklenir.
  - **Esnek Manuel Kontrol:** Çizelgedeki `+` ve `−` butonlarıyla, sayının üzerine dokunup doğrudan rakam yazarak veya `+1 Gün / +30 Gün` toplu ekleme kısayollarıyla kaza borçları kolayca düzenlenebilir.
- **📜 İslami Tarihte Bugün:** Ana ekranda her gün için İslam ve Türk-İslam tarihindeki gerçek dönüm noktalarını (Bedir, Mekke'nin Fethi, Kudüs'ün Fethi, İstanbul'un Fethi vb.) gösteren kronolojik bilgi kartı eklendi.
- **📍 Yakındaki Camiler:** Yan menüdeki **Yakındaki Camiler** seçeneği cihazın mevcut konumuyla harita uygulamasını (`geo:0,0?q=cami`) doğrudan açacak şekilde aktif hale getirildi.
- **🗓️ Kalibre Edilmiş Hicri Takvim:** Hicri tarih hesaplaması Diyanet İşleri Başkanlığı hilal gözlem takvimiyle tam uyumlu hale getirildi.
- **📱 Android 6.0+ Uyumlu Sabit Bildirim & Ana Ekran Widget'ı:** Bildirim panelindeki satır araları özel native düzen (`sabit_bildirim.xml`) ile ayrıştırıldı; eski Android 6 cihazlarda geri sayımın eksiye düşmesi engellenerek kalan süre net biçimde (`X sa Y dk kaldı`) gösterildi.
- **🔐 İmzalı Release APK:** GitHub Actions derleme hattı imzalı `app-release.apk` üretecek şekilde güncellendi.

---

## 🚀 Temel Özellikler

1. **%100 Çevrimdışı Vakit Motoru:** 81 il ve tüm ilçelerin vakitleri cihaz içinde hesaplanır; internet olmasa dahi kesintisiz çalışır.
2. **Canlı Ana Ekran Widget'ı:** Günün 6 vaktini, Miladi ve Hicri tarihi, canlı saati ve bir sonraki vakte kalan süreyi ana ekranda gösterir.
3. **Sessiz ve Görünür Sabit Bildirim Servisi:** Bildirim panelini aşağı çektiğinizde sonraki vakte kalan süreyi ve günün tüm vakitlerini tek bakışta sunar (Ayarlar menüsünden açılıp kapatılabilir).
4. **Gerçek Kıble Pusulası (`kible.html`):** Cihazın manyetometre ve yön sensörlerini kullanarak Kâbe yönünü derece hassasiyetiyle gösterir.
5. **Hedefli LCD Zikirmatik (`zikir.html`):** Hedef belirleme, titreşim geri bildirimi, ilerleme kaydı ve Esmaül Hüsna entegrasyonu içerir.
6. **Dini Günler ve Geceler Takvimi (`dini_gunler.html`):** Kandiller, üç aylar, bayramlar ve mübarek geceleri listeler ve bildirim hatırlatıcısı kurar.

---

## 📂 Proje Yapısı

```text
vakit-rehberim/
├── index.html              # Ana ekran (Vakitler, geri sayım, Hicri takvim, Tarihte Bugün)
├── esma.html               # 99 Esmaül Hüsna listesi ve Zikirmatik aktarımı
├── kaza.html               # Kaza namazı çizelgesi (Manuel + bildirim entegrasyonlu)
├── kible.html              # Sensör destekli Kıble pusulası
├── zikir.html              # Hedefli Zikirmatik
├── dini_gunler.html        # Dini günler ve geceler takvimi
├── manifest.json           # PWA yapılandırması
├── sw.js                   # Çevrimdışı Service Worker önbellek yönetimi
├── css/
│   └── style.css           # Vakit bazlı dinamik tema ve arayüz stilleri
├── js/
│   ├── app.js              # Ana uygulama mantığı, Hicri dönüşüm, widget ve bildirim senkronizasyonu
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
2. Capacitor projeyi Android'e dönüştürür; native widget (`VakitWidgetProvider.java`), sabit bildirim servisi (`VakitForegroundService.java`) ve kaza sorusu alıcılarını (`VakitSoruReceiver.java`, `KazaActionReceiver.java`) projeye entegre eder.
3. İşlem tamamlandığında **Artifacts** bölümünden **`Vakit-Rehberim-v1.3.1-Imzali`** paketini indirip Android 6.0 (API 23) ve üzeri tüm cihazlara kurabilirsiniz.

---

## 📄 Lisans

Bu proje **NovaLang (`novalang-dev`)** tarafından açık kaynak olarak geliştirilmiştir.
