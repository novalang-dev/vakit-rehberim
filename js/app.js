const VAKIT_NAMES = {
  imsak: 'İmsak', gunes: 'Güneş', ogle: 'Öğle',
  ikindi: 'İkindi', aksam: 'Akşam', yatsi: 'Yatsı'
};

const VAKIT_IKONLARI = {
  imsak: 'fa-solid fa-moon', gunes: 'fa-solid fa-sun', ogle: 'fa-solid fa-sun',
  ikindi: 'fa-solid fa-cloud-sun', aksam: 'fa-solid fa-sun', yatsi: 'fa-solid fa-star'
};

const SECILI_SEHIR_KEY = 'sehir';
const SECILI_ILCE_KEY = 'ilce';
const SABIT_BILDIRIM_KEY = 'sabitBildirimAktif';
const DND_AKTIF_KEY = 'dndAktif';
const DND_GECIKME_KEY = 'dndGecikme';
const DND_SURE_KEY = 'dndSure';
const UYKU_KORUYUCU_KEY = 'uykuKoruyucuAktif';
const UYKU_MOD_KEY = 'uykuAlarmMod';
const IKAMETGAH_SEHIR_KEY = 'ikametgahSehir';
const IKAMETGAH_ILCE_KEY = 'ikametgahIlce';
const SEFERI_MANUEL_KEY = 'seferiManuelAktif';
const CUMA_MOD_KEY = 'cumaBayramModAktif';

const CUMA_HUTBE_OZETLERI = [
  'Kardeşlik ve Dayanışma: "Müminler ancak kardeştirler. Öyleyse kardeşlerinizin arasını düzeltin." (Hucurât, 10). Kırgınlıkları bitirip gönül alma günüdür.',
  'Vaktin Kıymeti ve İbadet: Cuma vakti ezan okunduğunda dünya meşgalelerini bırakıp Allah\'ı anmaya koşmak müminin en güzel şiarıdır.',
  'Anne-Baba Hakkı ve Sıla-i Rahim: Ailemize ve büyüklerimize vakit ayırmak, hayır dualarını almak ömrümüze bereket katar.',
  'Doğruluk ve Güvenilirlik: Ticarette, sözde ve işte dürüst olmak Peygamber Efendimizin (s.a.v.) bizlere en büyük emanetidir.',
  'İyilik ve Yardımlaşma: Komşusu açken tok yatmayan bir ümmetin fertleri olarak çevremizdeki ihtiyaç sahiplerini gözetelim.'
];

function saatDakikaEkle(saatStr, eklenecekDk) {
  if (!saatStr || !saatStr.includes(':')) return '--:--';
  const [h, m] = saatStr.split(':').map(Number);
  const toplam = (h * 60 + m + eklenecekDk + 1440) % 1440;
  return `${String(Math.floor(toplam / 60)).padStart(2, '0')}:${String(toplam % 60).padStart(2, '0')}`;
}

function cumaVeBayramDurumunuGuncelle(vakitler) {
  const banner = document.getElementById('cumaBayramBanner');
  if (!banner) return;

  const modAktif = localStorage.getItem(CUMA_MOD_KEY) !== 'false';
  if (!modAktif) {
    banner.style.display = 'none';
    return;
  }

  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const d = now.getDate();
  const cumaMi = now.getDay() === 5;

  // Bayram günü kontrolü (Ramazan ve Kurban Bayramı 1. günleri)
  const bayramKaydi = DINI_GUNLER_BILDIRIM.find(
    dg => dg.yil === y && dg.ay === m && dg.gun === d && dg.mesaj.includes('Bayramınız')
  );

  const baslikEl = document.getElementById('cumaBayramBaslik');
  const saatBadge = document.getElementById('cumaBayramSaatBadge');
  const ozetEl = document.getElementById('cumaBayramOzet');

  if (bayramKaydi) {
    banner.style.display = 'block';
    const bayramSaati = saatDakikaEkle(vakitler.gunes, 45);
    if (baslikEl) baslikEl.innerHTML = '<i class="fa-solid fa-star-and-crescent"></i> Bayramınız Mübarek Olsun!';
    if (saatBadge) saatBadge.textContent = `Bayram Namazı: ~${bayramSaati}`;
    if (ozetEl) ozetEl.textContent = `${bayramKaydi.mesaj} Bayram namazı güneş doğduktan yaklaşık 45 dakika sonra kılınır.`;
  } else if (cumaMi) {
    banner.style.display = 'block';
    const camiCikis = saatDakikaEkle(vakitler.ogle, -35);
    const haftaIndex = Math.floor(now.getTime() / (7 * 86400000)) % CUMA_HUTBE_OZETLERI.length;
    if (baslikEl) baslikEl.innerHTML = '<i class="fa-solid fa-mosque"></i> Hayırlı Cumalar • Cuma Rehberi';
    if (saatBadge) saatBadge.textContent = `Camiye Çıkış: ${camiCikis}`;

    const bugunKey = `${y}-${m + 1}-${d}`;
    const onbellekRaw = localStorage.getItem('diyanet_son_hutbe');
    let onbellek = null;
    try { if (onbellekRaw) onbellek = JSON.parse(onbellekRaw); } catch (e) {}

    if (onbellek && onbellek.tarihKey === bugunKey) {
      if (ozetEl) ozetEl.innerHTML = onbellek.html;
    } else {
      if (ozetEl) ozetEl.innerHTML = `<strong>Haftanın Hutbe Özeti:</strong> ${CUMA_HUTBE_OZETLERI[haftaIndex]}`;
      diyanetGuncelHutbeGetir(bugunKey, ozetEl);
    }
  } else {
    banner.style.display = 'none';
  }
}

