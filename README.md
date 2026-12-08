# 🕌 Vakit Rehberim (v1.2.0)

**Vakit Rehberim**, internet bağlantısına ihtiyaç duymadan tamamen cihaz üzerinde çalışan, T.C. Diyanet İşleri Başkanlığı hesaplama yöntemleriyle birebir uyumlu, ultra hafif, reklamsız ve modern bir **Namaz Vakitleri, Kıble Pusulası, Zikirmatik ve Ramazan İmsakiyesi** uygulamasıdır. 

Hem tarayıcı üzerinden kurulan **PWA (Progressive Web App)** olarak hem de **Android 6.0+ (API 23+)** destekli yerel **Android APK** paketi olarak çalışacak şekilde tasarlanmıştır.

---

## 🎯 Projenin Amacı ve Mimarisi

Piyasadaki pek çok vakit uygulamasının aksine **Vakit Rehberim**, vakitleri göstermek veya bildirim göndermek için uzak sunuculara (API) bağımlı değildir:
1. **Sıfır Sunucu Bağımlılığı:** Vakitler uzak bir sunucudan çekilmez; `js/motor.js` içerisindeki astronomik güneş açısı formülleri ve `js/db.js` içerisindeki il/ilçe koordinat + Diyanet sapma katsayıları kullanılarak anlık ve çevrimdışı olarak hesaplanır.
2. **Kesintisiz Yerel Alarm Sistemi:** Uygulama kapalıyken veya cihazda internet yokken bile Android'in yerel `AlarmManager` ve `LocalNotifications` altyapısını kullanarak tam vaktinde ezan/bildirim uyarısı üretir.
3. **Düşük Donanım Dostu:** Eski Android sürümlerinde (Android 6.0 Marshmallow ve üzeri) ve düşük RAM'li cihazlarda bile takılmadan akıcı çalışacak şekilde saf HTML5, CSS3 ve bağımlılıksız Vanilla JavaScript ile geliştirilmiştir.

---

## ✨ Kapsamlı Özellikler

### 1. 🕰️ Çevrimdışı Astronomik Vakit Motoru ve Diyanet Kalibrasyonu
* **81 İl ve Tüm İlçeler:** Türkiye'nin tüm il ve ilçeleri için enlem, boylam, rakım ve Diyanet İşleri Başkanlığı temkin süreleri entegre edilmiştir.
* **Anlık Geri Sayım Sayacı:** Bir sonraki vakte kalan süreyi saat, dakika ve saniye cinsinden canlı takip eder; vakit girdiğinde aktif vakit kartını ve arka plan temasını (İmsak, Güneş, Öğle, İkindi, Akşam, Yatsı) otomatik değiştirir.
* **Haftalık İmsakiye Tablosu:** Bulunduğunuz konuma ait önümüzdeki 7 günün 6 vakitlik (İmsak, Güneş, Öğle, İkindi, Akşam, Yatsı) çizelgesini tek ekranda sunar.

### 2. 🔔 Yerel Bildirimler, Ezan Alarmı ve Dini Gün Hatırlatıcıları
* **Tam Çevrimdışı Planlama:** İl/ilçe seçildiği anda cihaz hafızasına yerel bildirim planları işlenir; uçak modunda veya internetsiz ortamlarda dahi vakit bildirimleri kesintiye uğramaz.
* **2026–2028 Dini Gün ve Kandil Takvimi:** Regaip, Miraç, Berat, Kadir Gecesi, Mevlid Kandili, Ramazan ve Kurban Bayramı gibi mübarek gün ve geceler uygulamaya gömülüdür; ilgili günün sabahında saat **09:00'da** otomatik tebrik ve hatırlatma bildirimi gönderir.
* **Pil Optimizasyonu Koruması:** Android sistemlerinin arka plan bildirimlerini uyutmasını önlemek için `RECEIVE_BOOT_COMPLETED`, `SCHEDULE_EXACT_ALARM` ve `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` izinleriyle yapılandırılmıştır.

### 3. 🧭 Gerçek Kıble Pusulası ve 8 Çizme (∞) Sensör Kalibrasyonu
* **Büyük Daire (Great Circle) Formülü:** Kayıtlı il/ilçenin koordinatlarını veya cihazın anlık GPS konumunu baz alarak Kâbe'ye (`21.4225° K, 39.8262° D`) olan gerçek coğrafi açıyı derece cinsinden hesaplar.
* **Canlı Dönen Pusula Kadranı:** Telefonun manyetometre/pusula sensörünü (`deviceorientationabsolute`) kullanarak kadranı gerçek zamanlı döndürür. Kâbe açısıyla `±4°` tolerans aralığında hizalandığında kadran **yeşil renge** döner, onay rozeti gösterir ve titreşimle geri bildirim verir.
* **8 Çizme Kalibrasyon Rehberi:** Manyetik sapmaları gidermek için sayfa açılışında ve üst menüdeki **∞** butonuna basıldığında kullanıcının telefonu havada yatay 8 şeklinde hareket ettirmesini gösteren etkileşimli SVG animasyonu sunar.
* **Sensörsüz Cihaz Desteği:** Pusula sensörü bulunmayan cihazlarda veya masaüstü tarayıcılarda sabit coğrafi yön tarifini otomatik devreye alır.

