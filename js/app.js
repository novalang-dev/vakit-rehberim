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
let sonBildirimDakikasi = -1;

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
      const temizlenecekler = bekleyenler.notifications.filter(n => n.id !== 9999);
      if (temizlenecekler.length > 0) await LocalNotifications.cancel({ notifications: temizlenecekler });
    }

    const bildirimListesi = [];
    const bugun = new Date();
    const simdiMs = bugun.getTime();
    const bildirimVakitleri = ['ogle', 'ikindi', 'aksam', 'yatsi'];
    let bildirimId = 100;

    for (let i = 0; i < 7; i++) {
      const hedefTarih = new Date(bugun);
      hedefTarih.setDate(bugun.getDate() + i);
      const y = hedefTarih.getFullYear();
      const m = hedefTarih.getMonth() + 1;
      const d = hedefTarih.getDate();

      const gunlukVakit = getTimes(y, m, d, city, dist);
      if (!gunlukVakit) continue;

      for (const key of bildirimVakitleri) {
        const saatStr = gunlukVakit[key];
        if (!saatStr) continue;
        const [saat, dakika] = saatStr.split(':').map(Number);
        const alarmZamani = new Date(y, m - 1, d, saat, dakika, 0, 0);

        if (alarmZamani.getTime() > simdiMs) {
          bildirimListesi.push({
            id: bildirimId++,
            title: `${VAKIT_NAMES[key]} Vakti (${dist})`,
            body: `${dist} için ${VAKIT_NAMES[key]} ezanı vakti girdi (${saatStr}).`,
            schedule: { at: alarmZamani, allowWhileIdle: true }
          });
        }
      }
    }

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

async function sabitBildirimGuncelle(vakitler, next, kalanSureStr) {
  if (!window.Capacitor || !Capacitor.Plugins || !Capacitor.Plugins.LocalNotifications) return;
  const aktifMi = localStorage.getItem(SABIT_BILDIRIM_KEY) === 'true';
  const { LocalNotifications } = Capacitor.Plugins;

  if (!aktifMi) {
    await LocalNotifications.cancel({ notifications: [{ id: 9999 }] }).catch(() => {});
    return;
  }

  const simdiDakika = new Date().getMinutes();
  if (simdiDakika === sonBildirimDakikasi) return;
  sonBildirimDakikasi = simdiDakika;

  const hhmm = kalanSureStr.slice(0, 5);
  await LocalNotifications.schedule({
    notifications: [{
      id: 9999,
      title: `${next.name} Vaktine ${hhmm} kaldı`,
      body: `İmsak ${vakitler.imsak} • Öğle ${vakitler.ogle} • İkindi ${vakitler.ikindi} • Akşam ${vakitler.aksam} • Yatsı ${vakitler.yatsi}`,
      ongoing: true,
      autoCancel: false
    }]
  }).catch(() => {});
}