async function diyanetGuncelHutbeGetir(bugunKey, ozetEl) {
  if (!navigator.onLine) return;
  const hedefUrl = 'https://dinhizmetleri.diyanet.gov.tr/kategoriler/yayinlarimiz/hutbeler/t%C3%BCrk%C3%A7e';
  const kaynaklar = [
    hedefUrl,
    `https://api.allorigins.win/raw?url=${encodeURIComponent(hedefUrl)}`
  ];

  for (const url of kaynaklar) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) continue;
      const htmlText = await res.text();
      const doc = new DOMParser().parseFromString(htmlText, 'text/html');

      // Diyanet sayfasındaki ilk hutbe satırını ve PDF bağlantısını yakala
      const pdfLinkEl = doc.querySelector('a[href$=".pdf"], a[href*=".pdf"]');
      const baslikSatiri = doc.querySelector('table tbody tr td a, .hutbe-listesi a, article h3 a, .ms-listviewtable tr td a');

      let baslik = baslikSatiri ? baslikSatiri.textContent.trim() : '';
      let pdfHref = pdfLinkEl ? pdfLinkEl.getAttribute('href') : '';
      if (pdfHref && !pdfHref.startsWith('http')) {
        pdfHref = 'https://dinhizmetleri.diyanet.gov.tr' + (pdfHref.startsWith('/') ? '' : '/') + pdfHref;
      }

      // Eğer hutbe detay sayfası linki varsa ilk paragrafından gerçek özet çıkar
      let gercekOzet = '';
      if (baslikSatiri && baslikSatiri.getAttribute('href') && !baslikSatiri.getAttribute('href').endsWith('.pdf')) {
        let detayUrl = baslikSatiri.getAttribute('href');
        if (!detayUrl.startsWith('http')) {
          detayUrl = 'https://dinhizmetleri.diyanet.gov.tr' + (detayUrl.startsWith('/') ? '' : '/') + detayUrl;
        }
        try {
          const detayRes = await fetch(url.includes('allorigins') ? `https://api.allorigins.win/raw?url=${encodeURIComponent(detayUrl)}` : detayUrl);
          if (detayRes.ok) {
            const detayDoc = new DOMParser().parseFromString(await detayRes.text(), 'text/html');
            const paragraflar = Array.from(detayDoc.querySelectorAll('p'))
              .map(p => p.textContent.trim())
              .filter(t => t.length > 60 && !t.includes('Tarih:'));
            if (paragraflar.length > 0) {
              gercekOzet = paragraflar[0].slice(0, 240) + (paragraflar[0].length > 240 ? '...' : '');
            }
          }
        } catch (e) {}
      }

      if (baslik || pdfHref) {
        let ciktiHtml = `<strong>Bu Haftanın Hutbesi:</strong> ${baslik || 'Diyanet Güncel Cuma Hutbesi'}`;
        if (gercekOzet) ciktiHtml += `<br><span style="opacity:0.92;">${gercekOzet}</span>`;
        if (pdfHref) {
          ciktiHtml += `<div style="margin-top:6px;"><a href="${pdfHref}" target="_blank" style="display:inline-block; background:#fbbf24; color:#0f172a; padding:3px 9px; border-radius:6px; font-weight:700; font-size:0.75rem; text-decoration:none;"><i class="fa-solid fa-file-pdf"></i> Hutbe PDF'ini Oku</a></div>`;
        }
        localStorage.setItem('diyanet_son_hutbe', JSON.stringify({ tarihKey: bugunKey, html: ciktiHtml }));
        if (ozetEl) ozetEl.innerHTML = ciktiHtml;
        break;
      }
    } catch (err) {}
  }
}

function ilIlceKoordinatGetir(city, dist) {
  if (typeof IL_ILCE_DB === 'undefined' || !IL_ILCE_DB[city]) return null;
  const ilVeri = IL_ILCE_DB[city];
  const ilceler = ilVeri.ilceler || ilVeri;
  if (dist && ilceler[dist]) {
    if (Array.isArray(ilceler[dist])) return { lat: ilceler[dist][0], lon: ilceler[dist][1] };
    if (ilceler[dist].lat && ilceler[dist].lon) return { lat: ilceler[dist].lat, lon: ilceler[dist].lon };
  }
  if (ilVeri.lat && ilVeri.lon) return { lat: ilVeri.lat, lon: ilVeri.lon };
  return null;
}