### 4. 📿 Gerçek Dijital LCD Zikirmatik
* **Klasik Fiziksel Zikirmatik Tasarımı:** Gerçek dijital LCD ekran görünümü, büyük dokunmatik sayım butonu ve yanlışlıkla sıfırlamayı önleyen korumalı sıfırlama mekanizması içerir.
* **Hedef ve Tur Takibi:** 33, 99 veya kullanıcının belirlediği özel hedeflere ulaşıldığında görsel/titreşimli uyarı verir; sayfa kapatılsa bile kaldığınız sayıyı `localStorage` üzerinde güvenle saklar.

### 5. 📅 Saf Matematiksel Hicri Takvim Algoritması
* Tarayıcıların veya eski Android WebView sürümlerinin kararsız `Intl` takvim motorlarına güvenmek yerine, doğrudan **Kuveyt/Diyanet saf matematiksel Jülyen dönüşüm algoritmasını** (`miladidenHicriye`) kullanır. Hicri gün, ay ve yıl bilgisini hiçbir zaman Miladi aya düşmeden hatasız gösterir.

### 6. 📲 Android Ana Ekran Widget'ı
* Native Java (`VakitWidgetProvider.java`) ile geliştirilen ana ekran bileşeni sayesinde uygulamayı açmaya gerek kalmadan telefonun ana ekranından o güne ait tüm 6 vakti ve seçili konumu anlık olarak görüntüleyebilirsiniz.

---

## 🛠️ Kurulum ve Derleme Rehberi

### Yöntem 1: Web ve PWA Olarak Kullanım
1. Tarayıcıdan canlı adresi açın: **`https://novalang-dev.github.io/vakit-rehberim`**
2. Konum simgesinden il ve ilçenizi seçin.
3. Chrome/Edge menüsünden **"Ana Ekrana Ekle"** veya **"Uygulamayı Yükle"** seçeneğine dokunarak çevrimdışı uygulama olarak cihazınıza kaydedin.

### Yöntem 2: GitHub Actions Üzerinden Otomatik Android APK Üretimi
Yerel bilgisayara Android Studio veya ağır SDK kurmaya gerek kalmadan, bulut üzerinde otomatik APK derleme hattı kuruludur:
1. Repoya yapılan her `push` işleminde (veya **Actions** sekmesinden manuel tetiklemede) `.github/workflows/apk.yml` iş akışı çalışır.
2. Node.js 20, Java 17 ve Capacitor 6 ortamı otomatik hazırlanır; `minSdkVersion = 23` (Android 6.0+) ve native Ana Ekran Widget dosyaları projeye enjekte edilir.
3. Derleme tamamlandığında **Actions → Android APK Derle (v1.2.0) → Artifacts** bölümünden **`Vakit-Rehberim-v1.2.0`** arşivini indirip içindeki `app-debug.apk` dosyasını telefonunuza kurabilirsiniz.

---

## 📂 Detaylı Dosya ve Klasör Mimarisi

```text
vakit-rehberim/
├── index.html                  # Ana vakit ekranı, canlı geri sayım, haftalık tablo ve yan menü
├── kible.html                  # Gerçek Kıble pusulası, GPS hesaplayıcı ve 8 çizme kalibrasyonu
├── zikir.html                  # Dijital LCD ekranlı zikirmatik arayüzü
├── ramazan.html                # Ramazan imsakiyesi, iftar ve sahur geri sayım ekranı
├── manifest.json               # PWA ikon, tema rengi ve tam ekran uygulama manifestosu
├── sw.js                       # Çevrimdışı önbellekleme (Service Worker - v1.2.0)
├── capacitor.config.json       # Capacitor uygulama kimliği (com.novalang.vakitrehberim)
├── package.json                # Capacitor Android, bildirim ve depolama bağımlılıkları
├── README.md                   # Proje dokümantasyonu
├── css/
│   └── style.css               # Responsive tasarım, cam efektli kartlar ve sabit alt navigasyon
├── js/
│   ├── app.js                  # Ana uygulama döngüsü, Hicri algoritma, kandil bildirimleri
│   ├── motor.js                # Güneş açısı ve astronomik namaz vakti hesaplama motoru
│   ├── db.js                   # 81 il ve tüm ilçelerin koordinat/temkin veritabanı
│   ├── icerikler.js            # Günlük ayet, hadis-i şerif ve dua arşivi
│   └── zikirmatik.js           # Zikirmatik sayaç, hedef ve hafıza yönetimi
├── assets/                     # Vakitlere özel arka plan görselleri ve uygulama ikonu
└── .github/
    └── workflows/
        ├── static.yml          # GitHub Pages otomatik web yayınlama iş akışı
        └── apk.yml             # Otomatik Android 6.0+ APK ve Java Widget derleme robotu
