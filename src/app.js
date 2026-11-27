import { createLabelTracker } from "./labels.js";
import { createSurfaces } from "./surfaces.js";
import { createSolarSystem } from "./solar-system.js";
import { createDeepSky } from "./deep-sky.js";

function startApp() {
  /* =====================================================================
     1. GROUNDED ASTRONOMICAL DATABASE (NASA & Verified Astronomy Sources)
     ===================================================================== */
  const SOLAR_OBJECTS = [
    {
      id: "sun",
      name: "Matahari",
      category: "Bintang Katai Kuning (G2V)",
      color: "#fbbf24",
      hex: 0xfbbf24,
      radius: 4.0,
      orbitRadius: 0,
      orbitSpeed: 0,
      desc: "Bintang pusat Tata Surya berusia ~4,6 miliar tahun yang menyimpan 99,86% total massa Tata Surya dan menopang orbit seluruh planet.",
      metrics: [
        { label: "Diameter", value: "1.392.700 km" },
        { label: "Suhu Permukaan", value: "~5.500 °C" },
        { label: "Ukuran vs Bumi", value: "~109× Bumi" },
        { label: "Tipe Spektrum", value: "G2V" },
      ],
      approachDist: 14,
    },
    {
      id: "mercury",
      name: "Merkurius",
      category: "Planet Kebumian",
      color: "#a8a29e",
      hex: 0xa8a29e,
      radius: 0.65,
      orbitRadius: 8.0,
      orbitSpeed: 1.55,
      desc: "Planet terkecil dan terdekat dari Matahari tanpa satelit alami. Satu kali revolusi penuhnya hanya berlangsung 88 hari Bumi.",
      metrics: [
        { label: "Jarak Matahari", value: "57,9 juta km" },
        { label: "Diameter", value: "4.879 km" },
        { label: "Periode Orbit", value: "88,0 hari" },
        { label: "Gravitasi", value: "3,7 m/s²" },
      ],
      approachDist: 4.5,
    },
    {
      id: "venus",
      name: "Venus",
      category: "Planet Kebumian",
      color: "#eab308",
      hex: 0xeab308,
      radius: 1.05,
      orbitRadius: 11.2,
      orbitSpeed: 1.15,
      desc: "Planet terpanas di Tata Surya akibat atmosfer tebal CO₂ (~96%) yang memerangkap panas hingga rata-rata ~462 °C. Berotasi berlawanan arah.",
      metrics: [
        { label: "Jarak Matahari", value: "108,2 juta km" },
        { label: "Diameter", value: "12.104 km" },
        { label: "Periode Orbit", value: "224,7 hari" },
        { label: "Suhu Rata-rata", value: "~462 °C" },
      ],
      approachDist: 5.0,
    },
    {
      id: "earth",
      name: "Bumi",
      category: "Planet Kebumian",
      color: "#38bdf8",
      hex: 0x38bdf8,
      radius: 1.15,
      orbitRadius: 15.0,
      orbitSpeed: 0.92,
      hasMoon: true,
      desc: "Rumah kita, berjarak 1 AU dari Matahari dengan lautan cair dan atmosfer nitrogen-oksigen. Ditemani Bulan yang mengorbit setiap 27,3 hari.",
      metrics: [
        { label: "Jarak Matahari", value: "149,6 juta km" },
        { label: "Diameter", value: "12.756 km" },
        { label: "Periode Orbit", value: "365,2 hari" },
        { label: "Satelit Alami", value: "1 (Bulan)" },
      ],
      approachDist: 5.2,
    },
    {
      id: "mars",
      name: "Mars",
      category: "Planet Kebumian",
      color: "#ef4444",
      hex: 0xef4444,
      radius: 0.85,
      orbitRadius: 19.2,
      orbitSpeed: 0.72,
      desc: "Planet Merah kaya oksida besi di permukaannya dengan gravitasi 3,7 m/s² dan periode orbit hampir dua tahun Bumi.",
      metrics: [
        { label: "Jarak Matahari", value: "228,0 juta km" },
        { label: "Diameter", value: "6.792 km" },
        { label: "Periode Orbit", value: "687,0 hari" },
        { label: "Gravitasi", value: "3,7 m/s²" },
      ],
      approachDist: 4.8,
    },
    {
      id: "jupiter",
      name: "Jupiter",
      category: "Raksasa Gas",
      color: "#f59e0b",
      hex: 0xf59e0b,
      radius: 2.5,
      orbitRadius: 26.8,
      orbitSpeed: 0.42,
      desc: "Planet terbesar di Tata Surya dengan diameter lebih dari 11 kali Bumi dan pita badai gas raksasa yang berotasi cepat setiap 9,9 jam.",
      metrics: [
        { label: "Jarak Matahari", value: "778,5 juta km" },
        { label: "Diameter", value: "142.984 km" },
        { label: "Periode Orbit", value: "4.331 hari" },
        { label: "Gravitasi", value: "23,1 m/s²" },
      ],
      approachDist: 8.8,
    },
    {
      id: "saturn",
      name: "Saturnus",
      category: "Raksasa Gas Bercincin",
      color: "#fcd34d",
      hex: 0xfcd34d,
      radius: 2.1,
      orbitRadius: 34.8,
      orbitSpeed: 0.3,
      hasRings: true,
      desc: "Terkenal dengan sistem cincin es dan batuan yang megah. Memiliki massa jenis rata-rata 687 kg/m³, lebih rendah daripada air.",
      metrics: [
        { label: "Jarak Matahari", value: "1.432 juta km" },
        { label: "Diameter", value: "120.536 km" },
        { label: "Periode Orbit", value: "10.747 hari" },
        { label: "Massa Jenis", value: "687 kg/m³" },
      ],
      approachDist: 9.5,
    },
    {
      id: "uranus",
      name: "Uranus",
      category: "Raksasa Es",
      color: "#22d3ee",
      hex: 0x22d3ee,
      radius: 1.5,
      orbitRadius: 42.0,
      orbitSpeed: 0.21,
      hasThinRing: true,
      desc: "Raksasa es berwarna biru-sian yang berotasi miring ekstrem dan membutuhkan sekitar 84 tahun Bumi untuk sekali mengitari Matahari.",
      metrics: [
        { label: "Jarak Matahari", value: "2.867 juta km" },
        { label: "Diameter", value: "51.118 km" },
        { label: "Periode Orbit", value: "30.589 hari" },
        { label: "Gravitasi", value: "8,7 m/s²" },
      ],
      approachDist: 6.8,
    },
    {
      id: "neptune",
      name: "Neptunus",
      category: "Raksasa Es",
      color: "#3b82f6",
      hex: 0x3b82f6,
      radius: 1.45,
      orbitRadius: 48.5,
      orbitSpeed: 0.16,
      desc: "Planet terjauh di Tata Surya yang berjarak lebih dari 30 AU dari Matahari, menyelesaikan satu orbit penuh dalam ~165 tahun Bumi.",
      metrics: [
        { label: "Jarak Matahari", value: "4.515 juta km" },
        { label: "Diameter", value: "49.528 km" },
        { label: "Periode Orbit", value: "59.800 hari" },
        { label: "Gravitasi", value: "11,0 m/s²" },
      ],
      approachDist: 6.8,
    },
  ];

  const STAR_OBJECTS = [
    {
      id: "proxima",
      name: "Proxima Centauri",
      category: "Bintang Katai Merah (M5 V)",
      color: "#fb7185",
      hex: 0xfb7185,
      pos: [56, 16, 30],
      size: 1.6,
      desc: "Tetangga bintang terdekat dari Matahari di rasi Centaurus. Merupakan bintang katai merah kecil yang jauh lebih redup dari Matahari.",
      metrics: [
        { label: "Jarak", value: "4,25 thn cahaya" },
        { label: "Tipe Spektrum", value: "M5 V" },
        { label: "Warna", value: "Merah" },
        { label: "Lokasi", value: "Bima Sakti" },
      ],
      approachDist: 14,
    },
    {
      id: "sirius",
      name: "Sirius",
      category: "Bintang Deret Utama (A1 V)",
      color: "#bae6fd",
      hex: 0xbae6fd,
      pos: [-52, 22, 42],
      size: 2.3,
      desc: "Bintang paling terang di langit malam Bumi, terletak di rasi Canis Major. Sistem biner dengan cahaya ~23–26 kali lebih terang dari Matahari.",
      metrics: [
        { label: "Jarak", value: "8,6 thn cahaya" },
        { label: "Tipe Spektrum", value: "A1 V" },
        { label: "Luminositas", value: "~23–26× Matahari" },
        { label: "Rasi", value: "Canis Major" },
      ],
      approachDist: 15,
    },
    {
      id: "vega",
      name: "Vega",
      category: "Bintang Putih-Biru (A0)",
      color: "#e0f2fe",
      hex: 0xe0f2fe,
      pos: [40, 34, -58],
      size: 2.1,
      desc: "Bintang paling terang di rasi Lyra dan salah satu bintang paling terang di langit utara, memancarkan sekitar 60 kali luminositas Matahari.",
      metrics: [
        { label: "Jarak", value: "25 thn cahaya" },
        { label: "Tipe Spektrum", value: "A0" },
        { label: "Luminositas", value: "~60× Matahari" },
        { label: "Rasi", value: "Lyra" },
      ],
      approachDist: 15,
    },
    {
      id: "polaris",
      name: "Polaris (Bintang Utara)",
      category: "Superraksasa Kuning",
      color: "#fef08a",
      hex: 0xfef08a,
      pos: [8, 56, -28],
      size: 2.4,
      desc: "Terletak sangat dekat dengan kutub langit utara sehingga menjadi penunjuk arah utara bagi para navigator dan astronot.",
      metrics: [
        { label: "Jarak", value: "433 thn cahaya" },
        { label: "Tipe", value: "Superraksasa Kuning" },
        { label: "Peran", value: "Bintang Kutub Utara" },
        { label: "Rasi", value: "Ursa Minor" },
      ],
      approachDist: 16,
    },
    {
      id: "betelgeuse",
      name: "Betelgeuse",
      category: "Superraksasa Merah (M2)",
      color: "#f97316",
      hex: 0xf97316,
      pos: [-74, 18, -46],
      size: 3.2,
      desc: "Bintang superraksasa merah kolosal di bahu rasi Orion dengan suhu permukaan ~3.000–3.500 K dan ukuran ratusan kali lebih besar dari Matahari.",
      metrics: [
        { label: "Jarak", value: "~643–700 thn cahaya" },
        { label: "Tipe Spektrum", value: "M2 (Superraksasa)" },
        { label: "Suhu Permukaan", value: "~3.000–3.500 K" },
        { label: "Rasi", value: "Orion" },
      ],
      approachDist: 18,
    },
    {
      id: "rigel",
      name: "Rigel",
      category: "Superraksasa Biru (B8 Ia)",
      color: "#60a5fa",
      hex: 0x60a5fa,
      pos: [-64, 10, 56],
      size: 2.8,
      desc: "Bintang paling terang di rasi Orion. Superraksasa biru-putih yang sangat panas (~12.100 K) dan puluhan ribu kali lebih terang daripada Matahari.",
      metrics: [
        { label: "Jarak", value: "~860 thn cahaya" },
        { label: "Tipe Spektrum", value: "B8 Ia" },
        { label: "Suhu Permukaan", value: "~12.100 K" },
        { label: "Rasi", value: "Orion" },
      ],
      approachDist: 18,
    },
  ];

  const GALAXY_OBJECTS = [
    {
      id: "milkyway",
      name: "Galaksi Bima Sakti",
      category: "Galaksi Spiral Berbatang (Rumah Kita)",
      color: "#38bdf8",
      hex: 0x38bdf8,
      pos: [0, 0, 0],
      tilt: [0.05, 0, 0.04],
      type: "milkyway",
      desc: "Galaksi spiral tempat Tata Surya kita mengorbit pada jarak ~25.000 tahun cahaya dari pusatnya (Sagittarius A*). Berisi ratusan miliar bintang.",
      metrics: [
        { label: "Diameter", value: "~100.000 thn cahaya" },
        { label: "Posisi Tata Surya", value: "~25.000 thn cahaya" },
        { label: "Pusat Galaksi", value: "Sagittarius A*" },
        { label: "Tipe", value: "Spiral Berbatang" },
      ],
      approachDist: 95,
    },
    {
      id: "lmc",
      name: "Awan Magellan Besar",
      category: "Galaksi Satelit Bima Sakti",
      color: "#a78bfa",
      hex: 0xa78bfa,
      pos: [95, 25, 80],
      tilt: [0.4, 0.3, 0.2],
      type: "irregular",
      scale: 0.35,
      desc: "Galaksi satelit terdekat yang dapat diamati dengan mata telanjang dari belahan bumi selatan, mengorbit tidak jauh dari Bima Sakti.",
      metrics: [
        { label: "Jarak", value: "~160.000 thn cahaya" },
        { label: "Tipe", value: "Satelit / Tak Beraturan" },
        { label: "Grup", value: "Grup Lokal" },
        { label: "Visibilitas", value: "Mata Telanjang (Selatan)" },
      ],
      approachDist: 42,
    },
    {
      id: "andromeda",
      name: "Galaksi Andromeda (M31)",
      category: "Galaksi Spiral Besar",
      color: "#c084fc",
      hex: 0xc084fc,
      pos: [165, 58, -110],
      tilt: [0.55, 0.4, -0.25],
      type: "spiral",
      scale: 0.78,
      desc: "Galaksi spiral besar terdekat dari Bima Sakti dengan struktur tampak ~260.000 tahun cahaya dan ~200 miliar+ bintang. Diprediksi bergabung dengan Bima Sakti ~4 miliar tahun lagi.",
      metrics: [
        { label: "Jarak", value: "2,5 juta thn cahaya" },
        { label: "Diameter Tampak", value: "~260.000 thn cahaya" },
        { label: "Bintang", value: "~200 miliar+" },
        { label: "Tipe", value: "Spiral Berbatang" },
      ],
      approachDist: 62,
    },
    {
      id: "triangulum",
      name: "Galaksi Triangulum (M33)",
      category: "Galaksi Spiral Grup Lokal",
      color: "#67e8f9",
      hex: 0x67e8f9,
      pos: [135, 85, -55],
      tilt: [0.35, -0.5, 0.4],
      type: "spiral",
      scale: 0.46,
      desc: "Anggota terbesar ketiga di Grup Lokal setelah Andromeda dan Bima Sakti, terkenal dengan lengan spiral biru muda penuh pembentukan bintang.",
      metrics: [
        { label: "Jarak", value: "~3 juta thn cahaya" },
        { label: "Diameter", value: "~60.000 thn cahaya" },
        { label: "Grup", value: "Grup Lokal" },
        { label: "Tipe", value: "Spiral" },
      ],
      approachDist: 48,
    },
    {
      id: "pinwheel",
      name: "Galaksi Pinwheel (M101)",
      category: "Galaksi Spiral Raksasa",
      color: "#93c5fd",
      hex: 0x93c5fd,
      pos: [-165, 72, -105],
      tilt: [0.15, 0.2, 0.1],
      type: "spiral",
      scale: 0.68,
      desc: "Cakram spiral raksasa berisi bintang, gas, dan debu selebar 170.000 tahun cahaya, hampir dua kali diameter Bima Sakti.",
      metrics: [
        { label: "Diameter", value: "170.000 thn cahaya" },
        { label: "Skala vs Bima Sakti", value: "~1,7× lebih lebar" },
        { label: "Tipe", value: "Spiral Raksasa" },
        { label: "Katalog", value: "Messier 101" },
      ],
      approachDist: 56,
    },
    {
      id: "whirlpool",
      name: "Galaksi Whirlpool (M51)",
      category: "Galaksi Spiral Berinteraksi",
      color: "#f472b6",
      hex: 0xf472b6,
      pos: [-155, 32, 130],
      tilt: [0.45, 0.1, -0.2],
      type: "whirlpool",
      scale: 0.56,
      desc: "Galaksi spiral ikonik yang sedang berinteraksi gravitasi dengan galaksi pendamping NGC 5195, membentuk lengan spiral tajam yang memukau.",
      metrics: [
        { label: "Jarak", value: "~23–31 juta thn cahaya" },
        { label: "Diameter", value: "~90.000 thn cahaya" },
        { label: "Pasangan", value: "NGC 5195" },
        { label: "Katalog", value: "Messier 51" },
      ],
      approachDist: 52,
    },
    {
      id: "sombrero",
      name: "Galaksi Sombrero (M104)",
      category: "Galaksi Spiral Cakram Tepi",
      color: "#fde047",
      hex: 0xfde047,
      pos: [45, 55, -185],
      tilt: [1.38, 0.2, 0.1],
      type: "sombrero",
      scale: 0.62,
      desc: "Memiliki inti cahaya yang sangat terang dan jalur debu simetris menyerupai topi sombrero, dikelilingi sekitar 2.000 gugus bola bintang.",
      metrics: [
        { label: "Jarak", value: "28 juta thn cahaya" },
        { label: "Gugus Bola", value: "~2.000 gugus" },
        { label: "Katalog", value: "Messier 104" },
        { label: "Tipe", value: "Spiral / Cakram Debu" },
      ],
      approachDist: 54,
    },
    {
      id: "m87",
      name: "Messier 87 (M87)",
      category: "Galaksi Elips Superraksasa",
      color: "#fdba74",
      hex: 0xfdba74,
      pos: [-115, 95, 160],
      tilt: [0.3, 0.5, 0.2],
      type: "elliptical",
      scale: 0.72,
      desc: "Galaksi elips superraksasa di Gugus Virgo yang menjadi rumah bagi beberapa triliun bintang dan lubang hitam supermasif ikonik.",
      metrics: [
        { label: "Jarak", value: "54 juta thn cahaya" },
        { label: "Diameter", value: "~132.000 thn cahaya" },
        { label: "Bintang", value: "Beberapa triliun" },
        { label: "Tipe", value: "Elips Superraksasa" },
      ],
      approachDist: 58,
    },
  ];

  /* =====================================================================
     2. WORLD-LOCKED CEILING AR ARCHITECTURE & STATE
     ===================================================================== */
  // The astronaut stands at room origin (0, 0, 0).
  // The Cosmic Ceiling Portal is physically anchored in 3D world space
  // directly overhead on the ceiling at (0, CEILING_Y, 0).
  // Rotating the phone (gyroscope) or dragging rotates the astronaut's
  // FIRST-PERSON camera quaternion — the galaxy NEVER moves with the screen!
  const CEILING_Y = 58;

  const state = {
    mode: "sim", // 'sim' | 'ar'
    gyroActive: false,
    elevationDeg: 72,
    scaleMode: "solar", // 'solar' | 'milkyway' | 'universe'
    selectedId: null,
    isOrbitPlaying: true,
    showLabels: true,
    soundEnabled: false,
    catalogOpen: false,
    catalogTab: "solar",
    // Manual first-person look angles (used in Sim mode & as touch-drag offset in AR)
    lookYaw: 0,
    lookPitch: (84 * Math.PI) / 180,
    targetLookYaw: 0,
    targetLookPitch: (84 * Math.PI) / 180,
    // Zoom controls the scale & astronaut jetpack elevation toward the ceiling portal
    zoomNorm: 30, // 0 = very close up, 100 = deep universe wide view
    targetZoomNorm: 30,
    // Jetpack camera offset from room origin (0,0,0) when flying close to an object
    camPos: new THREE.Vector3(0, 0, 0),
    targetCamPos: new THREE.Vector3(0, 0, 0),
    // World-space anchor position & orientation of the ceiling portal
    anchorPos: new THREE.Vector3(0, CEILING_Y, 0),
    anchorQuat: new THREE.Quaternion(), // identity: lies flat parallel to ceiling overhead!
  };

  const dom = {
    landing: document.getElementById("landing"),
    landingMsg: document.getElementById("landing-msg"),
    btnModeSim: document.getElementById("btn-mode-sim"),
    btnModeAr: document.getElementById("btn-mode-ar"),
    video: document.getElementById("ar-camera-feed"),
    simBg: document.getElementById("sim-room-bg"),
    container: document.getElementById("webgl-container"),
    labelsLayer: document.getElementById("labels-layer"),
    statusWrap: document.getElementById("status-wrap"),
    portalStatus: document.getElementById("portal-status-text"),
    btnOverflow: document.getElementById("btn-overflow"),
    overflowMenu: document.getElementById("overflow-menu"),
    btnFullscreen: document.getElementById("btn-fullscreen"),
    floatingControls: document.getElementById("floating-controls"),
    btnResetViewFloat: document.getElementById("btn-reset-view-float"),
    bottomSheet: document.getElementById("bottom-sheet"),
    btnSheetToggle: document.getElementById("btn-sheet-toggle"),
    hudPitch: document.getElementById("hud-pitch-val"),
    hudScale: document.getElementById("hud-scale-val"),
    ceilingGuide: document.getElementById("ceiling-guide-overlay"),
    btnAr: document.getElementById("btn-ar-camera"),
    btnArLabel: document.getElementById("btn-ar-label"),
    btnAnchorHere: document.getElementById("btn-anchor-here"),
    btnLock: document.getElementById("btn-lock-portal"),
    iconLock: document.getElementById("icon-lock"),
    labelLock: document.getElementById("label-lock"),
    btnSound: document.getElementById("btn-sound"),
    iconSound: document.getElementById("icon-sound"),
    btnCatalog: document.getElementById("btn-catalog"),
    btnCloseCatalog: document.getElementById("btn-close-catalog"),
    catalogDrawer: document.getElementById("catalog-drawer"),
    catalogList: document.getElementById("catalog-list"),
    infoCard: document.getElementById("info-card"),
    infoDot: document.getElementById("info-dot"),
    infoName: document.getElementById("info-name"),
    infoCategory: document.getElementById("info-category"),
    infoDesc: document.getElementById("info-desc"),
    infoMetrics: document.getElementById("info-metrics"),
    btnCloseInfo: document.getElementById("btn-close-info"),
    btnCollapseInfo: document.getElementById("btn-collapse-info"),
    btnFlyCloser: document.getElementById("btn-fly-closer"),
    btnResetView: document.getElementById("btn-reset-view"),
    btnPointUp: document.getElementById("btn-point-up"),
    btnLockFromGuide: document.getElementById("btn-lock-from-guide"),
    btnZoomIn: document.getElementById("btn-zoom-in"),
    btnZoomOut: document.getElementById("btn-zoom-out"),
    btnPlayOrbit: document.getElementById("btn-play-orbit"),
    iconPlay: document.getElementById("icon-play"),
    btnToggleLabels: document.getElementById("btn-toggle-labels"),
    sliderZoom: document.getElementById("slider-zoom"),
    zoomReadout: document.getElementById("zoom-readout"),
    sliderPitch: document.getElementById("slider-pitch"),
    pitchSliderVal: document.getElementById("pitch-slider-val"),
    toast: document.getElementById("toast-box"),
  };

  /* =====================================================================
     3. WEB AUDIO API (SYNTHESIZED SPACE AMBIENT & HUD BEEPS)
     ===================================================================== */
  let audioCtx = null;
  let ambientGain = null;

  function initAudio() {
    if (audioCtx) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioCtx = new AudioContextClass();

    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    ambientGain = audioCtx.createGain();

    osc1.type = "sine";
    osc1.frequency.value = 55;
    osc2.type = "triangle";
    osc2.frequency.value = 82.4;

    filter.type = "lowpass";
    filter.frequency.value = 180;
    ambientGain.gain.value = 0.0;

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(ambientGain);
    ambientGain.connect(audioCtx.destination);
    osc1.start();
    osc2.start();
  }

  function playHudBeep(freq, duration) {
    if (!state.soundEnabled) return;
    initAudio();
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq || 780, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(
      (freq || 780) * 1.25,
      audioCtx.currentTime + (duration || 0.08),
    );
    gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      audioCtx.currentTime + (duration || 0.08),
    );
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + (duration || 0.08));
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    initAudio();
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    if (ambientGain && audioCtx) {
      ambientGain.gain.setTargetAtTime(
        state.soundEnabled ? 0.05 : 0.0,
        audioCtx.currentTime,
        0.3,
      );
    }
    dom.iconSound.firstElementChild.setAttribute(
      "href",
      state.soundEnabled ? "#glyph-volume-2" : "#glyph-volume-x",
    );
    dom.btnSound.classList.toggle("is-on", state.soundEnabled);
    if (state.soundEnabled) playHudBeep(640, 0.12);
    showToast(state.soundEnabled ? "Audio aktif" : "Audio dimatikan");
  }

  let toastTimer = null;
  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.classList.remove("opacity-0");
    dom.toast.classList.add("opacity-100");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.remove("opacity-100");
      dom.toast.classList.add("opacity-0");
    }, 3200);
  }

  /* =====================================================================
     4. THREE.JS WORLD-LOCKED SCENE & 3D ROOM REFERENCE
     ===================================================================== */
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    62,
    window.innerWidth / window.innerHeight,
    0.1,
    2400,
  );
  const compactDevice =
    matchMedia("(max-width: 700px), (pointer: coarse)").matches ||
    (navigator.deviceMemory || 8) <= 4;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "default",
    });
  } catch (_) {
    dom.landingMsg.textContent =
      "Buka file ini di browser yang mendukung WebGL untuk menjalankan visualisasi 3D.";
    dom.btnModeSim.disabled = true;
    dom.btnModeAr.disabled = true;
    return;
  }
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, compactDevice ? 1.5 : 1.8),
  );
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);
  dom.container.appendChild(renderer.domElement);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xe0e4ea, 0.5);
  scene.add(ambientLight);

  // Simulated 3D Room Architecture (so in Sim mode you literally see walls/floor vs ceiling-anchored galaxy!)
  const simRoomGroup = new THREE.Group();
  scene.add(simRoomGroup);

  (function buildSimulatedRoom() {
    const roomW = 140;
    const roomH = 90; // floor at -32, ceiling at +58
    const boxGeo = new THREE.BoxGeometry(roomW, roomH, roomW);
    const edges = new THREE.EdgesGeometry(boxGeo);
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.18,
    });
    const roomWire = new THREE.LineSegments(edges, lineMat);
    roomWire.position.y = CEILING_Y - roomH / 2;
    simRoomGroup.add(roomWire);

    // Floor grid at y = -32
    const floorGrid = new THREE.GridHelper(roomW, 14, 0x1e293b, 0x0f172a);
    floorGrid.position.y = CEILING_Y - roomH;
    simRoomGroup.add(floorGrid);

    // Ceiling structural grid at y = +58
    const ceilGrid = new THREE.GridHelper(roomW, 14, 0x0284c7, 0x0f172a);
    ceilGrid.material.transparent = true;
    ceilGrid.material.opacity = 0.1;
    ceilGrid.material.depthWrite = false;
    ceilGrid.position.y = CEILING_Y + 1;
    simRoomGroup.add(ceilGrid);
  })();

  // Master World-Anchored Ceiling Portal Root!
  // Physically positioned at state.anchorPos (default: (0, +58, 0) on the ceiling!)
  const portalRoot = new THREE.Group();
  portalRoot.position.copy(state.anchorPos);
  scene.add(portalRoot);

  // Glowing Ceiling Portal Ring (anchors the cosmic projection visually onto the room's ceiling!)
  const portalRingGroup = new THREE.Group();
  portalRoot.add(portalRingGroup);
  (function buildPortalRing() {
    const ringGeo = new THREE.RingGeometry(52, 54.2, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    portalRingGroup.add(ringMesh);

    const outerTicksPts = [];
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      outerTicksPts.push(
        new THREE.Vector3(Math.cos(a) * 57, 0, Math.sin(a) * 57),
      );
    }
    const outerRing = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(outerTicksPts),
      new THREE.LineBasicMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.25,
      }),
    );
    portalRingGroup.add(outerRing);
  })();

  // Inner Cosmic Content Group (scales smoothly with Zoom while staying anchored at portalRoot!)
  const cosmosContent = new THREE.Group();
  portalRoot.add(cosmosContent);

  const sunPointLight = new THREE.PointLight(0xfff3d6, 2.5, 260, 0.7);
  cosmosContent.add(sunPointLight);

  const surface = createSurfaces(renderer);
  const { solarLightPosition, cloudOffset } = surface;
  const {
    solarGroup,
    objectRegistry,
    clickableMeshes,
    orbitLines,
    planetNodes,
    moonPivot,
    moonData,
    sunMesh,
    belt,
    setInspectionMap,
    register,
  } = createSolarSystem(cosmosContent, compactDevice, SOLAR_OBJECTS, surface);
  const {
    milkyWayGroup,
    starsGroup,
    universeGroup,
    milkyWayDisk,
    skyDome,
    skyField,
    pointScale,
    previewScene,
    previewCamera,
    previewEarth,
    previewMoon,
  } = createDeepSky(
    renderer,
    scene,
    cosmosContent,
    compactDevice,
    GALAXY_OBJECTS,
    STAR_OBJECTS,
    register,
    orbitLines,
    surface,
  );
  /* =====================================================================
     5. FLOATING 2D LABELS OVER WORLD-ANCHORED 3D OBJECTS
     ===================================================================== */
  const labelElements = {};
  Object.values(objectRegistry).forEach((entry) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "celestial-label";
    el.innerHTML = `<span class="dot" style="background:${entry.data.color}"></span><span>${entry.data.name}</span>`;
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      selectAndFlyTo(entry.data.id);
    });
    dom.labelsLayer.appendChild(el);
    labelElements[entry.data.id] = el;
  });
  const labelTracker = createLabelTracker(
    objectRegistry,
    labelElements,
    dom,
    state,
    {
      solar: solarGroup,
      star: starsGroup,
      galaxy: universeGroup,
      milkyway: milkyWayGroup,
    },
  );

  /* =====================================================================
     6. TRUE 3-AXIS QUATERNION GYROSCOPE (WORLD-LOCKED CEILING TRACKING)
     ===================================================================== */
  const gyroQuat = new THREE.Quaternion();
  const smoothGyroQuat = new THREE.Quaternion();
  const zeeVec = new THREE.Vector3(0, 0, 1);
  const devEuler = new THREE.Euler();
  const q0Screen = new THREE.Quaternion();
  const q1BackCam = new THREE.Quaternion(-Math.sqrt(0.5), 0, 0, Math.sqrt(0.5)); // -PI/2 around X
  let hasGyroSample = false;

  function getScreenOrientationRad() {
    const angle =
      window.screen &&
      window.screen.orientation &&
      typeof window.screen.orientation.angle === "number"
        ? window.screen.orientation.angle
        : typeof window.orientation === "number"
          ? window.orientation
          : 0;
    return THREE.MathUtils.degToRad(angle || 0);
  }

  function handleDeviceOrientation(e) {
    if (
      typeof e.alpha !== "number" ||
      typeof e.beta !== "number" ||
      typeof e.gamma !== "number"
    )
      return;
    const alpha = THREE.MathUtils.degToRad(e.alpha);
    const beta = THREE.MathUtils.degToRad(e.beta);
    const gamma = THREE.MathUtils.degToRad(e.gamma);
    const orient = getScreenOrientationRad();

    // Standard Three.js DeviceOrientationControls quaternion conversion:
    // Locks the 3D world to physical room space!
    devEuler.set(beta, alpha, -gamma, "YXZ");
    gyroQuat.setFromEuler(devEuler);
    gyroQuat.multiply(q1BackCam);
    gyroQuat.multiply(q0Screen.setFromAxisAngle(zeeVec, -orient));

    if (!hasGyroSample) {
      smoothGyroQuat.copy(gyroQuat);
      hasGyroSample = true;
    }
    state.gyroActive = true;
  }

  // Anchor the Cosmic Portal directly onto whatever ceiling/surface the camera is currently aimed at!
  function anchorPortalToCurrentAim() {
    const forward = new THREE.Vector3(0, 0, -1)
      .applyQuaternion(camera.quaternion)
      .normalize();
    // Place portal CEILING_Y units ahead of the room origin along the aimed direction
    state.anchorPos.copy(forward).multiplyScalar(CEILING_Y);
    portalRoot.position.copy(state.anchorPos);

    // Orient the portal plane perpendicular to the aimed vector (like sticking a skylight onto that wall/ceiling!)
    const downNormal = forward.clone().negate();
    const defaultDown = new THREE.Vector3(0, -1, 0);
    state.anchorQuat.setFromUnitVectors(defaultDown, downNormal);
    portalRoot.quaternion.copy(state.anchorQuat);

    // Reset astronaut back to room origin (0,0,0) so they see the newly anchored portal cleanly
    state.selectedId = null;
    hideInfoCard();
    state.targetCamPos.set(0, 0, 0);
    playHudBeep(820, 0.1);
    showToast("Portal ditempel di bidang ini.");
  }

  // Reset Anchor strictly to Zenith Ceiling directly overhead (0, +CEILING_Y, 0)
  function resetAnchorToOverheadCeiling() {
    state.anchorPos.set(0, CEILING_Y, 0);
    state.anchorQuat.identity();
    portalRoot.position.copy(state.anchorPos);
    portalRoot.quaternion.copy(state.anchorQuat);

    state.selectedId = null;
    hideInfoCard();
    state.targetCamPos.set(0, 0, 0);
    if (!state.gyroActive) {
      state.targetLookPitch = THREE.MathUtils.degToRad(75);
      dom.sliderPitch.value = 75;
    }
    playHudBeep(680, 0.08);
    showToast("Jangkar kembali ke langit-langit atas.");
  }

  /* =====================================================================
     7. CAMERA ZOOM, SCALE & FLY-TO (APPROACH WHILE STAYING WORLD-LOCKED)
     ===================================================================== */
  function getContentScaleFromZoom(zoomVal) {
    // zoomVal 0 (closest detail) -> scale 1.45; zoomVal 100 (deep universe) -> scale 0.22
    return 1.45 * Math.pow(0.22 / 1.45, zoomVal / 100);
  }

  function overviewScale(z) {
    const half =
      CEILING_Y *
      Math.tan((camera.fov * Math.PI) / 360) *
      Math.min(1, camera.aspect) *
      0.94;
    const stops = [
      [0, 1.45],
      [26, half / 49],
      [54, half / 108],
      [84, half / 198],
      [100, half / 275],
    ];
    for (let i = 1; i < stops.length; i++) {
      const [end, b] = stops[i];
      if (z <= end) {
        const [start, a] = stops[i - 1];
        return a * Math.pow(b / a, (z - start) / (end - start));
      }
    }
    return stops[stops.length - 1][1];
  }
  function updateScaleReadout() {
    const z = state.targetZoomNorm;
    let label = "Tata Surya";
    let activeScale = "solar";
    if (z > 68) {
      label = "Antar Galaksi";
      activeScale = "universe";
    } else if (z > 38) {
      label = "Bima Sakti";
      activeScale = "milkyway";
    }
    state.scaleMode = activeScale;
    dom.zoomReadout.textContent = label;
    dom.hudScale.textContent =
      activeScale === "solar"
        ? "Tata Surya"
        : activeScale === "milkyway"
          ? "Bima Sakti"
          : "Alam semesta";

    document.querySelectorAll(".scale-btn").forEach((btn) => {
      btn.classList.toggle(
        "is-active",
        btn.getAttribute("data-scale") === activeScale,
      );
    });
  }

  function jumpToScale(scaleKey) {
    playHudBeep(520, 0.08);
    state.selectedId = null;
    if (!state.gyroActive) {
      state.targetLookPitch = THREE.MathUtils.degToRad(84);
      state.targetLookYaw = 0;
    }
    hideInfoCard();
    state.targetCamPos.set(0, 0, 0); // Return to room origin looking up at ceiling

    if (scaleKey === "solar") {
      state.targetZoomNorm = 26;
    } else if (scaleKey === "milkyway") {
      state.targetZoomNorm = 54;
    } else {
      state.targetZoomNorm = 84;
    }
    dom.sliderZoom.value = Math.round(state.targetZoomNorm);
    updateScaleReadout();
  }

  let inspectYaw = 0,
    inspectPitch = 0.25;
  function selectAndFlyTo(id, extraClose) {
    const entry = objectRegistry[id];
    if (!entry) return;
    playHudBeep(extraClose ? 940 : 720, 0.09);

    if (state.selectedId !== id && entry.groupType === "solar") {
      const center = entry.getWorldPos();
      focusOffset.copy(solarLightPosition.value).sub(center);
      focusOffset.applyQuaternion(portalRoot.quaternion.clone().invert());
      inspectYaw =
        id === "sun" ? 0.38 : Math.atan2(focusOffset.x, focusOffset.z) + 0.55;
      inspectPitch = id === "saturn" ? 0.3 : id === "earth" ? 0.43 : 0.19;
      if (id === "jupiter" && !entry.mesh.userData.inspected) {
        inspectPitch = -0.09;
        entry.mesh.rotation.y = inspectYaw - 0.72;
        entry.mesh.userData.inspected = true;
      }
      if (id === "earth" && !entry.mesh.userData.inspected) {
        entry.mesh.rotation.y = inspectYaw + 3.0;
        entry.mesh.userData.inspected = true;
      }
    }
    state.selectedId = id;

    // Adjust zoom scale cleanly for the object's layer
    if (entry.groupType === "solar") {
      state.targetZoomNorm = extraClose ? 6 : 16;
    } else if (entry.groupType === "star") {
      state.targetZoomNorm = extraClose ? 25 : 42;
    } else {
      state.targetZoomNorm = extraClose ? 48 : 68;
    }
    dom.sliderZoom.value = Math.round(state.targetZoomNorm);
    updateScaleReadout();

    // Update Info Card
    dom.infoDot.style.background = entry.data.color;
    dom.infoName.textContent = entry.data.name;
    dom.infoCategory.textContent = entry.data.category;
    dom.infoDesc.textContent = entry.data.desc;

    dom.infoMetrics.innerHTML = entry.data.metrics
      .map(
        (m) => `
      <div class="as-metric">
        <div class="metric-label">${m.label}</div>
        <div class="metric-value">${m.value}</div>
      </div>
    `,
      )
      .join("");

    dom.infoCard.classList.remove(
      "opacity-0",
      "translate-y-4",
      "pointer-events-none",
    );
    dom.infoCard.classList.add(
      "opacity-100",
      "translate-y-0",
      "pointer-events-auto",
    );
    // Di HP kartu dibuka dalam keadaan ciut supaya planet yang dipilih tetap
    // kelihatan (kartu penuh menutupi ~40% layar); di desktop tetap terbuka penuh.
    setInfoCollapsed(window.innerWidth < 640);

    Object.entries(labelElements).forEach(([key, el]) => {
      el.classList.toggle("selected", key === id);
    });
  }

  /* Kartu info bisa diciutkan jadi satu baris nama saja supaya objek yang
     dipilih tetap kelihatan (di HP kartu penuh menutupi ~40% layar). */
  function setInfoCollapsed(collapsed) {
    dom.infoCard.classList.toggle("info-collapsed", collapsed);
    dom.btnCollapseInfo.setAttribute("aria-expanded", String(!collapsed));
    dom.btnCollapseInfo.setAttribute(
      "aria-label",
      collapsed ? "Bentangkan info" : "Ciutkan info",
    );
    dom.btnCollapseInfo.title = collapsed ? "Bentangkan info" : "Ciutkan info";
  }

  function hideInfoCard() {
    dom.infoCard.classList.add(
      "opacity-0",
      "translate-y-4",
      "pointer-events-none",
    );
    dom.infoCard.classList.remove(
      "opacity-100",
      "translate-y-0",
      "pointer-events-auto",
    );
    Object.values(labelElements).forEach((el) =>
      el.classList.remove("selected"),
    );
  }

  /* =====================================================================
     7b. LANDING ASTRO SPACE: masuk aplikasi setelah pilih mode
     ===================================================================== */
  function enterApp() {
    state.lookPitch = state.targetLookPitch = (84 * Math.PI) / 180;
    dom.sliderPitch.value = 84;
    // Pindahkan canvas keluar dari landing (hero) ke body agar tampil layar penuh
    if (dom.container.closest("#landing")) {
      document.body.insertBefore(dom.container, dom.labelsLayer);
    }
    dom.container.setAttribute("aria-label", "Eksplorasi 3D benda langit");
    dom.landing.classList.add("gone");
    document.body.classList.remove("landing-active");
    layoutRenderer();
    playHudBeep(760, 0.1);
  }

  function showLandingMsg(msg) {
    dom.landingMsg.textContent = msg;
  }

  function enterSimMode() {
    enterApp();
    showToast(
      "Mode Visualisasi 3D. Seret untuk melihat sekeliling, cubit untuk zoom.",
    );
  }

  async function enterArMode() {
    if (state.mode !== "ar") {
      await toggleArCamera();
    }
    if (state.mode === "ar") {
      enterApp();
    } else {
      showLandingMsg(
        "Izin kamera ditolak atau perangkat tanpa kamera. Pakai Visualisasi 3D untuk tetap menjelajah.",
      );
    }
  }

  /* =====================================================================
     8. CAMERA PASSTHROUGH & iOS/ANDROID GYROSCOPE ACTIVATION
     ===================================================================== */
  let mediaStream = null;
  let orientationListenerActive = false;

  async function toggleArCamera() {
    if (state.mode === "ar") {
      stopArCamera();
      return;
    }

    // CRITICAL FOR iOS SAFARI: Request DeviceOrientation permission SYNCHRONOUSLY
    // inside the click gesture BEFORE awaiting getUserMedia!
    if (
      typeof DeviceOrientationEvent !== "undefined" &&
      typeof DeviceOrientationEvent.requestPermission === "function"
    ) {
      try {
        const perm = await DeviceOrientationEvent.requestPermission();
        if (perm === "granted" && !orientationListenerActive) {
          window.addEventListener(
            "deviceorientation",
            handleDeviceOrientation,
            true,
          );
          orientationListenerActive = true;
        }
      } catch (_) {
        // Continue to camera even if gyro permission declined
      }
    } else if (!orientationListenerActive) {
      // Prefer deviceorientationabsolute on Android Chrome for stable world-locked compass
      if ("ondeviceorientationabsolute" in window) {
        window.addEventListener(
          "deviceorientationabsolute",
          handleDeviceOrientation,
          true,
        );
      } else {
        window.addEventListener(
          "deviceorientation",
          handleDeviceOrientation,
          true,
        );
      }
      orientationListenerActive = true;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast(
        "Kamera tidak tersedia di browser ini. Tetap di Visualisasi 3D.",
      );
      return;
    }

    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      dom.video.srcObject = mediaStream;
      dom.video.classList.add("active");
      document.body.classList.add("ar-mode");
      dom.simBg.classList.add("hidden-bg");
      simRoomGroup.visible = false;
      state.mode = "ar";
      dom.btnArLabel.textContent = "Mode Simulasi";
      dom.btnAr.classList.add("is-ar");

      playHudBeep(880, 0.12);
      showToast("Kamera AR aktif. Dongakkan HP ke atas untuk melihat galaksi.");
    } catch (err) {
      showToast(
        "Izin kamera ditolak atau perangkat tanpa kamera. Tetap di Visualisasi 3D.",
      );
    }
  }

  function stopArCamera() {
    if (mediaStream) {
      mediaStream.getTracks().forEach((t) => t.stop());
      mediaStream = null;
    }
    dom.video.srcObject = null;
    dom.video.classList.remove("active");
    document.body.classList.remove("ar-mode");
    dom.simBg.classList.remove("hidden-bg");
    simRoomGroup.visible = true;
    state.mode = "sim";
    state.gyroActive = false;
    hasGyroSample = false;
    dom.btnArLabel.textContent = "Kamera AR";
    dom.btnAr.classList.remove("is-ar");
    showToast("Kembali ke Visualisasi 3D");
  }

  /* =====================================================================
     9. COSMIC CATALOG DRAWER
     ===================================================================== */
  function renderCatalogList() {
    const list =
      state.catalogTab === "solar"
        ? [...SOLAR_OBJECTS.slice(0, 4), moonData, ...SOLAR_OBJECTS.slice(4)]
        : state.catalogTab === "stars"
          ? STAR_OBJECTS
          : GALAXY_OBJECTS;

    dom.catalogList.innerHTML = list
      .map(
        (item) => `
      <button type="button" data-obj-id="${item.id}" class="catalog-item">
        <span class="cat-main">
          <span class="cat-dot" style="background:${item.color}"></span>
          <span>
            <span class="cat-name">${item.name}</span>
            <span class="cat-cat">${item.category}</span>
          </span>
        </span>
        <span class="cat-cta">Dekati</span>
      </button>
    `,
      )
      .join("");

    dom.catalogList.querySelectorAll(".catalog-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-obj-id");
        selectAndFlyTo(id);
        toggleCatalog(false);
      });
    });
  }

  function toggleCatalog(forceState) {
    labelTracker.invalidate();
    state.catalogOpen =
      typeof forceState === "boolean" ? forceState : !state.catalogOpen;
    dom.catalogDrawer.classList.toggle(
      "translate-x-[120%]",
      !state.catalogOpen,
    );
    dom.catalogDrawer.classList.toggle("opacity-0", !state.catalogOpen);
    dom.catalogDrawer.classList.toggle(
      "pointer-events-none",
      !state.catalogOpen,
    );
    dom.catalogDrawer.classList.toggle("translate-x-0", state.catalogOpen);
    dom.catalogDrawer.classList.toggle("opacity-100", state.catalogOpen);
    dom.catalogDrawer.classList.toggle(
      "pointer-events-auto",
      state.catalogOpen,
    );
    playHudBeep(580, 0.06);
  }

  /* =====================================================================
     10. FIRST-PERSON POINTER DRAG, PINCH-ZOOM & RAYCAST INTERACTION
     ===================================================================== */
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  let isDragging = false;
  let dragMoved = false;
  let prevX = 0;
  let prevY = 0;
  let pinchStartDist = 0;
  let pinchStartZoom = 30;

  dom.container.addEventListener("pointerdown", (e) => {
    if (document.body.classList.contains("landing-active")) return;
    isDragging = true;
    dragMoved = false;
    prevX = e.clientX;
    prevY = e.clientY;
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved = true;

    // First-person head look inside the room (only moves camera view, NEVER moves the ceiling galaxy!)
    if (
      !state.gyroActive &&
      objectRegistry[state.selectedId]?.groupType === "solar"
    ) {
      inspectYaw -= dx * 0.009;
      inspectPitch = THREE.MathUtils.clamp(
        inspectPitch + dy * 0.006,
        -1.32,
        1.32,
      );
    } else if (!state.gyroActive) {
      state.targetLookYaw += dx * 0.0055;
      state.targetLookPitch = Math.max(
        THREE.MathUtils.degToRad(-45),
        Math.min(
          THREE.MathUtils.degToRad(89.5),
          state.targetLookPitch + dy * 0.0055,
        ),
      );
      dom.sliderPitch.value = Math.round(
        THREE.MathUtils.radToDeg(state.targetLookPitch),
      );
    }
    prevX = e.clientX;
    prevY = e.clientY;
  });

  window.addEventListener("pointercancel", () => {
    isDragging = false;
    dragMoved = true;
  });
  window.addEventListener("pointerup", (e) => {
    if (!isDragging) return;
    isDragging = false;
    if (!dragMoved && e.target === renderer.domElement) {
      pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, camera);
      const visibleTargets = clickableMeshes.filter((mesh) => {
        for (let node = mesh; node; node = node.parent) {
          if (!node.visible) return false;
        }
        return true;
      });
      const hits = raycaster.intersectObjects(visibleTargets, false);
      if (hits.length > 0 && hits[0].object.userData.id) {
        selectAndFlyTo(hits[0].object.userData.id);
      }
    }
  });

  dom.container.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      state.targetZoomNorm = Math.max(
        0,
        Math.min(100, state.targetZoomNorm + (e.deltaY > 0 ? 5 : -5)),
      );
      dom.sliderZoom.value = Math.round(state.targetZoomNorm);
      updateScaleReadout();
    },
    { passive: false },
  );

  dom.container.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 2) {
        isDragging = false;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchStartDist = Math.hypot(dx, dy);
        pinchStartZoom = state.targetZoomNorm;
      }
    },
    { passive: true },
  );

  dom.container.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const curDist = Math.hypot(dx, dy);
        const delta = (pinchStartDist - curDist) * 0.22;
        state.targetZoomNorm = Math.max(
          0,
          Math.min(100, pinchStartZoom + delta),
        );
        dom.sliderZoom.value = Math.round(state.targetZoomNorm);
        updateScaleReadout();
      }
    },
    { passive: true },
  );

  /* =====================================================================
     11. UI EVENT LISTENERS
     ===================================================================== */
  dom.btnModeSim.addEventListener("click", enterSimMode);
  dom.btnModeAr.addEventListener("click", enterArMode);
  dom.btnAr.addEventListener("click", toggleArCamera);
  dom.btnAnchorHere.addEventListener("click", anchorPortalToCurrentAim);
  dom.btnLockFromGuide.addEventListener("click", anchorPortalToCurrentAim);
  dom.btnLock.addEventListener("click", resetAnchorToOverheadCeiling);

  dom.btnPointUp.addEventListener("click", () => {
    state.targetLookPitch = THREE.MathUtils.degToRad(78);
    dom.sliderPitch.value = 78;
    playHudBeep(740, 0.1);
  });

  dom.btnSound.addEventListener("click", toggleSound);
  dom.btnCatalog.addEventListener("click", () => toggleCatalog());
  dom.btnCloseCatalog.addEventListener("click", () => toggleCatalog(false));

  document.querySelectorAll(".cat-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.catalogTab = tab.getAttribute("data-cat");
      document.querySelectorAll(".cat-tab").forEach((t) => {
        t.classList.toggle("is-active", t === tab);
      });
      renderCatalogList();
    });
  });

  document.querySelectorAll(".scale-btn").forEach((btn) => {
    btn.addEventListener("click", () =>
      jumpToScale(btn.getAttribute("data-scale")),
    );
  });

  dom.btnCloseInfo.addEventListener("click", () => {
    resetView();
  });

  dom.btnCollapseInfo.addEventListener("click", (e) => {
    e.stopPropagation();
    setInfoCollapsed(!dom.infoCard.classList.contains("info-collapsed"));
  });
  // Ketuk baris judul juga membentangkan/menciutkan kartu (kecuali tombol).
  dom.infoCard.querySelector(".info-head").addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    setInfoCollapsed(!dom.infoCard.classList.contains("info-collapsed"));
  });

  dom.btnFlyCloser.addEventListener("click", () => {
    if (state.selectedId) selectAndFlyTo(state.selectedId, true);
  });

  dom.btnResetView.addEventListener("click", resetView);

  dom.btnZoomIn.addEventListener("click", () => {
    state.targetZoomNorm = Math.max(0, state.targetZoomNorm - 12);
    dom.sliderZoom.value = Math.round(state.targetZoomNorm);
    updateScaleReadout();
    playHudBeep(660, 0.05);
  });

  dom.btnZoomOut.addEventListener("click", () => {
    state.targetZoomNorm = Math.min(100, state.targetZoomNorm + 12);
    dom.sliderZoom.value = Math.round(state.targetZoomNorm);
    updateScaleReadout();
    playHudBeep(460, 0.05);
  });

  dom.sliderZoom.addEventListener("input", (e) => {
    state.targetZoomNorm = Number(e.target.value);
    updateScaleReadout();
  });

  dom.sliderPitch.addEventListener("input", (e) => {
    const deg = Number(e.target.value);
    state.targetLookPitch = THREE.MathUtils.degToRad(deg);
  });

  dom.btnPlayOrbit.addEventListener("click", () => {
    state.isOrbitPlaying = !state.isOrbitPlaying;
    dom.iconPlay.firstElementChild.setAttribute(
      "href",
      state.isOrbitPlaying ? "#glyph-pause" : "#glyph-play",
    );
    dom.btnPlayOrbit.classList.toggle("is-on", state.isOrbitPlaying);
    dom.btnPlayOrbit.setAttribute("aria-pressed", String(state.isOrbitPlaying));
    playHudBeep(560, 0.06);
  });

  dom.btnToggleLabels.addEventListener("click", () => {
    state.showLabels = !state.showLabels;
    labelTracker.invalidate();
    dom.labelsLayer.style.display = state.showLabels ? "block" : "none";
    orbitLines.forEach((line) => {
      line.visible = state.showLabels;
    });
    dom.btnToggleLabels.classList.toggle("is-on", state.showLabels);
    dom.btnToggleLabels.setAttribute("aria-pressed", String(state.showLabels));
    playHudBeep(600, 0.05);
  });

  function layoutRenderer() {
    labelTracker.invalidate();
    const w = dom.container.clientWidth || window.innerWidth;
    const h = dom.container.clientHeight || window.innerHeight;
    camera.clearViewOffset();
    camera.userData.shift = null;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    pointScale.value =
      (h * renderer.getPixelRatio() * 0.5) /
      Math.tan((camera.fov * Math.PI) / 360);
    previewCamera.aspect = w / h;
    previewCamera.updateProjectionMatrix();
    const halfWidth =
      previewCamera.aspect *
      previewCamera.position.z *
      Math.tan((previewCamera.fov * Math.PI) / 360);
    const heroScale = Math.min(1, halfWidth * 0.79);
    previewEarth.scale.setScalar(heroScale);
    previewEarth.position.set(-0.16 * halfWidth, -0.005, 0);
    previewMoon.position.set(halfWidth * 0.65, 0.48 * heroScale, -0.6);
    skyField.material.uniforms.pixelRatio.value = renderer.getPixelRatio();
  }

  window.addEventListener("resize", layoutRenderer);

  /* =====================================================================
     12. MAIN WORLD-LOCKED ANIMATION LOOP
     ===================================================================== */
  const clock = new THREE.Clock(),
    camForward = new THREE.Vector3(),
    toPortalVec = new THREE.Vector3();
  const focusOffset = new THREE.Vector3(),
    focusLook = new THREE.Vector3();
  const simEuler = new THREE.Euler(0, 0, 0, "YXZ");
  let lastFrame = 0,
    lastPitch = null,
    lastPortal = null;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  function animate(timestamp = 0) {
    requestAnimationFrame(animate);
    if (document.hidden) return;
    const atLanding = document.body.classList.contains("landing-active");
    const frameBudget = atLanding ? 1000 / 30 : 0;
    if (frameBudget && timestamp - lastFrame < frameBudget - 0.8) return;
    lastFrame = timestamp;
    const dt = Math.min(clock.getDelta(), 0.075);
    if (state.isOrbitPlaying)
      cloudOffset.value = (cloudOffset.value + dt * 0.00075) % 1;
    if (atLanding) {
      if (!reducedMotion) previewEarth.rotation.y += dt * 0.024;
      renderer.render(previewScene, previewCamera);
      return;
    }
    if (state.isOrbitPlaying) {
      for (const p of planetNodes) {
        p.pivot.rotation.y += p.speed * 0.14 * dt;
        p.holder.rotation.y = -p.pivot.rotation.y;
        p.mesh.rotation.y += p.rotation * dt;
      }
      sunMesh.rotation.y += 0.045 * dt;
      moonPivot.rotation.y += 0.39 * dt;
      belt.rotation.y += 0.017 * dt;
      milkyWayDisk.rotation.y += 0.011 * dt;
    }
    const follow = 1 - Math.exp(-8 * dt),
      steer = 1 - Math.exp(-10 * dt);
    state.zoomNorm += (state.targetZoomNorm - state.zoomNorm) * follow;
    const desiredScale = state.selectedId
      ? getContentScaleFromZoom(state.zoomNorm)
      : overviewScale(state.zoomNorm);
    const cScale =
      cosmosContent.scale.x + (desiredScale - cosmosContent.scale.x) * follow;
    cosmosContent.scale.setScalar(cScale);
    solarLightPosition.value.copy(portalRoot.position);
    const entry = objectRegistry[state.selectedId];
    const solarFocus = entry?.groupType === "solar";
    setInspectionMap(solarFocus ? state.selectedId : null);
    if (entry) {
      const center = entry.getWorldPos();
      if (solarFocus && !state.gyroActive) {
        const radius =
          entry.data.radius * (entry.data.hasRings ? 2.3 : 1) * cScale;
        const fill = 0.77 - 0.36 * Math.min(1, state.zoomNorm / 40);
        const halfAngle = Math.atan(
          Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) *
            Math.min(1, camera.aspect) *
            fill,
        );
        const distance = radius / Math.sin(halfAngle);
        const c = Math.cos(inspectPitch);
        focusOffset.set(
          c * Math.sin(inspectYaw),
          Math.sin(inspectPitch),
          c * Math.cos(inspectYaw),
        );
        focusOffset
          .applyQuaternion(portalRoot.quaternion)
          .multiplyScalar(distance);
        state.targetCamPos.copy(center).add(focusOffset);
      } else if (entry.groupType === "galaxy" && !state.gyroActive) {
        const radius =
          (entry.data.id === "milkyway" ? 112 : 40 * entry.data.scale) * cScale;
        const fill = THREE.MathUtils.clamp(
          1.32 - state.zoomNorm * 0.009,
          0.57,
          0.94,
        );
        const halfAngle = Math.atan(
          Math.tan((camera.fov * Math.PI) / 360) *
            Math.min(1, camera.aspect) *
            fill,
        );
        focusOffset
          .set(0.08, -0.96, 0.27)
          .normalize()
          .applyQuaternion(portalRoot.quaternion);
        state.targetCamPos
          .copy(center)
          .addScaledVector(focusOffset, radius / Math.tan(halfAngle));
      } else {
        const stop = (entry.data.approachDist || 16) * Math.max(0.55, cScale);
        focusOffset.copy(center).negate();
        if (focusOffset.length() > stop)
          state.targetCamPos.copy(center).add(focusOffset.setLength(stop));
        else state.targetCamPos.set(0, 0, 0);
      }
    } else state.targetCamPos.set(0, 0, 0);
    state.camPos.lerp(state.targetCamPos, follow);
    camera.position.copy(state.camPos);
    if (entry && !state.gyroActive) {
      focusLook.copy(entry.getWorldPos()).sub(state.camPos).normalize();
      state.targetLookPitch = Math.asin(
        THREE.MathUtils.clamp(focusLook.y, -1, 1),
      );
      state.targetLookYaw = Math.atan2(-focusLook.x, -focusLook.z);
    }
    if (state.gyroActive && hasGyroSample) {
      smoothGyroQuat.slerp(gyroQuat, steer);
      camera.quaternion.copy(smoothGyroQuat);
    } else {
      const delta = state.targetLookYaw - state.lookYaw;
      state.lookYaw += Math.atan2(Math.sin(delta), Math.cos(delta)) * steer;
      state.lookPitch += (state.targetLookPitch - state.lookPitch) * steer;
      simEuler.set(state.lookPitch, state.lookYaw, 0, "YXZ");
      camera.quaternion.setFromEuler(simEuler);
    }
    const shift =
      solarFocus && !state.gyroActive && camera.aspect < 0.92 ? 0.075 : 0;
    if (camera.userData.shift !== shift) {
      camera.userData.shift = shift;
      if (shift)
        camera.setViewOffset(
          window.innerWidth,
          window.innerHeight,
          0,
          window.innerHeight * shift,
          window.innerWidth,
          window.innerHeight,
        );
      else camera.clearViewOffset();
    }
    camera.updateMatrixWorld();
    camForward.set(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
    const elevDeg = Math.round(
      THREE.MathUtils.radToDeg(
        Math.asin(THREE.MathUtils.clamp(camForward.y, -1, 1)),
      ),
    );
    state.elevationDeg = elevDeg;
    if (lastPitch !== elevDeg) {
      const pitchText = (elevDeg >= 0 ? "+" : "") + elevDeg + "°";
      dom.hudPitch.textContent = pitchText;
      dom.pitchSliderVal.textContent = pitchText;
      lastPitch = elevDeg;
    }
    toPortalVec.copy(portalRoot.position).sub(camera.position).normalize();
    const looking = !!entry || camForward.dot(toPortalVec) > 0.38;
    const status = looking
      ? state.gyroActive
        ? "Mode AR · Tertempel"
        : "Tertempel di langit-langit"
      : "Portal ada di atas";
    if (status !== lastPortal) {
      dom.portalStatus.textContent = status;
      dom.statusWrap.classList.toggle("is-warn", !looking);
      dom.ceilingGuide.classList.toggle("hidden", looking);
      lastPortal = status;
    }
    const z = state.zoomNorm;
    belt.visible = !entry;
    solarGroup.visible = solarFocus || (!entry && z < 40);
    milkyWayGroup.visible =
      state.selectedId === "milkyway" || (!entry && z > 38);
    starsGroup.visible =
      entry?.groupType === "star" || (!entry && z >= 39 && z < 69);
    universeGroup.visible =
      (entry?.groupType === "galaxy" && state.selectedId !== "milkyway") ||
      (!entry && z > 66);
    skyDome.visible = state.mode !== "ar";
    simRoomGroup.visible = !entry && z < 40 && state.mode !== "ar";
    portalRingGroup.visible = !entry && z < 40;
    // Keep the selected globe unobstructed by orbital guides.
    for (const line of orbitLines) line.visible = state.showLabels && !entry;

    renderer.render(scene, camera);
    labelTracker.update(camera);
  }

  /* =====================================================================
     12b. REDESIGN CONTROLS: tema, bottom sheet, overflow menu, fullscreen
     ===================================================================== */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("astro-theme", theme);
    } catch (_) {}
  }
  document.querySelectorAll(".js-theme-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      applyTheme(next);
      closeOverflowMenu();
    });
  });
  try {
    const savedTheme = localStorage.getItem("astro-theme");
    if (savedTheme === "dark" || savedTheme === "light") applyTheme(savedTheme);
  } catch (_) {}

  // Bottom sheet: collapsed default di layar kecil, expanded di desktop
  function setSheetCollapsed(collapsed) {
    labelTracker.invalidate();
    dom.bottomSheet.classList.toggle("sheet-collapsed", collapsed);
    document.body.classList.toggle("sheet-expanded", !collapsed);
    dom.btnSheetToggle.setAttribute("aria-expanded", String(!collapsed));
  }
  dom.btnSheetToggle.addEventListener("click", () => {
    setSheetCollapsed(!dom.bottomSheet.classList.contains("sheet-collapsed"));
  });
  setSheetCollapsed(window.innerWidth < 640);

  // Overflow menu
  function closeOverflowMenu() {
    labelTracker.invalidate();
    dom.overflowMenu.hidden = true;
    dom.btnOverflow.setAttribute("aria-expanded", "false");
  }
  dom.btnOverflow.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = dom.overflowMenu.hidden;
    dom.overflowMenu.hidden = !open;
    labelTracker.invalidate();
    dom.btnOverflow.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", (e) => {
    if (!dom.overflowMenu.hidden && !dom.overflowMenu.contains(e.target))
      closeOverflowMenu();
  });

  // Fullscreen
  dom.btnFullscreen.addEventListener("click", () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      document.documentElement.requestFullscreen().catch(() => {
        showToast("Layar penuh tidak didukung di browser ini.");
      });
    }
  });
  document.addEventListener("fullscreenchange", () => {
    dom.floatingControls.classList.toggle(
      "is-fullscreen",
      !!document.fullscreenElement,
    );
  });

  // Reset view (dipakai tombol mengambang + tombol di kartu info)
  function resetView() {
    const type = objectRegistry[state.selectedId]?.groupType;
    const scale =
      type === "galaxy" && state.selectedId !== "milkyway"
        ? 84
        : type === "star" || state.selectedId === "milkyway"
          ? 54
          : 26;
    state.targetZoomNorm = scale;
    dom.sliderZoom.value = scale;
    updateScaleReadout();
    state.selectedId = null;
    state.targetCamPos.set(0, 0, 0);
    if (!state.gyroActive) {
      state.targetLookPitch = THREE.MathUtils.degToRad(84);
      state.targetLookYaw = 0;
    }
    hideInfoCard();
    playHudBeep(520, 0.08);
  }
  dom.btnResetViewFloat.addEventListener("click", resetView);

  // Escape: tutup menu, lalu katalog, lalu kartu info
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!dom.overflowMenu.hidden) {
      closeOverflowMenu();
      return;
    }
    if (state.catalogOpen) {
      toggleCatalog(false);
      return;
    }
    if (state.selectedId) resetView();
  });

  /* =====================================================================
     13. INITIALIZATION
     ===================================================================== */
  window.addEventListener("load", () => {
    renderCatalogList();
    updateScaleReadout();
    layoutRenderer();
    animate();
  });
}
startApp();