function kusUcusuKmHesapla(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function seferiDurumunuGuncelle(city, dist) {
  const banner = document.getElementById('seferiBanner');
  const mesafeBadge = document.getElementById('seferiMesafeBadge');
  const aciklamaEl = document.getElementById('seferiAciklamaMetni');
  const toggleSeferi = document.getElementById('toggleSeferiMod');
  const ikametgahText = document.getElementById('ikametgahBilgiText');

  let evSehir = localStorage.getItem(IKAMETGAH_SEHIR_KEY);
  let evIlce = localStorage.getItem(IKAMETGAH_ILCE_KEY);

  // İlk açılışta seçilen şehri otomatik "Yaşadığınız Şehir" kaydet
  if (!evSehir && city) {
    evSehir = city;
    evIlce = dist || '';
    localStorage.setItem(IKAMETGAH_SEHIR_KEY, evSehir);
    localStorage.setItem(IKAMETGAH_ILCE_KEY, evIlce);
  }

  if (ikametgahText) {
    ikametgahText.textContent = evSehir ? `Yaşadığınız Şehir: ${evIlce ? evIlce + ' / ' : ''}${evSehir}` : 'Yaşadığınız Şehir: Belirlenmedi';
  }

  let mesafeKm = 0;
  if (evSehir && city) {
    const evKoord = ilIlceKoordinatGetir(evSehir, evIlce);
    const yeniKoord = ilIlceKoordinatGetir(city, dist);
    if (evKoord && yeniKoord) {
      mesafeKm = Math.round(kusUcusuKmHesapla(evKoord.lat, evKoord.lon, yeniKoord.lat, yeniKoord.lon));
    }
  }

  const otomatikSeferi = mesafeKm >= 90;
  const manuelDurum = localStorage.getItem(SEFERI_MANUEL_KEY);
  const seferiAktif = manuelDurum !== null ? (manuelDurum === 'true') : otomatikSeferi;

  if (toggleSeferi) toggleSeferi.checked = seferiAktif;

  if (banner) {
    if (seferiAktif) {
      banner.style.display = 'block';
      if (mesafeBadge) {
        mesafeBadge.textContent = mesafeKm > 0 ? `Evden ${mesafeKm} km uzakta` : 'Manuel Seferi';
      }
      if (aciklamaEl) {
        aciklamaEl.textContent = '4 rekâtlık farzlar (Öğle, İkindi, Yatsı) 2 rekât kılınır. Yolculuk halinde sünnetler terk edilebilir.';
      }
    } else {
      banner.style.display = 'none';
    }
  }
}

const DINI_GUNLER_BILDIRIM = [
  { yil: 2026, ay: 0,  gun: 15, mesaj: 'Miraç Kandiliniz mübarek olsun.' },
  { yil: 2026, ay: 1,  gun: 2,  mesaj: 'Berat Kandiliniz mübarek olsun.' },
  { yil: 2026, ay: 1,  gun: 19, mesaj: 'Ramazan-ı Şerifiniz mübarek olsun. Hayırlı Ramazanlar!' },
  { yil: 2026, ay: 2,  gun: 16, mesaj: 'Kadir Geceniz mübarek olsun.' },
  { yil: 2026, ay: 2,  gun: 19, mesaj: 'Ramazan Bayramı Arefeniz mübarek olsun.' },
  { yil: 2026, ay: 2,  gun: 20, mesaj: 'Ramazan Bayramınız mübarek olsun.' },
  { yil: 2026, ay: 4,  gun: 26, mesaj: 'Kurban Bayramı Arefeniz mübarek olsun.' },
  { yil: 2026, ay: 4,  gun: 27, mesaj: 'Kurban Bayramınız mübarek olsun.' },
  { yil: 2026, ay: 5,  gun: 16, mesaj: 'Hicri Yılbaşınız mübarek olsun.' },
  { yil: 2026, ay: 5,  gun: 25, mesaj: 'Aşure Gününüz mübarek olsun.' },
  { yil: 2026, ay: 7,  gun: 24, mesaj: 'Mevlid Kandiliniz mübarek olsun.' },
  { yil: 2026, ay: 11, gun: 10, mesaj: 'Üç Aylarınız ve Regaib Kandiliniz mübarek olsun.' },
  { yil: 2027, ay: 0,  gun: 4,  mesaj: 'Miraç Kandiliniz mübarek olsun.' },
  { yil: 2027, ay: 0,  gun: 22, mesaj: 'Berat Kandiliniz mübarek olsun.' },
  { yil: 2027, ay: 1,  gun: 8,  mesaj: 'Ramazan-ı Şerifiniz mübarek olsun. Hayırlı Ramazanlar!' },
  { yil: 2027, ay: 2,  gun: 5,  mesaj: 'Kadir Geceniz mübarek olsun.' },
  { yil: 2027, ay: 2,  gun: 9,  mesaj: 'Ramazan Bayramınız mübarek olsun.' },
  { yil: 2027, ay: 4,  gun: 16, mesaj: 'Kurban Bayramınız mübarek olsun.' },
  { yil: 2027, ay: 5,  gun: 6,  mesaj: 'Hicri Yılbaşınız mübarek olsun.' },
  { yil: 2027, ay: 5,  gun: 15, mesaj: 'Aşure Gününüz mübarek olsun.' },
  { yil: 2027, ay: 7,  gun: 13, mesaj: 'Mevlid Kandiliniz mübarek olsun.' },
  { yil: 2027, ay: 9,  gun: 29, mesaj: 'Mübarek Üç Aylarınız hayırlı olsun.' },
  { yil: 2027, ay: 11, gun: 2,  mesaj: 'Regaib Kandiliniz mübarek olsun.' },
  { yil: 2027, ay: 11, gun: 24, mesaj: 'Miraç Kandiliniz mübarek olsun.' },
  { yil: 2028, ay: 0,  gun: 28, mesaj: 'Ramazan-ı Şerifiniz mübarek olsun. Hayırlı Ramazanlar!' },
  { yil: 2028, ay: 1,  gun: 22, mesaj: 'Kadir Geceniz mübarek olsun.' },
  { yil: 2028, ay: 1,  gun: 26, mesaj: 'Ramazan Bayramınız mübarek olsun.' },
  { yil: 2028, ay: 4,  gun: 5,  mesaj: 'Kurban Bayramınız mübarek olsun.' },
  { yil: 2028, ay: 4,  gun: 25, mesaj: 'Hicri Yılbaşınız mübarek olsun.' },
  { yil: 2028, ay: 7,  gun: 2,  mesaj: 'Mevlid Kandiliniz mübarek olsun.' },
  { yil: 2028, ay: 10, gun: 23, mesaj: 'Regaib Kandiliniz mübarek olsun.' },
  { yil: 2028, ay: 11, gun: 13, mesaj: 'Miraç Kandiliniz mübarek olsun.' },
  { yil: 2028, ay: 11, gun: 30, mesaj: 'Berat Kandiliniz mübarek olsun.' }
];

let geriSayimInterval = null;
let sonAktifVakit = null;

async function ilkAcilisIzinleriniIste() {
  if (!window.Capacitor || !Capacitor.Plugins) return false;
  const { LocalNotifications, BatteryOptimization } = Capacitor.Plugins;

  try {
    if (LocalNotifications) {
      const bildirimIzni = await LocalNotifications.checkPermissions();
      if (bildirimIzni.display !== 'granted') await LocalNotifications.requestPermissions();
    }
  } catch (e) {}

  try {
    if (LocalNotifications && LocalNotifications.checkExactNotificationSetting) {
      const alarmIzni = await LocalNotifications.checkExactNotificationSetting();
      if (alarmIzni.exact_alarm !== 'granted') await LocalNotifications.changeExactNotificationSetting();
    }
  } catch (e) {}

  try {
    if (BatteryOptimization) {
      const pilDurumu = await BatteryOptimization.isBatteryOptimizationEnabled();
      if (pilDurumu.enabled) await BatteryOptimization.requestIgnoreBatteryOptimization();
    }
  } catch (e) {}

  return true;
}

async function yerelBildirimleriPlanla(city, dist) {
  if (!window.Capacitor || !Capacitor.Plugins || !Capacitor.Plugins.LocalNotifications) return;
  const { LocalNotifications } = Capacitor.Plugins;

  try {
    const bekleyenler = await LocalNotifications.getPending();
    if (bekleyenler && bekleyenler.notifications && bekleyenler.notifications.length > 0) {
      await LocalNotifications.cancel({ notifications: bekleyenler.notifications });
    }

    const bildirimListesi = [];
    const simdiMs = new Date().getTime();

    // Vakit ezanı ve Evet/Hayır kaza soruları Android native VakitSoruReceiver tarafından yönetilir.
    // Burada yalnızca mübarek gün/kandil bildirimleri planlanır:
    let diniGunSayaci = 0;
    for (const dg of DINI_GUNLER_BILDIRIM) {
      if (diniGunSayaci >= 3) break;
      const kutlamaZamani = new Date(dg.yil, dg.ay, dg.gun, 9, 0, 0, 0);
      if (kutlamaZamani.getTime() > simdiMs) {
        bildirimListesi.push({
          id: 900 + diniGunSayaci,
          title: 'Vakit Rehberim - Mübarek Gün',
          body: dg.mesaj,
          schedule: { at: kutlamaZamani, allowWhileIdle: true }
        });
        diniGunSayaci++;
      }
    }

    if (bildirimListesi.length > 0) {
      await LocalNotifications.schedule({ notifications: bildirimListesi });
    }
  } catch (err) {
    console.error("Bildirim planlama hatası:", err);
  }
}

async function widgetVerisiniGuncelle(city, dist, vakitler) {
  try {
    const hicri = typeof miladidenHicriye === 'function' ? miladidenHicriye(new Date()) : null;
    const hicriMetin = hicri ? `${hicri.gun} ${hicri.ay}` : '';
    const aktifMi = localStorage.getItem(SABIT_BILDIRIM_KEY) !== 'false';
    const dndAktifMi = localStorage.getItem(DND_AKTIF_KEY) === 'true';
    const dndGecikme = parseInt(localStorage.getItem(DND_GECIKME_KEY) || '5', 10);
    const dndSure = parseInt(localStorage.getItem(DND_SURE_KEY) || '25', 10);
    const veri = JSON.stringify({
      konum: `${dist} / ${city}`,
      hicri: hicriMetin,
      sabitAktif: aktifMi,
      dndAktif: dndAktifMi,
      dndGecikme: dndGecikme,
      dndSure: dndSure,
      uykuKoruyucuAktif: localStorage.getItem(UYKU_KORUYUCU_KEY) === 'true',
      uykuAlarmMod: localStorage.getItem(UYKU_MOD_KEY) || 'gunes_35',
      cumaModAktif: localStorage.getItem(CUMA_MOD_KEY) !== 'false',
      imsak: vakitler.imsak,
      gunes: vakitler.gunes,
      ogle: vakitler.ogle,
      ikindi: vakitler.ikindi,
      aksam: vakitler.aksam,
      yatsi: vakitler.yatsi
    });
    localStorage.setItem('vakit_widget_data', veri);
    if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Preferences) {
      await window.Capacitor.Plugins.Preferences.set({ key: 'vakit_widget_data', value: veri });
    }
    window.dispatchEvent(new Event('visibilitychange'));
  } catch (e) {}
}

