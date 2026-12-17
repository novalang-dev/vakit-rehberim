// js/ota.js - Sessiz OTA + Uygulama İçi Native APK Güncelleyici
(function () {
    const VERSION_URL = 'https://novalang-dev.github.io/vakit-rehberim/version.json';
    const STORAGE_KEY = 'vakit_ota_version';
  
    // Yeni APK derlediğinde build.gradle'daki versionName ile aynı yap
    const CURRENT_APK_VERSION = '1.3.5';
  
    function surumDahaYeniMi(uzak, yerel) {
      const u = String(uzak).split('.').map(Number);
      const y = String(yerel).split('.').map(Number);
      for (let i = 0; i < Math.max(u.length, y.length); i++) {
        const a = u[i] || 0;
        const b = y[i] || 0;
        if (a > b) return true;
        if (a < b) return false;
      }
      return false;
    }
  
    function apkGuncellemePenceresiGoster(remote) {
      if (document.getElementById('apk-update-modal')) return;
  
      const modal = document.createElement('div');
      modal.id = 'apk-update-modal';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.75);display:flex;align-items:center;justify-content:center;z-index:99999;padding:20px;';
      modal.innerHTML = `
        <div style="background:#ffffff;color:#0f172a;border-radius:16px;padding:22px;max-width:340px;width:100%;text-align:center;box-shadow:0 20px 40px rgba(0,0,0,0.25);font-family:sans-serif;">
          <div style="font-size:34px;margin-bottom:8px;">🕌</div>
          <h3 style="margin:0 0 8px;font-size:18px;">Yeni Güncelleme Mevcut</h3>
          <p style="margin:0 0 14px;font-size:13.5px;color:#475569;line-height:1.45;">
            <b>Vakit Rehberim v${remote.minApkVersion}</b> yayınlandı.<br>
            ${remote.note || 'Yeni Android özellikleri için güncel APK paketini indirip kurabilirsiniz.'}
          </p>
  
          <div id="apk-progress-wrap" style="display:none;margin-bottom:14px;">
            <div style="width:100%;height:10px;background:#e2e8f0;border-radius:999px;overflow:hidden;">
              <div id="apk-progress-bar" style="width:0%;height:100%;background:#0f766e;transition:width 0.15s;"></div>
            </div>
            <div id="apk-progress-text" style="font-size:12px;color:#334155;margin-top:6px;font-weight:600;">İndiriliyor... %0</div>
          </div>
  
          <div id="apk-btn-row" style="display:flex;gap:10px;">
            <button id="apk-upd-later" style="flex:1;padding:11px;border-radius:10px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;font-weight:600;cursor:pointer;">Sonra</button>
            <button id="apk-upd-start" style="flex:1.4;padding:11px;border-radius:10px;border:none;background:#0f766e;color:#ffffff;font-weight:600;cursor:pointer;">İndir ve Güncelle</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
  
      document.getElementById('apk-upd-later').onclick = () => modal.remove();
  
      document.getElementById('apk-upd-start').onclick = async () => {
        const btnRow = document.getElementById('apk-btn-row');
        const wrap = document.getElementById('apk-progress-wrap');
        const bar = document.getElementById('apk-progress-bar');
        const txt = document.getElementById('apk-progress-text');
  
        btnRow.style.display = 'none';
        wrap.style.display = 'block';
  
        // Capacitor Android APK içindeyse native DownloadManager + FileProvider kullan
        if (window.AndroidUpdater && typeof window.AndroidUpdater.apkIndirVeKur === 'function') {
          window.AndroidUpdater.apkIndirVeKur(remote.apkUrl, remote.minApkVersion);
          txt.textContent = 'Bildirim çubuğundan indiriliyor, bitince kurulum açılacak...';
          bar.style.width = '100%';
          return;
        }
  
        // Web / PWA tarafında uygulama içi fetch indirmesi
        try {
          const response = await fetch(remote.apkUrl);
          if (!response.ok) throw new Error('İndirme başarısız');
  
          const contentLength = Number(response.headers.get('content-length')) || 0;
          const reader = response.body.getReader();
          const chunks = [];
          let received = 0;
  
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
            received += value.length;
            if (contentLength > 0) {
              const pct = Math.min(100, Math.round((received / contentLength) * 100));
              bar.style.width = pct + '%';
              txt.textContent = `İndiriliyor... %${pct}`;
            } else {
              txt.textContent = `İndiriliyor... ${(received / (1024 * 1024)).toFixed(1)} MB`;
            }
          }
  
          bar.style.width = '100%';
          txt.textContent = 'İndirme tamamlandı, kurulum açılıyor...';
  
          const blob = new Blob(chunks, { type: 'application/vnd.android.package-archive' });
          const blobUrl = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = blobUrl;
          a.download = `Vakit-Rehberim-v${remote.minApkVersion}.apk`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
        } catch (e) {
          txt.textContent = 'İndirme sırasında hata oluştu. Tekrar deneyin.';
          btnRow.style.display = 'flex';
        }
      };
    }
  
    async function checkAndApplyOTA() {
      if (!navigator.onLine) return;
  
      try {
        const res = await fetch(`${VERSION_URL}?t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) return;
  
        const remote = await res.json();
  
        // 1) Yeni Java/APK özelliği varsa uygulama içi APK güncelleme penceresini aç
        if (remote.minApkVersion && remote.apkUrl && surumDahaYeniMi(remote.minApkVersion, CURRENT_APK_VERSION)) {
          apkGuncellemePenceresiGoster(remote);
          return;
        }
  
        // 2) APK güncelse, HTML/JS/CSS değişikliklerini sessizce OTA ile uygula
        const localVersion = localStorage.getItem(STORAGE_KEY);
        if (!localVersion) {
          localStorage.setItem(STORAGE_KEY, remote.version);
          return;
        }
  
        if (remote.version !== localVersion) {
          if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
            navigator.serviceWorker.controller.postMessage({ type: 'FORCE_OTA_UPDATE' });
            navigator.serviceWorker.addEventListener('message', (event) => {
              if (event.data && event.data.type === 'OTA_UPDATED') {
                localStorage.setItem(STORAGE_KEY, remote.version);
                window.location.reload();
              }
            }, { once: true });
          } else {
            localStorage.setItem(STORAGE_KEY, remote.version);
            window.location.reload();
          }
        }
      } catch (err) {
        console.debug('[OTA] Kontrol atlandı:', err.message);
      }
    }
  
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').then((reg) => reg.update());
        setTimeout(checkAndApplyOTA, 2000);
      });
    } else {
      window.addEventListener('load', () => setTimeout(checkAndApplyOTA, 2000));
    }
  })();