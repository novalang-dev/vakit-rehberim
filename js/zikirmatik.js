const ZikirMatik = (() => {
  const STORAGE_KEY = 'zikirmatik_sayi';
  const TOPLAM_KEY = 'zikirmatik_toplam';
  const HEDEF_KEY = 'zikirmatik_hedef';
  const TITRESIM_KEY = 'zikirmatik_titresim';

  let sayi = parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10);
  let toplam = parseInt(localStorage.getItem(TOPLAM_KEY) || '0', 10);
  let hedef = parseInt(localStorage.getItem(HEDEF_KEY) || '33', 10);
  let titresimAktif = localStorage.getItem(TITRESIM_KEY) !== 'false';

  function titresimVer(ms) {
    if (!titresimAktif) return;
    if (navigator.vibrate) {
      navigator.vibrate(ms);
    }
  }

  function guncelle() {
    // 5 haneli gerçek LCD ekran görünümü (örn: 00033)
    const lcdEl = document.getElementById('zikirSayi');
    if (lcdEl) lcdEl.textContent = String(sayi).padStart(5, '0');

    const toplamEl = document.getElementById('genelToplamZikir');
    if (toplamEl) toplamEl.textContent = toplam;

    const lcdHedef = document.getElementById('lcdHedef');
    const lcdTur = document.getElementById('lcdTur');
    if (lcdHedef && lcdTur) {
      if (hedef > 0) {
        lcdHedef.textContent = `HEDEF: ${hedef}`;
        lcdTur.textContent = `TUR: ${Math.floor(sayi / hedef)}`;
      } else {
        lcdHedef.textContent = 'SERBEST';
        lcdTur.textContent = 'TUR: -';
      }
    }

    const titBtn = document.getElementById('zikirTitresim');
    if (titBtn) {
      titBtn.style.opacity = titresimAktif ? '1' : '0.45';
    }

    localStorage.setItem(STORAGE_KEY, sayi);
    localStorage.setItem(TOPLAM_KEY, toplam);
    localStorage.setItem(HEDEF_KEY, hedef);
    localStorage.setItem(TITRESIM_KEY, titresimAktif);
  }

  function artir() {
    sayi++;
    toplam++;

    // Hedefe ulaşıldığında uzun titreşim uyarısı, normal basışta hafif tık titreşimi
    if (hedef > 0 && sayi % hedef === 0) {
      titresimVer([120, 60, 120]);
    } else {
      titresimVer(25);
    }

    guncelle();
  }

  function sifirla() {
    sayi = 0;
    titresimVer(40);
    guncelle();
  }

  function init() {
    // Aktif hedef butonunu işaretle
    document.querySelectorAll('.hedef-chip').forEach((btn) => {
      const btnHedef = parseInt(btn.dataset.hedef, 10);
      btn.classList.toggle('active', btnHedef === hedef);

      btn.addEventListener('click', () => {
        hedef = btnHedef;
        document.querySelectorAll('.hedef-chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        guncelle();
      });
    });

    const artirBtn = document.getElementById('zikirArtir');
    const sifirlaBtn = document.getElementById('zikirSifirla');
    const titBtn = document.getElementById('zikirTitresim');

    if (artirBtn) artirBtn.addEventListener('click', artir);
    if (sifirlaBtn) sifirlaBtn.addEventListener('click', sifirla);
    if (titBtn) {
      titBtn.addEventListener('click', () => {
        titresimAktif = !titresimAktif;
        if (titresimAktif) titresimVer(30);
        guncelle();
      });
    }

    guncelle();
  }

  return { init };
})();