const HICRI_AYLAR = [
  'Muharrem', 'Safer', 'Rebiülevvel', 'Rebiülahir',
  'Cemaziyelevvel', 'Cemaziyelahir', 'Recep', 'Şaban',
  'Ramazan', 'Şevval', 'Zilkade', 'Zilhicce'
];

function miladidenHicriye(date) {
  // Diyanet İşleri Başkanlığı hilal gözlem takvimiyle tam uyum için +1 gün kalibrasyonu
  const kalibreTarih = new Date(date.getTime() + 86400000);
  let d = kalibreTarih.getDate();
  let m = kalibreTarih.getMonth() + 1;
  let y = kalibreTarih.getFullYear();

  if (m < 3) {
    y -= 1;
    m += 12;
  }

  let a = Math.floor(y / 100);
  let b = 2 - a + Math.floor(a / 4);
  if (y < 1583) b = 0;

  let jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524;
  let l = jd - 1948440 + 10632;
  let n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  let j = (Math.floor((10985 - l) / 5316)) * (Math.floor((50 * l) / 17719)) + (Math.floor(l / 5670)) * (Math.floor((43 * l) / 15238));
  l = l - (Math.floor((30 - j) / 15)) * (Math.floor((17719 * j) / 50)) - (Math.floor(j / 16)) * (Math.floor((15238 * j) / 43)) + 29;

  let hAy = Math.floor((24 * l) / 709);
  let hGun = l - Math.floor((709 * hAy) / 24);
  let hYil = 30 * n + j - 30;

  return {
    gun: hGun,
    ay: HICRI_AYLAR[hAy - 1] || 'Cemaziyelahir',
    yil: hYil
  };
}

