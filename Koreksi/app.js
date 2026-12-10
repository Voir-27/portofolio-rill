(() => {
  'use strict';

  const LS_KEY = 'koreksi.paket.v1';
  const OPTIONS = { ABCD: ['A', 'B', 'C', 'D'], ABCDE: ['A', 'B', 'C', 'D', 'E'] };
  const PER_COL = 25;   // batas baris per kolom di lembar (agar muat 1 halaman)
  const GELAP_MIN = 40; // ambang rata-rata kegelapan (0..255) agar bisa disebut terisi

  const el = (id) => document.getElementById(id);
  const state = { paket: [], aktifId: null, draft: null, jawaban: {}, pilihan: 'ABCD', stream: null, tema: localStorage.getItem('koreksi.tema') || 'light' };

  // ---------- penyimpanan lokal (tanpa database) ----------
  function muatPaket() {
    try { state.paket = JSON.parse(localStorage.getItem(LS_KEY)) || []; }
    catch { state.paket = []; }
  }
  function simpanPaket() {
    localStorage.setItem(LS_KEY, JSON.stringify(state.paket));
  }
  const idBaru = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const paketAktif = () => state.paket.find((p) => p.id === state.aktifId);

  // ---------- navigasi tampilan ----------
  const VIEWS = ['view-paket', 'view-kunci', 'view-jawab', 'view-kamera', 'view-hasil'];
  function showView(aktif) {
    VIEWS.forEach((v) => el(v).classList.toggle('hidden', v !== aktif));
    el('navBack').classList.toggle('hidden', aktif === 'view-paket');
    window.scrollTo(0, 0);
  }

  // ---------- grid pilih jawaban ----------
  function buildGrid(container, jumlah, opsi, store) {
    container.textContent = '';
    for (let i = 1; i <= jumlah; i++) {
      const row = document.createElement('div');
      row.className = 'row';
      const num = document.createElement('span');
      num.className = 'num mono';
      num.textContent = i + '.';
      row.appendChild(num);
      const opts = document.createElement('div');
      opts.className = 'opts';
      opsi.forEach((ch) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'opt';
        b.textContent = ch;
        b.setAttribute('aria-label', `Nomor ${i} jawaban ${ch}`);
        b.setAttribute('aria-pressed', String(store[i] === ch));
        if (store[i] === ch) b.classList.add('on');
        b.addEventListener('click', () => { store[i] = ch; tandaOpsi(opts, store, i); });
        opts.appendChild(b);
      });
      row.appendChild(opts);
      container.appendChild(row);
    }
  }
  function tandaOpsi(opts, store, q) {
    opts.querySelectorAll('.opt').forEach((b) => {
      const on = store[q] === b.textContent;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }
  function segarkanGrid(container, store) {
    container.querySelectorAll('.row').forEach((row, idx) => {
      const opts = row.querySelector('.opts');
      if (opts) tandaOpsi(opts, store, idx + 1);
    });
  }

  // ---------- daftar paket ----------
  function renderPaket() {
    const box = el('paketList');
    box.textContent = '';
    el('paketEmpty').classList.toggle('hidden', state.paket.length > 0);
    state.paket.forEach((p) => {
      const card = document.createElement('div');
      card.className = 'card paket';
      const main = document.createElement('button');
      main.type = 'button';
      main.className = 'paket-main';
      const nama = document.createElement('div');
      nama.className = 'paket-nama';
      nama.textContent = p.nama;
      const info = document.createElement('div');
      info.className = 'muted small';
      info.textContent = `${p.jumlah} soal · pilihan ${p.pilihan}`;
      main.append(nama, info);
      main.addEventListener('click', () => bukaJawab(p.id));
      const hapus = document.createElement('button');
      hapus.type = 'button';
      hapus.className = 'btn btn-ghost';
      hapus.setAttribute('aria-label', `Hapus paket ${p.nama}`);
      hapus.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#i-trash"></use></svg>';
      hapus.addEventListener('click', () => hapusPaket(p.id));
      card.append(main, hapus);
      box.appendChild(card);
    });
  }
  function hapusPaket(id) {
    state.paket = state.paket.filter((p) => p.id !== id);
    simpanPaket();
    renderPaket();
    toast('Paket dihapus.', 'ok');
  }

  // ---------- buat paket + kunci ----------
  function mulaiPaketBaru() {
    const nama = el('inNama').value.trim();
    const jumlah = Math.min(100, Math.max(0, parseInt(el('inJumlah').value, 10) || 0));
    if (!nama) return toast('Nama paket wajib diisi.', 'error');
    if (jumlah < 1) return toast('Jumlah soal harus antara 1 dan 100.', 'error');
    state.draft = { id: idBaru(), nama, jumlah, pilihan: state.pilihan, kunci: {} };
    el('kunciJudul').textContent = nama;
    el('kunciInfo').textContent = `${jumlah} soal · pilihan ${state.pilihan}`;
    buildGrid(el('kunciGrid'), jumlah, OPTIONS[state.pilihan], state.draft.kunci);
    showView('view-kunci');
  }
  function simpanKunci() {
    const d = state.draft;
    if (!d) return;
    const kurang = [];
    for (let i = 1; i <= d.jumlah; i++) if (!d.kunci[i]) kurang.push(i);
    if (kurang.length) {
      return toast(`Kunci belum lengkap: nomor ${kurang.slice(0, 5).join(', ')}${kurang.length > 5 ? ' dan lainnya' : ''}`, 'error');
    }
    const ada = state.paket.findIndex((p) => p.id === d.id);
    if (ada >= 0) state.paket[ada] = d; else state.paket.push(d);
    simpanPaket();
    el('inNama').value = '';
    renderPaket();
    showView('view-paket');
    toast('Paket dan kunci tersimpan.', 'ok');
  }

  // ---------- koreksi ----------
  function bukaJawab(id) {
    const p = state.paket.find((x) => x.id === id);
    if (!p) return;
    state.aktifId = id;
    state.jawaban = {};
    el('jawabJudul').textContent = p.nama;
    el('jawabInfo').textContent = `${p.jumlah} soal · pilihan ${p.pilihan}`;
    buildGrid(el('jawabGrid'), p.jumlah, OPTIONS[p.pilihan], state.jawaban);
    showView('view-jawab');
  }
  function koreksi() {
    const p = paketAktif();
    if (!p) return;
    let benar = 0, kosong = 0;
    for (let i = 1; i <= p.jumlah; i++) {
      if (!state.jawaban[i]) kosong++;
      else if (state.jawaban[i] === p.kunci[i]) benar++;
    }
    el('hasilNama').textContent = p.nama;
    el('hasilSkor').textContent = Math.round((benar / p.jumlah) * 100);
    el('hasilBenar').textContent = benar;
    el('hasilSalah').textContent = p.jumlah - benar;
    el('hasilKosong').textContent = kosong ? `${kosong} nomor belum dijawab (dihitung salah).` : '';
    showView('view-hasil');
  }

  // ---------- kamera ----------
  async function bukaKamera() {
    if (!paketAktif()) return;
    showView('view-kamera');
    el('camStatus').textContent = 'Menyalakan kamera...';
    try {
      state.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } }, audio: false
      });
      const v = el('camVideo');
      v.srcObject = state.stream;
      await v.play();
      el('camStatus').textContent = 'Sejajarkan empat sudut lembar dengan bingkai kuning, lalu tekan Ambil dan baca.';
    } catch {
      el('camStatus').textContent = 'Kamera tidak bisa dibuka. Beri izin kamera di browser, atau isi jawaban manual.';
    }
  }
  function tutupKamera() {
    if (state.stream) {
      state.stream.getTracks().forEach((t) => t.stop());
      state.stream = null;
    }
    showView('view-jawab');
  }

  // Koordinat bulatan di dalam bingkai (0..1), dipakai bersama oleh gambar lembar dan pembaca.
  function geom(n, m) {
    const cols = Math.max(1, Math.ceil(n / PER_COL));
    const rows = Math.ceil(n / cols);
    const padX = 0.10, padY = 0.09, gap = 0.05;
    const colW = ((1 - padX * 2) - gap * (cols - 1)) / cols;
    const rowH = (1 - padY * 2) / rows;
    const numW = colW * 0.22;
    const optArea = colW - numW;
    const r = Math.min(rowH * 0.30, (optArea / m) * 0.34);
    const cells = [];
    for (let i = 0; i < n; i++) {
      const c = Math.floor(i / rows), row = i % rows;
      const x0 = padX + c * (colW + gap);
      const y = padY + (row + 0.5) * rowH;
      const opts = [];
      for (let j = 0; j < m; j++) opts.push({ x: x0 + numW + (j + 0.5) * (optArea / m), y });
      cells.push({ num: i + 1, xNum: x0 + numW * 0.5, y, opts, r });
    }
    return { cells };
  }

  // ponytail: baca lembar anggap foto sudah sejajar bingkai (tanpa homografi).
  // Naikkan ke deteksi 4 penanda sudut + perspective transform bila miring sering gagal.
  function bacaLembar(px, W, H, n, m) {
    const out = {};
    for (const c of geom(n, m).cells) {
      let best = 0, bi = -1;
      c.opts.forEach((o, j) => {
        const cx = Math.round(o.x * W), cy = Math.round(o.y * H);
        const rx = Math.max(2, Math.round(c.r * W * 0.7));
        const ry = Math.max(2, Math.round(c.r * H * 0.7));
        let sum = 0, count = 0;
        for (let y = cy - ry; y <= cy + ry; y++) {
          if (y < 0 || y >= H) continue;
          for (let x = cx - rx; x <= cx + rx; x++) {
            if (x < 0 || x >= W) continue;
            const k = (y * W + x) * 4;
            sum += 255 - (0.299 * px[k] + 0.587 * px[k + 1] + 0.114 * px[k + 2]);
            count++;
          }
        }
        const gelap = count ? sum / count : 0;
        if (gelap > best) { best = gelap; bi = j; }
      });
      out[c.num] = best >= GELAP_MIN ? String.fromCharCode(65 + bi) : null;
    }
    return out;
  }

  function ambilFoto() {
    const p = paketAktif();
    const v = el('camVideo');
    if (!p || !state.stream || !v.videoWidth) return toast('Kamera belum siap.', 'error');

    const vr = v.getBoundingClientRect();
    const gr = el('camGuide').getBoundingClientRect();
    const scale = Math.max(vr.width / v.videoWidth, vr.height / v.videoHeight); // object-fit: cover
    const offX = (vr.width - v.videoWidth * scale) / 2;
    const offY = (vr.height - v.videoHeight * scale) / 2;
    const sx = (gr.left - vr.left - offX) / scale;
    const sy = (gr.top - vr.top - offY) / scale;
    const sw = gr.width / scale;
    const sh = gr.height / scale;

    const W = 1000, H = Math.round(W * (gr.height / gr.width));
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(v, sx, sy, sw, sh, 0, 0, W, H);

    let data;
    try { data = ctx.getImageData(0, 0, W, H).data; }
    catch { return toast('Gagal membaca gambar. Coba lagi.', 'error'); }

    const hasil = bacaLembar(data, W, H, p.jumlah, OPTIONS[p.pilihan].length);
    let terisi = 0;
    for (let i = 1; i <= p.jumlah; i++) {
      if (hasil[i]) { state.jawaban[i] = hasil[i]; terisi++; }
    }
    segarkanGrid(el('jawabGrid'), state.jawaban);
    tutupKamera();
    toast(terisi
      ? `${terisi} jawaban terisi otomatis. Periksa dulu sebelum koreksi.`
      : 'Tidak ada bulatan terbaca. Coba lagi dengan pencahayaan terang atau isi manual.', terisi ? 'ok' : 'error');
  }

  // ---------- gambar lembar jawaban (koordinat sama dengan pembaca) ----------
  function unduhLembar() {
    const p = paketAktif();
    if (!p) return;
    const W = 1240, H = Math.round(W * 297 / 210), M = Math.round(W * 0.06);
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, W, H);

    const fs = Math.round(W * 0.022);
    ctx.fillStyle = '#000';
    [[M, M], [W - M - fs, M], [M, H - M - fs], [W - M - fs, H - M - fs]]
      .forEach(([x, y]) => ctx.fillRect(x, y, fs, fs));
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.strokeRect(M, M, W - 2 * M, H - 2 * M);

    const iw = W - 2 * M, ih = H - 2 * M;
    ctx.fillStyle = '#000';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const g = geom(p.jumlah, OPTIONS[p.pilihan].length);
    for (const c of g.cells) {
      const rad = Math.round(Math.min(c.r * iw, c.r * ih));
      ctx.font = Math.max(8, Math.round(rad * 1.3)) + 'px Lato, sans-serif';
      ctx.fillText(String(c.num), M + c.xNum * iw, M + c.y * ih);
      c.opts.forEach((o, j) => {
        ctx.beginPath();
        ctx.arc(M + o.x * iw, M + o.y * ih, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = Math.max(8, Math.round(rad * 1.1)) + 'px Lato, sans-serif';
        ctx.fillText(String.fromCharCode(65 + j), M + o.x * iw, M + o.y * ih + 1);
      });
    }

    cv.toBlob((b) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b);
      a.download = `lembar-jawaban-${p.nama.replace(/[^\w-]+/g, '-')}.png`;
      a.click();
      URL.revokeObjectURL(a.href);
    }, 'image/png');
  }

  // ---------- toast ----------
  let toastTimer;
  function toast(msg, type) {
    const t = el('toast');
    t.textContent = msg;
    t.dataset.type = type || 'ok';
    t.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add('hidden'), 4200);
  }

  // ---------- tema ----------
  function terapkanTema() {
    const gelap = state.tema === 'dark';
    document.documentElement.dataset.theme = gelap ? 'dark' : 'light';
    const btn = el('btnTema');
    btn.setAttribute('aria-pressed', String(gelap));
    btn.setAttribute('aria-label', gelap ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
    btn.querySelector('use').setAttribute('href', gelap ? '#i-sun' : '#i-moon');
    btn.querySelector('.theme-label').textContent = gelap ? 'Mode terang' : 'Mode gelap';
  }
  function ubahTema() {
    state.tema = state.tema === 'dark' ? 'light' : 'dark';
    localStorage.setItem('koreksi.tema', state.tema);
    terapkanTema();
  }

  // ---------- init ----------
  function init() {
    terapkanTema();
    el('btnTema').addEventListener('click', ubahTema);
    muatPaket();
    renderPaket();
    el('btnBuat').addEventListener('click', mulaiPaketBaru);
    el('btnSimpanKunci').addEventListener('click', simpanKunci);
    el('btnKoreksi').addEventListener('click', koreksi);
    el('btnKamera').addEventListener('click', bukaKamera);
    el('btnAmbil').addEventListener('click', ambilFoto);
    el('btnTutupKamera').addEventListener('click', tutupKamera);
    el('btnUnduhLembar').addEventListener('click', unduhLembar);
    el('hasilUlangi').addEventListener('click', () => showView('view-paket'));
    el('navBack').addEventListener('click', () => {
      if (state.stream) tutupKamera(); else showView('view-paket');
    });
    document.querySelectorAll('[data-pilihan]').forEach((b) => {
      b.addEventListener('click', () => {
        state.pilihan = b.dataset.pilihan;
        document.querySelectorAll('[data-pilihan]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      });
    });
  }
  document.addEventListener('DOMContentLoaded', init);
})();