async function widgetVerisiniKaydet(konumAdi, vakitler) {
  try {
    const hicri = typeof miladidenHicriye === 'function' ? miladidenHicriye(new Date()) : null;
    const hicriMetin = hicri ? `${hicri.gun} ${hicri.ay}` : '';
    const veri = JSON.stringify({
      konum: konumAdi,
      hicri: hicriMetin,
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
  } catch (e) {}
}

async function widgetVerisiniGuncelle(city, dist, vakitler) {
  if (!window.Capacitor || !Capacitor.Plugins || !Capacitor.Plugins.Preferences) return;
  const { Preferences } = Capacitor.Plugins;
  await Preferences.set({
    key: 'vakit_widget_data',
    value: JSON.stringify({
      konum: `${dist} / ${city}`,
      imsak: vakitler.imsak,
      gunes: vakitler.gunes,
      ogle: vakitler.ogle,
      ikindi: vakitler.ikindi,
      aksam: vakitler.aksam,
      yatsi: vakitler.yatsi
    })
  });
}

const HICRI_AYLAR = [
  'Muharrem', 'Safer', 'Rebiülevvel', 'Rebiülahir',
  'Cemaziyelevvel', 'Cemaziyelahir', 'Recep', 'Şaban',
  'Ramazan', 'Şevval', 'Zilkade', 'Zilhicce'
];

function miladidenHicriye(date) {
  let d = date.getDate();
  let m = date.getMonth() + 1;
  let y = date.getFullYear();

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

  // Saniyede bir DOM'u yormamak için sadece dakika değiştiğinde tarihleri güncelle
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
  for(let i=0; i<7; i++) {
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
  if(typeof Icerikler === 'undefined') return;
  const a = Icerikler.genelAyetler[Math.floor(Math.random() * Icerikler.genelAyetler.length)];
  document.getElementById('gununAyeti').textContent = `"${a.metin}" (${a.kaynak})`;
  const h = Icerikler.genelHadisler[Math.floor(Math.random() * Icerikler.genelHadisler.length)];
  document.getElementById('gununHadisi').textContent = `"${h.metin}" (${h.kaynak})`;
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
    document.getElementById('hedefVakitAdi').textContent = `${next.name.toUpperCase()} EZANINA KALAN SÜRE`;
    const now = new Date();
    let target = new Date();
    target.setHours(Math.floor(next.min / 60), next.min % 60, 0, 0);
    if (target <= now) target.setDate(target.getDate() + 1);
    const diff = target - now;
    const hh = String(Math.floor(diff / 3600000)).padStart(2, '0');
    const mm = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    const ss = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    const kalanStr = `${hh}:${mm}:${ss}`;
    document.getElementById('geriSayim').textContent = kalanStr;
    sabitBildirimGuncelle(vakitler, next, kalanStr);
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

    const aktif = aktifVakitBul(vakitler);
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

  if(!sideMenu) return;

  function closeMenu() { sideMenu.classList.remove('open'); menuOverlay.classList.remove('open'); }

  openMenuBtn.addEventListener('click', () => { sideMenu.classList.add('open'); menuOverlay.classList.add('open'); });
  closeMenuBtn.addEventListener('click', closeMenu);
  menuOverlay.addEventListener('click', closeMenu);
  
  menuAyarlar.addEventListener('click', () => { closeMenu(); settingsModal.classList.add('open'); });
  closeSettingsBtn.addEventListener('click', () => settingsModal.classList.remove('open'));

  menuCamiler.addEventListener('click', () => {
    closeMenu();
    Swal.fire({ icon: 'info', title: 'Yakındaki Camiler', text: 'Çok yakında bu özellik aktif olacak!', confirmButtonText: 'Tamam' });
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
        if(ilceler) {
          Object.keys(ilceler).sort((a, b) => a.localeCompare(b, 'tr')).forEach(ilce => {
            const opt = document.createElement('option'); opt.value = ilce; opt.textContent = ilce;
            ilceSelect.appendChild(opt);
          });
        }
      };

      ilceSelect.onchange = (e) => {
        localStorage.setItem(SECILI_SEHIR_KEY, ilSelect.value);
        localStorage.setItem(SECILI_ILCE_KEY, e.target.value);
        locationModal.classList.remove('open');
        yukle(ilSelect.value, e.target.value);
      };
    }
  };
  
  openLocationBtn.addEventListener('click', openLoc);
  closeLocationBtn.addEventListener('click', () => locationModal.classList.remove('open'));
  
  const toggleWeekly = document.getElementById('toggleWeekly');
  const weeklyTableContainer = document.getElementById('weeklyTableContainer');
  if(toggleWeekly) {
    toggleWeekly.addEventListener('change', (e) => {
      weeklyTableContainer.style.display = e.target.checked ? 'block' : 'none';
    });
  }

  const toggleSabitBildirim = document.getElementById('toggleSabitBildirim');
  if (toggleSabitBildirim) {
    toggleSabitBildirim.checked = localStorage.getItem(SABIT_BILDIRIM_KEY) === 'true';
    toggleSabitBildirim.addEventListener('change', (e) => {
      localStorage.setItem(SABIT_BILDIRIM_KEY, e.target.checked);
      sonBildirimDakikasi = -1;
    });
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