let sonGuncellenenDakika = -1;

function tarihleriGuncelle() {
  const now = new Date();
  const mevcutDakika = now.getMinutes();

  if (mevcutDakika === sonGuncellenenDakika) return;
  sonGuncellenenDakika = mevcutDakika;

  document.getElementById('miladiGun').textContent = now.getDate();
  document.getElementById('miladiAy').textContent = now.toLocaleDateString('tr-TR', { month: 'long' });
  document.getElementById('miladiYil').textContent = now.getFullYear();
  document.getElementById('yerelSaat').textContent = now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

  const hicri = miladidenHicriye(now);
  document.getElementById('hijriGun').textContent = hicri.gun;
  document.getElementById('hijriAy').textContent = hicri.ay;
  document.getElementById('hijriYil').textContent = hicri.yil;
}

function renderHorizontalVakitler(vakitler, aktifVakit) {
  const container = document.getElementById('horizontalVakitler');
  if (!container) return;
  container.innerHTML = '';
  Object.entries(VAKIT_NAMES).forEach(([key, name]) => {
    const item = document.createElement('div');
    item.className = `h-vakit-item ${key === aktifVakit ? 'active' : ''}`;
    item.innerHTML = `
      <span class="h-name">${name}</span>
      <i class="h-icon ${VAKIT_IKONLARI[key]}"></i>
      <span class="h-time">${vakitler[key] || '--:--'}</span>
    `;
    container.appendChild(item);
  });
}

