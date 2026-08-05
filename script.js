/**
 * Tombol Gabut — All-in-one script
 * HTML + CSS + JS murni | Live Server ready
 */

(() => {
  "use strict";

  /* =========================================================
     CONTENT POOL (100+)
     ========================================================= */
  const CONTENT = {
    fakta: [
      "Seekor gurita memiliki tiga jantung.",
      "Manusia sering mencari HP padahal HP sedang dipegang.",
      "Lebah bisa mengenali wajah manusia.",
      "Jantung paus biru sebesar mobil kecil.",
      "Otak manusia memakai sekitar 20% energi tubuh.",
      "Ada lebih banyak pohon di Bumi daripada bintang di Galaksi Bima Sakti yang terlihat.",
      "Pisang secara botani termasuk berry. Stroberi bukan.",
      "Kucing tidak bisa merasakan rasa manis.",
      "Cahaya Matahari butuh sekitar 8 menit sampai ke Bumi.",
      "Tulang paha lebih kuat dari beton dengan ukuran sama.",
      "Penguin punya lutut, tapi tersembunyi di tubuhnya.",
      "Satu sendok madu hasil kerja ratusan lebah.",
      "Lumba-lumba tidur dengan satu belahan otak saja.",
      "Ada sekitar 100 miliar neuron di otak manusia.",
      "Air di tubuh manusia lebih banyak daripada yang terlihat di cermin saat haus.",
      "Siput bisa tidur sampai tiga tahun.",
      "Jari tengah biasanya yang paling panjang.",
      "Bintang jatuh sebenarnya meteor yang terbakar di atmosfer.",
      "Semut bisa mengangkat benda berkali-kali lipat berat tubuhnya.",
      "Kalau semua DNA manusia disusun, panjangnya bisa mengitari Matahari berkali-kali.",
      "Hujan di planet lain bisa berupa asam atau logam cair.",
      "Kupu-kupu mengecap dengan kakinya.",
      "Mata manusia bisa membedakan jutaan warna.",
      "Gajah hampir tidak bisa melompat.",
      "Internet pertama kali dipakai untuk keperluan riset, bukan scrolling.",
      "Ubur-ubur sudah ada sebelum dinosaurus.",
      "Kulit adalah organ terbesar tubuh manusia.",
      "Ada danau di bawah permukaan Mars yang masih dipelajari ilmuwan.",
      "Flamingo jadi pink karena makanannya.",
      "Detak jantung rata-rata orang dewasa sekitar 60–100 kali per menit.",
      "Bambu bisa tumbuh sangat cepat—bahkan sampai puluhan sentimeter sehari.",
      "Kamera HP-mu merekam lebih banyak momen daripada ingatanku… eh, otakmu.",
      "Gurun Sahara dulunya lebih hijau.",
      "Kepiting hermit pakai cangkang bekas makhluk lain.",
      "Kamu berkedip ribuan kali sehari tanpa sadar.",
      "Bulan menjauh dari Bumi sedikit demi sedikit tiap tahun.",
    ],
    lucu: [
      "Tingkat gabut kamu hari ini mencapai 98%. Segera isi ulang energi.",
      "Selamat, kamu berhasil mengklik tombol tanpa tujuan.",
      "Achievement unlocked: membuka website karena bosan.",
      "Otak: 'kerja'. Jari: 'pencet dulu.'",
      "Ini bukan prokrastinasi. Ini riset tombol.",
      "Kalau gabut jadi olahraga, kamu sudah masuk final.",
      "Status: masih hidup, masih gabut, masih pencet.",
      "Error 404: Motivasi tidak ditemukan. Coba klik lagi.",
      "Kamu baru saja memakai 0,2 detik dengan sangat efisien… untuk klik.",
      "Sofa dan kamu: partnership yang terlalu solid.",
      "Bayangkan kalau tiap klik = uang. Ya, bayangkan aja.",
      "Tombol ini tidak menyelesaikan tugas. Tapi mood sedikit naik.",
      "Loading produktivitas… gagal. Retry dengan humor.",
      "Kamu dan rasa penasaran: duo berbahaya.",
      "Hari ini disponsori oleh: kebosanan tingkat lanjut.",
      "WiFi kuat. Motivasi buffering.",
      "Kalau ada medali 'klik paling banyak', kamu kandidat.",
      "Pesan dari semesta: 'masih di sini ya?'",
      "Klik berikutnya bisa saja lebih lucu. Atau sama saja. Mystery.",
      "Kamu sedang melakukan cardio jari level beginner.",
      "Sistem menyambut pejuang gabut nomor berapa pun.",
      "Bukan buang waktu. Ini quality scrolling… eh, clicking.",
      "Kalau lantai bisa bicara, dia minta kamu berdiri bentar.",
      "Portal ke dimensi gabut terbuka. Selamat datang.",
      "Notifikasi palsu: tugasmu menunggu. Notifikasi asli: tombol lebih menarik.",
      "Kamu berhasil mengalahkan rasa bosan… sementara.",
      "Update: tidak ada update. Hanya klik.",
      "Ini adalah meeting penting antara kamu dan tombol.",
      "Level absurd naik 1 poin.",
      "Terima kasih sudah menjadi tester tombol profesional.",
    ],
    jahil: [
      "Sistem mendeteksi kamu penasaran.",
      "Kamu bilang cuma sekali klik, tapi statistik berkata lain.",
      "Psst… tombolnya tidak akan berubah jadi tombol 'kerja'.",
      "Kami melihatmu. (Bohong. Tapi efeknya lucu kan?)",
      "Peringatan: terlalu banyak klik bisa menyebabkan senyum kecil.",
      "Deteksi: jari kamu terlalu nyaman di sini.",
      "Kamu pikir klik berikutnya beda? Spoiler: mungkin iya.",
      "Tombol: 'lagi'. Kamu: 'lagi'. Lingkaran setan yang damai.",
      "Kalau berhenti sekarang, karakternya mungkin kangen. Mungkin.",
      "Ini bukan bug. Ini fitur: kamu masih di sini.",
      "Sistem mencatat: 'user terlalu setia pada tombol'.",
      "Jangan bilang 'terakhir ya' kalau masih mau klik.",
      "Kamu sudah melewati titik aman untuk bilang 'cuma coba-coba'.",
      "Statistik bilang kamu mencurigakan. Karakter bilang 'lanjut aja'.",
      "Rahasia kecil: tombol ini senang ditekan.",
      "Kamu lagi uji kesabaran website, ya?",
      "Kalau ada CCTV di sini, isinya cuma kamu dan tombol.",
      "Sistem: 'user masih belum selesai.' User: 'belum.'",
      "Klik lagi. Kami sudah siap mengejek dengan lembut.",
      "Terlalu cepat. Atau terlalu sering. Atau keduanya.",
      "Jangan panik. Ini hanya candaan kecil dari website.",
      "Kamu hampir menemukan arti hidup. Hampir. Klik lagi.",
      "Deteksi ironi: tombol 'jangan klik' ada di bawah.",
      "Kamu sekarang resmi dicurigai sebagai penghuni tetap.",
    ],
    manis: [
      "Jangan lupa istirahat, karakter utama juga butuh energi.",
      "Semoga hari kamu punya satu hal kecil yang bikin senyum.",
      "Kayaknya hari ini kamu butuh jeda sebentar.",
      "Jangan lupa apresiasi diri sendiri.",
      "Ada orang yang senang kalau lihat kamu bahagia.",
      "Pelan-pelan juga progress. Tidak semua harus buru-buru.",
      "Kamu pantas dapat momen ringan kayak gini.",
      "Istirahat bukan kemalasan. Kadang itu cara tubuh bilang hati-hati.",
      "Hari yang biasa saja tetap berharga. Termasuk yang gabut.",
      "Kamu boleh tidak produktif sebentar. Dunia tidak akan runtuh.",
      "Satu klik kecil tetap langkah. Termasuk langkah ke sofa.",
      "Kalau lagi berat, ingat: kamu sudah sampai di sini.",
      "Minum air sebentar juga termasuk merawat diri.",
      "Kamu tidak perlu sempurna untuk pantas istirahat.",
      "Semoga besok sedikit lebih ringan dari hari ini.",
      "Boleh senyum dulu. Alasan menyusul.",
      "Kamu sudah melakukan cukup banyak hari ini, meski terasa biasa.",
      "Ambil napas. Lepas. Lanjut lagi nanti.",
      "Gabut hari ini tidak menghapus kebaikan yang pernah kamu lakukan.",
      "Semoga ada angin sejuk, teh hangat, atau meme bagus menunggumu.",
      "Kamu penting. Bahkan saat sedang tidak melakukan apa-apa.",
      "Terima kasih sudah meluangkan waktu untuk diri sendiri.",
      "Kalau butuh jeda, website ini tidak akan marah.",
      "Semoga malammu tenang, atau siangmu tidak terlalu ribet.",
    ],
    tantangan: [
      "Cari benda warna biru di sekitar kamu.",
      "Coba senyum 3 detik tanpa alasan.",
      "Pejamkan mata, tarik napas dalam. Selesai? Bagus.",
      "Sebutkan 3 hal kecil yang bikin hari ini oke.",
      "Minum air sekarang. Tubuhmu bilang terima kasih.",
      "Stretch tangan ke atas 5 detik. Bonus: terlihat aneh.",
      "Klik lagi, tapi kali ini dengan jari yang berbeda.",
      "Tebak warna yang paling menonjol di layar ini.",
      "Diam 5 detik tanpa mikirin apa-apa. Sulit? Normal.",
      "Lihat ke luar jendela 3 detik. Laporkan ke diri sendiri.",
      "Hitung berapa benda di dekatmu yang bisa kamu pegang.",
      "Ubah posisi dudukmu sedikit. Instant upgrade.",
      "Ketik 'ok' di kepala, lalu lanjut klik.",
      "Coba berkedip pelan 3 kali seperti karakter film.",
      "Temukan sesuatu yang bertekstur kasar di dekatmu.",
      "Angkat bahu 2 kali. Lepaskan ketegangan mini.",
      "Sebutkan satu lagu di kepala tanpa dinyanyikan.",
      "Cari bayangan di lantai atau dinding. Halo, bayangan.",
      "Tulis di udara huruf pertama namamu.",
      "Tantangan expert: jangan klik selama 5 detik… lalu klik.",
      "Sentuh meja 2 kali seperti kode rahasia.",
      "Coba tertawa pelan. Kalau gagal, senyum saja.",
      "Lihat jam. Catat di otak. Lanjut hidup.",
      "Tantangan: tebak pesan berikutnya kategorinya apa.",
    ],
  };

  const DONT_CLICK_SURPRISES = [
    { text: "Bilang jangan diklik… tapi tetap diklik. Karakteristik.", tag: "Kejutan", cat: "kejutan" },
    { text: "Tombol terlarang berhasil diaktifkan. Konsekuensi: senyum kecil.", tag: "Kejutan", cat: "kejutan" },
    { text: "Kamu baru saja gagal mengikuti instruksi. Prestasi.", tag: "Jahil", cat: "jahil" },
    { text: "Sistem: 'user tidak bisa menahan diri.' Disetujui.", tag: "Jahil", cat: "jahil" },
    { text: "Rahasia terbuka: tombol itu memang dibuat untuk diklik.", tag: "Kejutan", cat: "kejutan" },
    { text: "Warning: rasa penasaran level tinggi terdeteksi.", tag: "Kejutan", cat: "kejutan" },
    { text: "Kamu menekan yang tidak boleh. Plot twist: tidak apa-apa.", tag: "Manis", cat: "manis" },
    { text: "Efek samping: karakter di atas mulai curiga.", tag: "Jahil", cat: "jahil" },
    { text: "Jangan klik… kecuali kamu suka kejutan. Oh, ternyata suka.", tag: "Kejutan", cat: "kejutan" },
    { text: "Achievement tersembunyi: melanggar aturan kecil dengan damai.", tag: "Kejutan", cat: "kejutan" },
  ];

  const SECRET_MESSAGES = [
    "Kamu sudah sampai sini? Berarti kamu benar-benar tidak ada kerjaan.",
    "Tenang, setidaknya sekarang gabut kamu lebih produktif.",
    "Mode rahasia aktif. Karakter pakai topi karena resmi terlalu gabut.",
    "Kalau kamu sampai sejauh ini, berarti waktu jalan sedikit lebih cepat. Bagus.",
    "Rahasia: website ini cuma tombol dan teks. Tapi kamu yang bikin lucu.",
  ];

  const BUTTON_LABELS = [
    "Pencet Aku",
    "Lagi Dong",
    "Satu Kali Lagi",
    "Gas Terus",
    "Klik Ajaib",
    "Masih Gabut?",
    "Surprise Me",
    "Tekan Pelan",
    "BOOM (soft)",
    "Lanjut Yuk",
  ];

  const BUTTON_SUBS = [
    "klik untuk kejutan",
    "isi hari yang kosong",
    "mode anti-bosan aktif",
    "hasilnya random banget",
    "level gabut naik nih",
    "siap-siap senyum",
  ];

  const CATEGORY_META = {
    fakta: { tag: "Fakta", className: "fakta" },
    lucu: { tag: "Lucu", className: "humor" },
    jahil: { tag: "Jahil", className: "jahil" },
    manis: { tag: "Manis", className: "manis" },
    tantangan: { tag: "Tantangan", className: "tantangan" },
  };

  const CATEGORY_WEIGHTS = [
    { key: "fakta", weight: 22 },
    { key: "lucu", weight: 24 },
    { key: "jahil", weight: 18 },
    { key: "manis", weight: 18 },
    { key: "tantangan", weight: 18 },
  ];

  /* =========================================================
     LEVELS & ACHIEVEMENTS
     ========================================================= */
  const LEVELS = [
    { level: 1, name: "Pemula", min: 0, mood: "idle" },
    { level: 2, name: "Gabut Ringan", min: 5, mood: "happy" },
    { level: 3, name: "Gabut Menengah", min: 15, mood: "wow" },
    { level: 4, name: "Gabut Berat", min: 30, mood: "mischief" },
    { level: 5, name: "Master Gabut", min: 50, mood: "happy" },
    { level: 6, name: "Legenda Sofa", min: 80, mood: "sleepy" },
  ];

  const ACHIEVEMENTS = [
    { id: "pemula", name: "Pemula Gabut", at: 1 },
    { id: "ahli", name: "Ahli Pencet Tombol", at: 20 },
    { id: "penghuni", name: "Penghuni Tetap Website", at: 50 },
    { id: "master", name: "Master Gabut", at: 80 },
  ];

  const SECRET_AT = 35;
  const STORAGE_KEY = "tombolGabut_v2";
  const RECENT_LIMIT = 18;

  /* =========================================================
     SOUND
     ========================================================= */
  const Sound = (() => {
    let ctx = null;
    let enabled = true;
    let bgm = null;
    let bgmStarted = false;
    let bgmReady = false;
    const BGM_VOLUME = 0.45;

    function getCtx() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      return ctx;
    }

    function resume() {
      const c = getCtx();
      if (c && c.state === "suspended") c.resume();
    }

    function initBgm() {
      if (bgm) return bgm;
      bgm = document.getElementById("bgm");
      if (!bgm) return null;

      bgm.volume = BGM_VOLUME;
      bgm.muted = false;

      const markReady = () => {
        bgmReady = true;
      };

      bgm.addEventListener("canplaythrough", markReady, { once: true });
      bgm.addEventListener("loadeddata", markReady, { once: true });

      if (bgm.error) {
        console.warn("[Tombol Gabut] BGM gagal dimuat:", bgm.error);
      }

      bgm.load();
      return bgm;
    }

    async function startBgm() {
      const audio = initBgm();
      if (!audio || !enabled) return false;

      audio.volume = BGM_VOLUME;
      audio.muted = false;

      if (!bgmReady && audio.readyState < 2) {
        await new Promise((resolve) => {
          const done = () => {
            bgmReady = true;
            resolve();
          };
          audio.addEventListener("canplaythrough", done, { once: true });
          audio.addEventListener("loadeddata", done, { once: true });
          setTimeout(done, 1200);
        });
      }

      try {
        await audio.play();
        bgmStarted = true;
        return true;
      } catch (err) {
        console.warn("[Tombol Gabut] BGM belum bisa diputar:", err.message);
        return false;
      }
    }

    function syncBgm() {
      const audio = initBgm();
      if (!audio) return;

      if (!enabled) {
        audio.pause();
        return;
      }

      if (bgmStarted || bgmReady) {
        audio.volume = BGM_VOLUME;
        audio.muted = false;
        audio.play().then(() => {
          bgmStarted = true;
        }).catch(() => {});
      }
    }

    function tone(freq, duration, type = "sine", gain = 0.08, when = 0) {
      if (!enabled) return;
      const c = getCtx();
      if (!c) return;
      resume();
      const t0 = c.currentTime + when;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + duration + 0.02);
    }

    return {
      click() { tone(520, 0.08, "triangle", 0.07); tone(780, 0.06, "sine", 0.04, 0.04); },
      pop() { tone(340, 0.1, "square", 0.04); tone(520, 0.12, "sine", 0.06, 0.05); },
      boop() { tone(220, 0.12, "sawtooth", 0.04); tone(180, 0.14, "triangle", 0.05, 0.06); },
      levelUp() { tone(392, 0.1, "sine", 0.06); tone(523, 0.1, "sine", 0.06, 0.1); tone(659, 0.14, "sine", 0.07, 0.2); },
      unlock() { tone(440, 0.08, "triangle", 0.05); tone(554, 0.08, "triangle", 0.05, 0.08); tone(659, 0.1, "triangle", 0.06, 0.16); tone(880, 0.16, "sine", 0.05, 0.26); },
      secret() { tone(300, 0.15, "sine", 0.05); tone(450, 0.15, "sine", 0.05, 0.12); tone(600, 0.2, "triangle", 0.06, 0.28); },
      setEnabled(v) {
        enabled = Boolean(v);
        syncBgm();
        try { localStorage.setItem("tombolGabut_sound", enabled ? "1" : "0"); } catch (_) {}
      },
      loadPreference() {
        try {
          if (localStorage.getItem("tombolGabut_sound") === "0") enabled = false;
        } catch (_) {}
        initBgm();
        syncBgm();
        return enabled;
      },
      isEnabled() { return enabled; },
      onUserInteract() {
        resume();
        startBgm();
      },
    };
  })();

  /* =========================================================
     DOM & STATE
     ========================================================= */
  const els = {
    app: document.getElementById("app"),
    clickCount: document.getElementById("clickCount"),
    levelName: document.getElementById("levelName"),
    levelNum: document.getElementById("levelNum"),
    progressFill: document.getElementById("progressFill"),
    progressHint: document.getElementById("progressHint"),
    character: document.getElementById("character"),
    speechBubble: document.getElementById("speechBubble"),
    speechText: document.getElementById("speechText"),
    messageCard: document.getElementById("messageCard"),
    messageTag: document.getElementById("messageTag"),
    messageText: document.getElementById("messageText"),
    pressBtn: document.getElementById("pressBtn"),
    btnLabel: document.getElementById("btnLabel"),
    btnSub: document.getElementById("btnSub"),
    dontBtn: document.getElementById("dontBtn"),
    achList: document.getElementById("achList"),
    toast: document.getElementById("toast"),
    fxLayer: document.getElementById("fxLayer"),
    secretModal: document.getElementById("secretModal"),
    secretText: document.getElementById("secretText"),
    secretClose: document.getElementById("secretClose"),
    modalBadge: document.getElementById("modalBadge"),
    soundToggle: document.getElementById("soundToggle"),
    soundIcon: document.getElementById("soundIcon"),
  };

  const state = {
    clicks: 0,
    dontClicks: 0,
    unlocked: {},
    secretUnlocked: false,
    recent: [],
  };

  /* =========================================================
     HELPERS
     ========================================================= */
  function totalContentCount() {
    return Object.values(CONTENT).reduce((sum, arr) => sum + arr.length, 0);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      state.clicks = Number(data.clicks) || 0;
      state.dontClicks = Number(data.dontClicks) || 0;
      state.unlocked = data.unlocked || {};
      state.secretUnlocked = Boolean(data.secretUnlocked);
      state.recent = Array.isArray(data.recent) ? data.recent : [];
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        clicks: state.clicks,
        dontClicks: state.dontClicks,
        unlocked: state.unlocked,
        secretUnlocked: state.secretUnlocked,
        recent: state.recent.slice(-RECENT_LIMIT),
      }));
    } catch (_) {}
  }

  function getLevelInfo(clicks) {
    let current = LEVELS[0];
    let next = LEVELS[1] || null;
    for (let i = 0; i < LEVELS.length; i++) {
      if (clicks >= LEVELS[i].min) {
        current = LEVELS[i];
        next = LEVELS[i + 1] || null;
      }
    }
    return { current, next };
  }

  function pickCategory() {
    const total = CATEGORY_WEIGHTS.reduce((s, c) => s + c.weight, 0);
    let r = Math.random() * total;
    for (const c of CATEGORY_WEIGHTS) {
      r -= c.weight;
      if (r <= 0) return c.key;
    }
    return "lucu";
  }

  function pickContent() {
    // Prefer fresh category, then avoid recent keys
    let category = pickCategory();
    let pool = CONTENT[category];
    let key;
    let tries = 0;

    do {
      if (tries > 0 && tries % 5 === 0) {
        category = pickCategory();
        pool = CONTENT[category];
      }
      const idx = Math.floor(Math.random() * pool.length);
      key = `${category}:${idx}`;
      tries++;
    } while (state.recent.includes(key) && tries < 60);

    // Soft reset if almost all seen
    if (state.recent.length >= Math.min(RECENT_LIMIT, totalContentCount() - 5)) {
      state.recent = state.recent.slice(-8);
    }

    state.recent.push(key);
    if (state.recent.length > RECENT_LIMIT) state.recent.shift();

    const idx = Number(key.split(":")[1]);
    const meta = CATEGORY_META[category];
    return {
      text: CONTENT[category][idx],
      tag: meta.tag,
      className: meta.className,
      category,
    };
  }

  function showToast(text) {
    els.toast.hidden = false;
    els.toast.textContent = text;
    els.toast.classList.remove("show");
    void els.toast.offsetWidth;
    els.toast.classList.add("show");
  }

  function spawnParticles(x, y, icons) {
    const set = icons || ["✨", "⭐", "💫", "🟡", "🧡", "💚"];
    const count = 6 + Math.floor(Math.random() * 4);
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "particle";
      el.textContent = set[Math.floor(Math.random() * set.length)];
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const dist = 40 + Math.random() * 70;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--dy", `${Math.sin(angle) * dist - 30}px`);
      el.style.setProperty("--rot", `${-40 + Math.random() * 80}deg`);
      els.fxLayer.appendChild(el);
      setTimeout(() => el.remove(), 950);
    }
  }

  function setMessage(msg) {
    els.messageCard.classList.remove("flip");
    void els.messageCard.offsetWidth;
    els.messageCard.classList.add("flip");
    els.messageTag.textContent = msg.tag;
    els.messageTag.className = `message-tag ${msg.className}`;
    els.messageText.textContent = msg.text;
  }

  function setSpeech(text) {
    els.speechText.textContent = text;
    els.speechBubble.classList.remove("refresh");
    void els.speechBubble.offsetWidth;
    els.speechBubble.classList.add("refresh");
  }

  function updateButtonSkin() {
    els.btnLabel.textContent = BUTTON_LABELS[state.clicks % BUTTON_LABELS.length];
    els.btnSub.textContent = BUTTON_SUBS[state.clicks % BUTTON_SUBS.length];
  }

  function applySecretVisual(on) {
    els.character.classList.toggle("secret-mode", on);
    els.app.classList.toggle("secret-glow", on);
    if (on) els.character.dataset.mood = "secret";
  }

  function updateUI() {
    const { current, next } = getLevelInfo(state.clicks);

    els.clickCount.textContent = String(state.clicks);
    els.levelName.textContent = `Level Gabut: ${current.name}`;
    els.levelNum.textContent = `Lv.${current.level}`;

    let percent = 100;
    let hint = "Level maksimal. Legenda sofa sejati.";
    if (next) {
      const span = next.min - current.min;
      const progress = state.clicks - current.min;
      percent = Math.min(100, Math.round((progress / span) * 100));
      hint = `${state.clicks} / ${next.min} klik ke level berikutnya (${next.min - state.clicks} lagi)`;
    }

    els.progressFill.style.width = `${percent}%`;
    els.progressHint.textContent = hint;
    document.querySelector(".progress-track").setAttribute("aria-valuenow", String(percent));

    if (state.secretUnlocked) {
      applySecretVisual(true);
    } else {
      applySecretVisual(false);
      els.character.dataset.mood = current.mood;
    }

    ACHIEVEMENTS.forEach((ach) => {
      const item = els.achList.querySelector(`[data-id="${ach.id}"]`);
      if (!item) return;
      const unlocked = Boolean(state.unlocked[ach.id]);
      item.classList.toggle("locked", !unlocked);
      item.classList.toggle("unlocked", unlocked);
    });

    updateButtonSkin();
  }

  function checkAchievements() {
    ACHIEVEMENTS.forEach((ach) => {
      if (state.clicks >= ach.at && !state.unlocked[ach.id]) {
        state.unlocked[ach.id] = true;
        Sound.unlock();
        showToast(`Achievement: ${ach.name}!`);
      }
    });
  }

  function maybeUnlockSecret() {
    if (state.clicks < SECRET_AT || state.secretUnlocked) return;
    state.secretUnlocked = true;
    applySecretVisual(true);
    const msg = SECRET_MESSAGES[Math.floor(Math.random() * SECRET_MESSAGES.length)];
    els.modalBadge.textContent = "Mode Rahasia";
    els.secretText.textContent = msg;
    els.secretModal.hidden = false;
    Sound.secret();
    showToast("Mode rahasia terbuka!");
    setSpeech("Topi rahasia unlocked.");
  }

  function particleFrom(el, icons) {
    const rect = el.getBoundingClientRect();
    const appRect = els.app.getBoundingClientRect();
    spawnParticles(
      rect.left + rect.width / 2 - appRect.left,
      rect.top + rect.height / 2 - appRect.top,
      icons
    );
  }

  /* =========================================================
     HANDLERS
     ========================================================= */
  function onPress() {
    Sound.onUserInteract();
    Sound.click();

    const prevLevel = getLevelInfo(state.clicks).current.level;
    state.clicks += 1;

    els.pressBtn.classList.remove("pressed", "wiggle");
    void els.pressBtn.offsetWidth;
    els.pressBtn.classList.add("pressed", "wiggle");
    setTimeout(() => els.pressBtn.classList.remove("pressed"), 180);

    els.clickCount.classList.remove("pop");
    void els.clickCount.offsetWidth;
    els.clickCount.classList.add("pop");

    els.character.dataset.mood = "bounce";
    setTimeout(() => {
      if (state.secretUnlocked) {
        els.character.dataset.mood = "secret";
      } else {
        els.character.dataset.mood = getLevelInfo(state.clicks).current.mood;
      }
    }, 400);

    particleFrom(els.pressBtn);
    setMessage(pickContent());

    const nextLevel = getLevelInfo(state.clicks).current.level;
    if (nextLevel > prevLevel) {
      Sound.levelUp();
      showToast(`Naik level! ${getLevelInfo(state.clicks).current.name}`);
      setSpeech("Level naik! Karakter ikut senang.");
    } else if (state.clicks % 8 === 0) {
      Sound.pop();
      setSpeech("Masih gabut? Oke, lanjut.");
    }

    if (state.clicks === 10) setSpeech("Sepuluh klik. Kita semakin akrab.");
    if (state.clicks === 20) setSpeech("Dua puluh… sofa mulai curiga.");
    if (state.clicks === 50) setSpeech("Penghuni tetap detected.");

    checkAchievements();
    maybeUnlockSecret();
    updateUI();
    saveState();
  }

  function onDontClick() {
    Sound.onUserInteract();
    Sound.boop();
    state.dontClicks += 1;

    els.dontBtn.classList.remove("shake");
    void els.dontBtn.offsetWidth;
    els.dontBtn.classList.add("shake");

    particleFrom(els.dontBtn, ["💥", "😈", "⚠️", "🙈", "✨"]);

    const surprise = DONT_CLICK_SURPRISES[state.dontClicks % DONT_CLICK_SURPRISES.length];
    setMessage({
      text: surprise.text,
      tag: surprise.tag,
      className: surprise.cat,
    });
    setSpeech("Eh, diklik juga…");

    // Bonus: every 5th "jangan klik" gives a free main click progress
    if (state.dontClicks % 5 === 0) {
      state.clicks += 1;
      showToast("Bonus +1 klik karena bandel!");
      checkAchievements();
      maybeUnlockSecret();
    }

    updateUI();
    saveState();
  }

  function syncSoundUI() {
    const on = Sound.isEnabled();
    els.soundIcon.textContent = on ? "🔊" : "🔇";
    els.soundToggle.setAttribute("aria-pressed", on ? "true" : "false");
  }

  function init() {
    loadState();
    Sound.loadPreference();
    syncSoundUI();
    updateUI();

    if (state.clicks === 0) {
      setSpeech("Lagi gabut? Coba pencet tombol ini.");
    } else {
      setSpeech("Selamat datang kembali, pejuang gabut.");
      setMessage({
        text: "Progress tersimpan. Lanjut pencet aja.",
        tag: "Lanjut",
        className: "fakta",
      });
    }

    els.pressBtn.addEventListener("click", onPress);
    els.dontBtn.addEventListener("click", onDontClick);

    els.soundToggle.addEventListener("click", () => {
      const willEnable = !Sound.isEnabled();
      Sound.setEnabled(willEnable);
      if (willEnable) Sound.onUserInteract();
      syncSoundUI();
      if (Sound.isEnabled()) Sound.pop();
    });

    // Pastikan BGM jalan setelah interaksi pertama (klik/tap di mana saja)
    const bootAudio = () => {
      Sound.onUserInteract();
    };
    document.addEventListener("pointerdown", bootAudio, { once: true });
    document.addEventListener("keydown", bootAudio, { once: true });

    els.secretClose.addEventListener("click", () => {
      els.secretModal.hidden = true;
    });
    els.secretModal.querySelector(".modal-backdrop").addEventListener("click", () => {
      els.secretModal.hidden = true;
    });

    setInterval(() => {
      if (document.hidden) return;
      els.pressBtn.classList.remove("wiggle");
      void els.pressBtn.offsetWidth;
      els.pressBtn.classList.add("wiggle");
    }, 8000);

    // Dev-friendly: log content count once
    console.info(`[Tombol Gabut] ${totalContentCount()} konten random siap.`);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