function renderWeeklyTable(vakitler, city, dist) {
  const tbody = document.getElementById('weeklyTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  const gunler = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  const bugun = new Date();
  for (let i = 0; i < 7; i++) {
    let hedefTarih = new Date(bugun);
    hedefTarih.setDate(bugun.getDate() + i);
    const y = hedefTarih.getFullYear();
    const m = hedefTarih.getMonth() + 1;
    const d = hedefTarih.getDate();
    const gVakit = getTimes(y, m, d, city, dist);
    const tr = document.createElement('tr');
    const gunAdi = i === 0 ? 'Bugün' : gunler[hedefTarih.getDay()];
    const displayVakit = gVakit || vakitler;
    tr.innerHTML = `
      <td>${gunAdi}</td>
      <td>${displayVakit.imsak}</td><td>${displayVakit.gunes}</td><td>${displayVakit.ogle}</td>
      <td>${displayVakit.ikindi}</td><td>${displayVakit.aksam}</td><td>${displayVakit.yatsi}</td>
    `;
    tbody.appendChild(tr);
  }
}

function gununIcerikleriniYukle() {
  if (typeof Icerikler !== 'undefined') {
    const a = Icerikler.genelAyetler[Math.floor(Math.random() * Icerikler.genelAyetler.length)];
    document.getElementById('gununAyeti').textContent = `"${a.metin}" (${a.kaynak})`;
    const h = Icerikler.genelHadisler[Math.floor(Math.random() * Icerikler.genelHadisler.length)];
    document.getElementById('gununHadisi').textContent = `"${h.metin}" (${h.kaynak})`;
  }

  const tbEl = document.getElementById('tarihteBugun');
  if (tbEl && typeof tarihteBugunGetir === 'function') {
    tbEl.textContent = tarihteBugunGetir();
  }
}

function sonrakiVakitBul(vakitler) {
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const sirali = Object.keys(VAKIT_NAMES).map(key => {
    const [h, m] = (vakitler[key] || '00:00').split(':').map(Number);
    return { key, name: VAKIT_NAMES[key], min: h * 60 + m };
  });
  for (const v of sirali) { if (v.min > nowMin) return v; }
  return sirali[0];
}

function aktifVakitBul(vakitler) {
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const sirali = Object.keys(VAKIT_NAMES).map(key => {
    const [h, m] = (vakitler[key] || '00:00').split(':').map(Number);
    return { key, min: h * 60 + m };
  });
  let aktifKey = 'yatsi';
  for (const v of sirali) {
    if (v.min <= nowMin) { aktifKey = v.key; } else { break; }
  }
  return aktifKey;
}

function geriSayimBaslat(vakitler) {
  if (geriSayimInterval) clearInterval(geriSayimInterval);
  function tick() {
    const next = sonrakiVakitBul(vakitler);
    const aktif = aktifVakitBul(vakitler);
    document.body.className = aktif;
    ozelArkaPlanUygula(aktif);
    document.getElementById('hedefVakitAdi').textContent = `${next.name.toUpperCase()} EZANINA KALAN SÜRE`;
    const now = new Date();
    let target = new Date();
    target.setHours(Math.floor(next.min / 60), next.min % 60, 0, 0);
    if (target <= now) target.setDate(target.getDate() + 1);
    const diff = target - now;
    const hh = String(Math.floor(diff / 3600000)).padStart(2, '0');
    const mm = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    const ss = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    document.getElementById('geriSayim').textContent = `${hh}:${mm}:${ss}`;
    if (sonAktifVakit !== aktif) {
      sonAktifVakit = aktif;
      renderHorizontalVakitler(vakitler, aktif);
    }
    tarihleriGuncelle();
  }
  tick();
  geriSayimInterval = setInterval(tick, 1000);
}

function yukle(city, dist) {
  document.getElementById('hedefVakitAdi').textContent = "HESAPLANIYOR...";
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();

  try {
    if (typeof getTimes !== 'function') throw new Error("Motor yüklenemedi.");
    const vakitler = getTimes(y, m, d, city, dist);
    if (!vakitler) throw new Error("Bu konum için veri bulunamadı.");

    seferiDurumunuGuncelle(city, dist);
    const aktif = aktifVakitBul(vakitler);
    cumaVeBayramDurumunuGuncelle(vakitler);
    renderHorizontalVakitler(vakitler, aktif);
    renderWeeklyTable(vakitler, city, dist);
    gununIcerikleriniYukle();
    geriSayimBaslat(vakitler);
    yerelBildirimleriPlanla(city, dist);
    widgetVerisiniGuncelle(city, dist, vakitler);
  } catch (error) {
    console.error("Hata:", error);
    document.getElementById('hedefVakitAdi').textContent = "HATA: " + error.message;
  }
}

function setupMenuAndModals() {
  const sideMenu = document.getElementById('sideMenu');
  const menuOverlay = document.getElementById('menuOverlay');
  const openMenuBtn = document.getElementById('openMenuBtn');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  const settingsModal = document.getElementById('settingsModal');
  const locationModal = document.getElementById('locationModal');
  const menuAyarlar = document.getElementById('menuAyarlar');
  const menuCamiler = document.getElementById('menuCamiler');
  const menuKible = document.getElementById('menuKible');
  const menuDiniGunler = document.getElementById('menuDiniGunler');
  const menuGeriBildirim = document.getElementById('menuGeriBildirim');
  const closeSettingsBtn = document.getElementById('closeSettingsBtn');
  const closeLocationBtn = document.getElementById('closeLocationBtn');
  const openLocationBtn = document.getElementById('openLocationBtn');

  if (!sideMenu) return;

  function closeMenu() { sideMenu.classList.remove('open'); menuOverlay.classList.remove('open'); }

  openMenuBtn.addEventListener('click', () => { sideMenu.classList.add('open'); menuOverlay.classList.add('open'); });
  closeMenuBtn.addEventListener('click', closeMenu);
  menuOverlay.addEventListener('click', closeMenu);

  menuAyarlar.addEventListener('click', () => { closeMenu(); settingsModal.classList.add('open'); });
  closeSettingsBtn.addEventListener('click', () => settingsModal.classList.remove('open'));

  menuCamiler.addEventListener('click', () => {
    closeMenu();
    window.location.href = 'geo:0,0?q=cami';
  });

  menuKible.addEventListener('click', () => { window.location.href = 'kible.html'; });
  menuDiniGunler.addEventListener('click', () => { window.location.href = 'dini_gunler.html'; });
  menuGeriBildirim.addEventListener('click', () => {
    closeMenu();
    window.open('https://github.com/novalang-dev/vakit-rehberim/issues/new', '_blank');
  });

  const openLoc = () => {
    closeMenu();
    locationModal.classList.add('open');
    const ilSelect = document.getElementById('ilSelect');
    const ilceSelect = document.getElementById('ilceSelect');

    if (typeof IL_ILCE_DB !== 'undefined') {
      ilSelect.innerHTML = '<option value="">İl Seçin</option>';
      Object.keys(IL_ILCE_DB).sort((a, b) => a.localeCompare(b, 'tr')).forEach(il => {
        const opt = document.createElement('option'); opt.value = il; opt.textContent = il;
        ilSelect.appendChild(opt);
      });

      ilSelect.onchange = (e) => {
        ilceSelect.innerHTML = '<option value="">İlçe Seçin</option>';
        const ilceler = IL_ILCE_DB[e.target.value];
        if (ilceler) {
          Object.keys(ilceler).sort((a, b) => a.localeCompare(b, 'tr')).forEach(ilce => {
            const opt = document.createElement('option'); opt.value = ilce; opt.textContent = ilce;
            ilceSelect.appendChild(opt);
          });
        }
      };

      ilceSelect.onchange = (e) => {
        localStorage.setItem(SECILI_SEHIR_KEY, ilSelect.value);
        localStorage.setItem(SECILI_ILCE_KEY, e.target.value);
        localStorage.removeItem(SEFERI_MANUEL_KEY);
        locationModal.classList.remove('open');
        yukle(ilSelect.value, e.target.value);
      };
    }
  };

  openLocationBtn.addEventListener('click', openLoc);
  closeLocationBtn.addEventListener('click', () => locationModal.classList.remove('open'));

  const toggleWeekly = document.getElementById('toggleWeekly');
  const weeklyTableContainer = document.getElementById('weeklyTableContainer');
  if (toggleWeekly) {
    toggleWeekly.addEventListener('change', (e) => {
      weeklyTableContainer.style.display = e.target.checked ? 'block' : 'none';
    });
  }

  const toggleSabitBildirim = document.getElementById('toggleSabitBildirim');
  if (toggleSabitBildirim) {
    toggleSabitBildirim.checked = localStorage.getItem(SABIT_BILDIRIM_KEY) !== 'false';
    toggleSabitBildirim.addEventListener('change', (e) => {
      localStorage.setItem(SABIT_BILDIRIM_KEY, e.target.checked);
      const il = localStorage.getItem(SECILI_SEHIR_KEY);
      const ilce = localStorage.getItem(SECILI_ILCE_KEY);
      if (il && ilce) yukle(il, ilce);
    });
  }
  const toggleDnd = document.getElementById('toggleDnd');
  const dndDetayAyarlar = document.getElementById('dndDetayAyarlar');
  const dndGecikmeSelect = document.getElementById('dndGecikmeSelect');
  const dndSureSelect = document.getElementById('dndSureSelect');

  if (toggleDnd) {
    const dndKayitli = localStorage.getItem(DND_AKTIF_KEY) === 'true';
    toggleDnd.checked = dndKayitli;
    if (dndDetayAyarlar) dndDetayAyarlar.style.display = dndKayitli ? 'flex' : 'none';
    if (dndGecikmeSelect) dndGecikmeSelect.value = localStorage.getItem(DND_GECIKME_KEY) || '5';
    if (dndSureSelect) dndSureSelect.value = localStorage.getItem(DND_SURE_KEY) || '25';

    const dndYenile = () => {
      const il = localStorage.getItem(SECILI_SEHIR_KEY);
      const ilce = localStorage.getItem(SECILI_ILCE_KEY);
      if (il && ilce) yukle(il, ilce);
    };

    toggleDnd.addEventListener('change', (e) => {
      const acik = e.target.checked;
      if (acik && window.AndroidDnd && typeof window.AndroidDnd.dndIzniVarMi === 'function') {
        if (!window.AndroidDnd.dndIzniVarMi()) {
          Swal.fire({
            icon: 'info',
            title: 'Rahatsız Etmeyin İzni Gerekli',
            text: 'Namaz vakitlerinde telefonun otomatik sessize alınabilmesi için açılacak ekrandan Vakit Rehberim iznini aktif edin.',
            confirmButtonText: 'İzin Ekranını Aç',
            confirmButtonColor: '#0b3d2e'
          }).then(() => {
            window.AndroidDnd.dndIzinEkraniAc();
          });
        }
      }
      localStorage.setItem(DND_AKTIF_KEY, acik);
      if (dndDetayAyarlar) dndDetayAyarlar.style.display = acik ? 'flex' : 'none';
      dndYenile();
    });

    if (dndGecikmeSelect) {
      dndGecikmeSelect.addEventListener('change', (e) => {
        localStorage.setItem(DND_GECIKME_KEY, e.target.value);
        dndYenile();
      });
    }

    if (dndSureSelect) {
      dndSureSelect.addEventListener('change', (e) => {
        localStorage.setItem(DND_SURE_KEY, e.target.value);
        dndYenile();
      });
    }
  }

  const toggleSeferiMod = document.getElementById('toggleSeferiMod');
  const btnIkametgahYap = document.getElementById('btnIkametgahYap');

  if (toggleSeferiMod) {
    toggleSeferiMod.addEventListener('change', (e) => {
      localStorage.setItem(SEFERI_MANUEL_KEY, e.target.checked);
      const il = localStorage.getItem(SECILI_SEHIR_KEY);
      const ilce = localStorage.getItem(SECILI_ILCE_KEY);
      if (il && ilce) seferiDurumunuGuncelle(il, ilce);
    });
  }

  if (btnIkametgahYap) {
    btnIkametgahYap.addEventListener('click', () => {
      const il = localStorage.getItem(SECILI_SEHIR_KEY);
      const ilce = localStorage.getItem(SECILI_ILCE_KEY);
      if (!il || !ilce) return;
      localStorage.setItem(IKAMETGAH_SEHIR_KEY, il);
      localStorage.setItem(IKAMETGAH_ILCE_KEY, ilce);
      localStorage.removeItem(SEFERI_MANUEL_KEY);
      seferiDurumunuGuncelle(il, ilce);
      Swal.fire({ icon: 'success', title: 'Ana Şehir Kaydedildi', text: `${ilce} / ${il} yaşadığınız şehir olarak ayarlandı.`, timer: 1400, showConfirmButton: false });
    });
  }

  const toggleCumaMod = document.getElementById('toggleCumaMod');
  if (toggleCumaMod) {
    toggleCumaMod.checked = localStorage.getItem(CUMA_MOD_KEY) !== 'false';
    toggleCumaMod.addEventListener('change', (e) => {
      localStorage.setItem(CUMA_MOD_KEY, e.target.checked);
      const il = localStorage.getItem(SECILI_SEHIR_KEY);
      const ilce = localStorage.getItem(SECILI_ILCE_KEY);
      if (il && ilce) yukle(il, ilce);
    });
  }

  const toggleUykuKoruyucu = document.getElementById('toggleUykuKoruyucu');
  const uykuDetayAyarlar = document.getElementById('uykuDetayAyarlar');
  const uykuAlarmModSelect = document.getElementById('uykuAlarmModSelect');

  if (toggleUykuKoruyucu) {
    const uykuKayitli = localStorage.getItem(UYKU_KORUYUCU_KEY) === 'true';
    toggleUykuKoruyucu.checked = uykuKayitli;
    if (uykuDetayAyarlar) uykuDetayAyarlar.style.display = uykuKayitli ? 'flex' : 'none';
    if (uykuAlarmModSelect) uykuAlarmModSelect.value = localStorage.getItem(UYKU_MOD_KEY) || 'gunes_35';

    const uykuYenile = () => {
      const il = localStorage.getItem(SECILI_SEHIR_KEY);
      const ilce = localStorage.getItem(SECILI_ILCE_KEY);
      if (il && ilce) yukle(il, ilce);
    };

    toggleUykuKoruyucu.addEventListener('change', (e) => {
      const acik = e.target.checked;
      localStorage.setItem(UYKU_KORUYUCU_KEY, acik);
      if (uykuDetayAyarlar) uykuDetayAyarlar.style.display = acik ? 'flex' : 'none';
      uykuYenile();
    });

    if (uykuAlarmModSelect) {
      uykuAlarmModSelect.addEventListener('change', (e) => {
        localStorage.setItem(UYKU_MOD_KEY, e.target.value);
        uykuYenile();
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  setupMenuAndModals();
  await ilkAcilisIzinleriniIste();

  let kayitliIl = localStorage.getItem(SECILI_SEHIR_KEY);
  let kayitliIlce = localStorage.getItem(SECILI_ILCE_KEY);

  if (!kayitliIl || !kayitliIlce) {
    setTimeout(() => {
      document.getElementById('openLocationBtn').click();
    }, 500);
  } else {
    yukle(kayitliIl, kayitliIlce);
  }
});

function ozelArkaPlanUygula(aktifVakit) {
  const topSection = document.querySelector('.top-section');
  if (!topSection) return;
  const kayitliBg = localStorage.getItem('bg_vakit_' + aktifVakit);
  if (kayitliBg) {
    topSection.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.55)), url('${kayitliBg}')`;
    topSection.style.backgroundSize = 'cover';
    topSection.style.backgroundPosition = 'center';
  } else {
    topSection.style.backgroundImage = '';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const fileInput = document.getElementById('bgImageFileInput');
  const boxes = document.querySelectorAll('.bg-img-box[data-vakit]');
  const resetBtn = document.getElementById('resetBgImagesBtn');
  let seciliVakitKey = null;

  function onizlemeleriGuncelle() {
    boxes.forEach(box => {
      const vKey = box.getAttribute('data-vakit');
      const dataUrl = localStorage.getItem('bg_vakit_' + vKey);
      box.style.backgroundImage = dataUrl ? `url('${dataUrl}')` : '';
    });
  }

  onizlemeleriGuncelle();

  boxes.forEach(box => {
    box.addEventListener('click', () => {
      seciliVakitKey = box.getAttribute('data-vakit');
      if (fileInput) fileInput.click();
    });
  });

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file || !seciliVakitKey) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const maxW = 800;
          const scale = Math.min(1, maxW / img.width);
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const compressed = canvas.toDataURL('image/jpeg', 0.75);
          try {
            localStorage.setItem('bg_vakit_' + seciliVakitKey, compressed);
            onizlemeleriGuncelle();
            if (sonAktifVakit) ozelArkaPlanUygula(sonAktifVakit);
            Swal.fire({ icon: 'success', title: 'Arka Plan Güncellendi', timer: 1200, showConfirmButton: false });
          } catch (err) {
            Swal.fire({ icon: 'error', title: 'Hafıza Dolu', text: 'Daha küçük boyutlu bir görsel seçin.' });
          }
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
      fileInput.value = '';
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      ['imsak', 'gunes', 'ogle', 'ikindi', 'aksam', 'yatsi'].forEach(k => localStorage.removeItem('bg_vakit_' + k));
      onizlemeleriGuncelle();
      if (sonAktifVakit) ozelArkaPlanUygula(sonAktifVakit);
      Swal.fire({ icon: 'success', title: 'Varsayılan Görünüme Dönüldü', timer: 1200, showConfirmButton: false });
    });
  }
});