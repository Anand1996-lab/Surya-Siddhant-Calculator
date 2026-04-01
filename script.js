// ==========================================
// 1. Splash Screen & Tabs (Dropdown)
// ==========================================
window.addEventListener('load', () => {
  setTimeout(() => {
    const splash = document.getElementById('splash-screen');
    splash.style.opacity = '0';
    setTimeout(() => {
      splash.classList.add('hidden');
      document.getElementById('main-app').classList.remove('hidden');
    }, 500);
  }, 2000);
});

// Dropdown Change Event Listener
document.getElementById('tab-dropdown').addEventListener('change', (event) => {
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  const selectedTab = event.target.value;
  document.getElementById(selectedTab).classList.add('active');
});

// ==========================================
// 2. Constants & Data
// ==========================================
const D_KALPA = 1577917828000n;
const R_JYA = 3438.0;
const JYA_TABLE = [
  [0.0,0], [3.75,225], [7.5,449], [11.25,671], [15.0,890], [18.75,1105],
  [22.5,1315], [26.25,1520], [30.0,1719], [33.75,1910], [37.5,2093],
  [41.25,2267], [45.0,2431], [48.75,2585], [52.5,2728], [56.25,2859],
  [60.0,2978], [63.75,3084], [67.5,3177], [71.25,3256], [75.0,3321],
  [78.75,3372], [82.5,3409], [86.25,3431], [90.0,3438]
];

const SAMVATSAR_NAMES = [
  "विजय", "जय", "मन्मथ", "दुर्मुख", "हेमलम्ब", "विलम्ब", "विकारी", "शर्वरी", "प्लव", "शुभकृत",
  "शोभकृत", "क्रोधी", "विश्वावसु", "पराभव", "प्लवंग", "कीलक", "सौम्य", "साधारण", "विरोधकृत", "परिधावी",
  "प्रमादी", "आनन्द", "राक्षस", "नल", "पिंगल", "कालयुक्त", "सिद्धार्थी", "रौद्र", "दुर्मति", "दुन्दुभि",
  "रुधिरोद्गारी", "रक्ताक्ष", "क्रोधन", "क्षय",
  "प्रभव", "विभव", "शुक्ल", "प्रमोद", "प्रजापति", "अंगिरा", "श्रीमुख", "भाव", "युवा", "धाता",
  "ईश्वर", "बहुधान्य", "प्रमाथी", "विक्रम", "वृष", "चित्रभानु", "सुभानु", "तारण", "पार्थिव", "व्यय",
  "सर्वजित", "सर्वधारी", "विरोधी", "विकृति", "खर", "नन्दन"
];
const TITHIS = ["प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी", "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "पूर्णिमा", "प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी", "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "अमावस्या"];
const NAKSHATRAS = ["अश्विनी", "भरणी", "कृत्तिका", "रोहिणी", "मृगशिरा", "आर्द्रा", "पुनर्वसु", "पुष्य", "आश्लेषा", "मघा", "पूर्वा फाल्गुनी", "उत्तरा फाल्गुनी", "हस्त", "चित्रा", "स्वाती", "विशाखा", "अनुराधा", "ज्येष्ठा", "मूल", "पूर्वाषाढ़ा", "उत्तराषाढ़ा", "श्रवण", "धनिष्ठा", "शतभिषा", "पूर्व भाद्रपद", "उत्तर भाद्रपद", "रेवती"];
const YOGAS = ["विष्कुम्भ", "प्रीति", "आयुष्मान", "सौभाग्य", "शोभन", "अतिगण्ड", "सुकर्मा", "धृति", "शूल", "गण्ड", "वृद्धि", "ध्रुव", "व्याघात", "हर्षण", "वज्र", "सिद्धि", "व्यतीपात", "वरीयान", "परिघ", "शिव", "सिद्ध", "साध्य", "शुभ", "शुक्ल", "ब्रह्म", "ऐन्द्र", "वैधृति"];
const KARANAS_MOVABLE = ["बव", "बालव", "कौलव", "तैतिल", "गर", "वणिज", "विष्टि"];
const KARANAS_FIXED = ["शकुनि", "चतुष्पद", "नाग", "किस्तुघ्न"];

const PLANETS = {
  "सूर्य":   { N_mean: 4320000000n, N_mando: 387n, manda_even: 14.0, manda_odd: 14.0, type: "manda_only" },
  "चन्द्र": { N_mean: 57753336000n, N_mando: 488203000n, manda_even: 32.0, manda_odd: 31.0 + 40.0/60.0, type: "manda_only" },
  "मंगल":   { N_mean: 2296832000n, N_mando: 204n, N_shee: 4320000000n, manda_even: 75.0, manda_odd: 72.0, shee_even: 235.0, shee_odd: 232.0, type: "4samskara" },
  "बुध":    { N_mean: 4320000000n, N_mando: 368n, N_shee: 17937060000n, manda_even: 30.0, manda_odd: 28.0, shee_even: 133.0, shee_odd: 132.0, type: "4samskara" },
  "गुरु":   { N_mean: 364220000n, N_mando: 900n, N_shee: 4320000000n, manda_even: 33.0, manda_odd: 32.0, shee_even: 70.0, shee_odd: 72.0, type: "4samskara" },
  "शुक्र":  { N_mean: 4320000000n, N_mando: 535n, N_shee: 7022376000n, manda_even: 12.0, manda_odd: 11.0, shee_even: 262.0, shee_odd: 260.0, type: "4samskara" },
  "शनि":    { N_mean: 146568000n, N_mando: 39n, N_shee: 4320000000n, manda_even: 49.0, manda_odd: 48.0, shee_even: 39.0, shee_odd: 40.0, type: "4samskara" },
  "राहु":   { N_mean: 232238000n, retro: true, type: "mean_only" }
};

// ==========================================
// 3. Utilities
// ==========================================
function norm360(x) {
  x = x % 360.0;
  return x < 0 ? x + 360.0 : x;
}
function frac_mul_360(AH, N_bi) {
  let x = (BigInt(AH) * BigInt(N_bi)) % D_KALPA;
  return (Number(x) / Number(D_KALPA)) * 360.0;
}
function mean_long_frac(AH, N_bi, retro=false) {
  let x;
  if (retro) x = ((-BigInt(AH)) * BigInt(N_bi)) % D_KALPA;
  else x = (BigInt(AH) * BigInt(N_bi)) % D_KALPA;
  if (x < 0n) x += D_KALPA;
  return (Number(x) / Number(D_KALPA)) * 360.0;
}
function jya_from_table(angle) {
  let a = Math.abs(angle);
  if (a <= 0) return 0.0;
  if (a >= 90) return 3438.0;
  for (let i = 0; i < JYA_TABLE.length - 1; i++) {
    let x0 = JYA_TABLE[i], v0 = JYA_TABLE[i][1];
    let x1 = JYA_TABLE[i+1], v1 = JYA_TABLE[i+1][1];
    if (a >= x0 && a <= x1) {
      let t = (a - x0) / (x1 - x0);
      return v0 + t * (v1 - v0);
    }
  }
  return 3438.0;
}
function formatDeg(deg) {
  deg = norm360(deg);
  let r = Math.floor(deg / 30);
  let rem = deg - (r * 30);
  let a = Math.floor(rem);
  let k_f = (rem - a) * 60;
  let k = Math.floor(k_f);
  let v = Math.round((k_f - k) * 60);
  if(v === 60){ v=0; k++; }
  if(k === 60){ k=0; a++; }
  if(a === 30){ a=0; r++; }
  return `${r % 12} रा / ${a}° / ${k}' / ${v}"`;
}
function manda_phala_deg(K, per_even, per_odd) {
  K = norm360(K);
  let ang = K < 90 ? K : (K < 180 ? 180 - K : (K < 270 ? K - 180 : 360 - K));
  let jv = jya_from_table(ang);
  let delta = per_even - per_odd;
  let P_true = per_even - (jv * delta / R_JYA);
  let kala = (jv * P_true) / 360.0;
  let deg = kala / 60.0;
  if (K >= 180) deg = -deg;
  return { kendra: K, bhujya: jv, phala: deg };
}
function shee_chap_deg(K, per_even, per_odd) {
  K = norm360(K);
  let ang = K < 90 ? K : (K < 180 ? 180 - K : (K < 270 ? K - 180 : 360 - K));
  let jv = jya_from_table(ang);
  let delta = per_even - per_odd;
  let P_true = per_even - (jv * delta / R_JYA);
  let bhuj = (jv * P_true) / 360.0;
  let koti = R_JYA * Math.cos(ang * Math.PI / 180.0);
  let koti_ph = (koti * P_true) / 360.0;
  let kterm = (K < 90 || K > 270) ? (R_JYA + koti_ph) : (R_JYA - koti_ph);
  let karn = Math.sqrt(kterm * kterm + bhuj * bhuj);
  if (karn === 0) return {kendra: K, bhujya: jv, phala: 0.0};
  let shee_jya = (R_JYA * bhuj) / karn;
  let ratio = Math.max(-1.0, Math.min(1.0, shee_jya / R_JYA));
  let chap = Math.asin(ratio) * 180.0 / Math.PI;
  if (K >= 180) chap = -chap;
  return { kendra: K, bhujya: jv, phala: chap };
}
function parse_user_time(timestr) {
  let match = timestr.trim().match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return { hh: 5, mm: 29 };
  let hh = parseInt(match[1]), mm = parseInt(match[2]), ampm = match[3].toUpperCase();
  if (ampm === "PM" && hh !== 12) hh += 12;
  if (ampm === "AM" && hh === 12) hh = 0;
  return { hh, mm };
}
function apply_time_shift(L_today, motion_deg_per_day, time_str) {
  let t = parse_user_time(time_str);
  let user_minutes = t.hh * 60 + t.mm;
  let base_minutes = 27; 
  let delta_min = user_minutes - base_minutes;
  let delta_day = delta_min / 1440.0;
  let delta_deg = motion_deg_per_day * delta_day;
  return norm360(L_today + delta_deg);
}
function calculate_panchang(sunL, moonL) {
  let tithi_val = norm360(moonL - sunL) / 12.0;
  let tithi_idx = Math.floor(tithi_val);
  let paksha = tithi_idx < 15 ? "शुक्ल पक्ष" : "कृष्ण पक्ष";
  let tithi_name = TITHIS[tithi_idx] + " (" + paksha + ")";
  let nak_val = norm360(moonL) / (360.0 / 27.0);
  let nak_name = NAKSHATRAS[Math.floor(nak_val)];
  let yoga_val = norm360(moonL + sunL) / (360.0 / 27.0);
  let yoga_name = YOGAS[Math.floor(yoga_val)];
  let karana_val = norm360(moonL - sunL) / 6.0;
  let k_idx = Math.floor(karana_val);
  let karana_name = "";
  if (k_idx === 0) karana_name = KARANAS_FIXED[2];
  else if (k_idx >= 57) karana_name = KARANAS_FIXED[k_idx - 57];
  else karana_name = KARANAS_MOVABLE[(k_idx - 1) % 7];
  return { tithi: tithi_name, nakshatra: nak_name, yoga: yoga_name, karana: karana_name };
}

// ==========================================
// 4. Application Execution
// ==========================================
document.getElementById('calc-btn').addEventListener('click', () => {
  let shaka = BigInt(document.getElementById('shaka').value);
  let gm = BigInt(document.getElementById('gm').value);
  let gt = BigInt(document.getElementById('gt').value);
  let wd = parseInt(document.getElementById('wd').value);
  let user_time = document.getElementById('user_time').value;
  let lambajya = parseFloat(document.getElementById('lambajya').value);

  // --- TAB 1: अहर्गण ---
  let C_base = 1955883179n;
  let A = (C_base + shaka) * 12n + gm;
  let gata_adhimas = (A * 1593336n) / 51840000n;
  let gata_chandra = (A + gata_adhimas) * 30n + gt;
  let gata_kshaya = (gata_chandra * 25082252n) / 1603000080n;
  let base_ah = Number(gata_chandra - gata_kshaya);
  
  let r = base_ah % 7; if(r === 0) r = 7;
  let desired = wd + 1;
  let d = desired - r;
  if(d > 3) d -= 7; if(d < -3) d += 7;
  let final_ah = base_ah + d;
  
  document.getElementById('out-ahargana').innerHTML = `
    <h3>अहर्गण साधन</h3>
    <div class="step-row">1. कल्प गत सौर मास = ${A}</div>
    <div class="step-row">2. अधिमास संख्या = ${gata_adhimas}</div>
    <div class="step-row">3. कुल चान्द्र दिन = ${gata_chandra}</div>
    <div class="step-row">4. क्षय तिथियाँ = ${gata_kshaya}</div>
    <div class="step-row">5. मध्यम अहर्गण = ${base_ah}</div>
    <div class="step-row">6. वार शुद्धि अंतर = ${d > 0 ? '+'+d : d} दिन</div>
    <div class="final-ans">अंतिम अहर्गण = ${final_ah}</div>
  `;

  // --- TAB 2 & 3: मध्यम ग्रह और संवत्सर ---
  let meanHtml = `<h3>मध्यम ग्रह साधन</h3>`;
  let means = {};
  for(let p in PLANETS) {
    let retro = PLANETS[p].retro || false;
    means[p] = mean_long_frac(final_ah, PLANETS[p].N_mean, retro);
    meanHtml += `<div class="step-row"><b>${p}:</b> ${formatDeg(means[p])} (${means[p].toFixed(4)}°)</div>`;
  }
  document.getElementById('out-mean').innerHTML = meanHtml;
  
  let jup_revs = (BigInt(final_ah) * 364220000n) / D_KALPA;
  let total_samvat = Number(jup_revs * 12n) + Math.floor(means["गुरु"] / 30.0);
  let current_samvat = total_samvat % 60;
  let samvat_name = SAMVATSAR_NAMES[current_samvat];
  
  document.getElementById('out-samvat').innerHTML = `
    <h3>संवत्सर साधन</h3>
    <div class="step-row">1. कल्प आरम्भ से व्यतीत गुरु राशियाँ = ${total_samvat}</div>
    <div class="step-row">2. 60 से भाग देने पर शेष = ${current_samvat}</div>
    <div class="final-ans">वर्तमान संवत्सर = ${current_samvat} (${samvat_name})</div>
  `;

  // --- TAB 4: स्पष्ट भू-परिधि ---
  let bhu_dia = 1600;
  let madhyam_paridhi = Math.sqrt(bhu_dia * bhu_dia * 10);
  let spasht_paridhi = (lambajya * madhyam_paridhi) / 3438.0;
  
  document.getElementById('out-paridhi').innerHTML = `
    <h3>स्पष्ट भू-परिधि साधन</h3>
    <div class="step-row">1. पृथ्वी का व्यास = 1600 योजन</div>
    <div class="step-row">2. मध्यम भू-परिधि = &radic;(1600&sup2; &times; 10) = ${madhyam_paridhi.toFixed(2)} योजन</div>
    <div class="step-row">3. त्रिज्या का मान = 3438 कला</div>
    <div class="step-row">4. प्राप्त लम्बज्या = ${lambajya}</div>
    <div class="step-row">5. सूत्र: (लम्बज्या &times; मध्यम भू-परिधि) &divide; त्रिज्या</div>
    <div class="step-row">6. गणना: (${lambajya} &times; ${madhyam_paridhi.toFixed(2)}) &divide; 3438</div>
    <div class="final-ans">स्पष्ट भू-परिधि = ${spasht_paridhi.toFixed(2)} योजन</div>
  `;

  // --- TAB 5: स्पष्ट ग्रह ---
  let trueHtml = `<h3>स्पष्ट ग्रह साधन</h3>`;
  for(let p in PLANETS) {
    let pl = PLANETS[p];
    if (pl.type === "mean_only") continue;
    trueHtml += `<div class="card planet-block"><div class="planet-title">${p}</div><div class="calc-grid">`;
    let Lm = frac_mul_360(final_ah, pl.N_mean);
    let Lm_next = frac_mul_360(final_ah+1, pl.N_mean);
    let Lmando = frac_mul_360(final_ah, pl.N_mando || pl.N_mean);
    let Lmando_next = frac_mul_360(final_ah+1, pl.N_mando || pl.N_mean);
    let L0, L1, motion;
    
    if (pl.type === "manda_only") {
      let mData = manda_phala_deg(Lmando - Lm, pl.manda_even, pl.manda_odd);
      L0 = norm360(Lm + mData.phala);
      let mData_n = manda_phala_deg(Lmando_next - Lm_next, pl.manda_even, pl.manda_odd);
      L1 = norm360(Lm_next + mData_n.phala);
      trueHtml += `<div class="step-row">मध्यम = ${Lm.toFixed(4)}°, मन्दोच्च = ${Lmando.toFixed(4)}°</div>`;
      trueHtml += `<div class="step-row">मन्दकेंद्र = ${mData.kendra.toFixed(4)}°, मन्दफल = ${mData.phala.toFixed(4)}°</div>`;
    }
    else if (pl.type === "4samskara") {
      let Lshee = frac_mul_360(final_ah, pl.N_shee);
      let s1 = shee_chap_deg(Lshee - Lm, pl.shee_even, pl.shee_odd);
      let L_s1 = norm360(Lm + (s1.phala / 2.0));
      let m1 = manda_phala_deg(Lmando - L_s1, pl.manda_even, pl.manda_odd);
      let L_m1 = norm360(L_s1 + (m1.phala / 2.0));
      let m2 = manda_phala_deg(Lmando - L_m1, pl.manda_even, pl.manda_odd);
      let L_m2 = norm360(Lm + m2.phala);
      let s2 = shee_chap_deg(Lshee - L_m2, pl.shee_even, pl.shee_odd);
      L0 = norm360(L_m2 + s2.phala);
      
      let Lshee_n = frac_mul_360(final_ah+1, pl.N_shee);
      let s1_n = shee_chap_deg(Lshee_n - Lm_next, pl.shee_even, pl.shee_odd).phala;
      let L_s1_n = norm360(Lm_next + (s1_n/2.0));
      let m1_n = manda_phala_deg(Lmando_next - L_s1_n, pl.manda_even, pl.manda_odd).phala;
      let L_m1_n = norm360(L_s1_n + (m1_n/2.0));
      let m2_n = manda_phala_deg(Lmando_next - L_m1_n, pl.manda_even, pl.manda_odd).phala;
      let L_m2_n = norm360(Lm_next + m2_n);
      let s2_n = shee_chap_deg(Lshee_n - L_m2_n, pl.shee_even, pl.shee_odd).phala;
      L1 = norm360(L_m2_n + s2_n);
      
      trueHtml += `<div class="step-row">मध्यम = ${Lm.toFixed(4)}°, मन्दोच्च = ${Lmando.toFixed(4)}°, शीघ्रोच्च = ${Lshee.toFixed(4)}°</div>`;
      trueHtml += `<div class="step-row highlight">संस्कार 1 (अर्ध शीघ्रफल) S1/2 = ${(s1.phala/2).toFixed(4)}° (ग्रह = ${L_s1.toFixed(4)}°)</div>`;
      trueHtml += `<div class="step-row highlight">संस्कार 2 (अर्ध मन्दफल) M1/2 = ${(m1.phala/2).toFixed(4)}° (ग्रह = ${L_m1.toFixed(4)}°)</div>`;
      trueHtml += `<div class="step-row highlight">संस्कार 3 (पूर्ण मन्दफल) M2 = ${m2.phala.toFixed(4)}° (मन्दस्पष्ट = ${L_m2.toFixed(4)}°)</div>`;
      trueHtml += `<div class="step-row highlight">संस्कार 4 (पूर्ण शीघ्रफल) S2 = ${s2.phala.toFixed(4)}°</div>`;
    }
    
    motion = L1 - L0;
    if(motion > 180.0) motion -= 360.0;
    else if(motion < -180.0) motion += 360.0;
    
    let L_user = apply_time_shift(L0, motion, user_time);
    trueHtml += `<div class="step-row">प्रातः 00:27 स्पष्ट (L0) = ${formatDeg(L0)}</div>`;
    trueHtml += `<div class="step-row">दैनिक गति = ${motion.toFixed(4)}°/दिन</div>`;
    trueHtml += `<div class="final-ans">इष्ट काल (${user_time}) स्पष्ट = ${formatDeg(L_user)}</div>`;
    trueHtml += `</div></div>`;
  }
  document.getElementById('out-true').innerHTML = trueHtml;

  // --- TAB 6: पंचांग साधन ---
  let sun_pl = PLANETS["सूर्य"];
  let sun_Lm = frac_mul_360(final_ah, sun_pl.N_mean);
  let sun_Lmando = frac_mul_360(final_ah, sun_pl.N_mando || sun_pl.N_mean);
  let sun_mData = manda_phala_deg(sun_Lmando - sun_Lm, sun_pl.manda_even, sun_pl.manda_odd);
  let sunL = norm360(sun_Lm + sun_mData.phala);
  
  let moon_pl = PLANETS["चन्द्र"];
  let moon_Lm = frac_mul_360(final_ah, moon_pl.N_mean);
  let moon_Lmando = frac_mul_360(final_ah, moon_pl.N_mando || moon_pl.N_mean);
  let moon_mData = manda_phala_deg(moon_Lmando - moon_Lm, moon_pl.manda_even, moon_pl.manda_odd);
  let moonL = norm360(moon_Lm + moon_mData.phala);
  
  let panchang = calculate_panchang(sunL, moonL);
  document.getElementById('out-panchang').innerHTML = `
    <h3>पंचांग साधन</h3>
    <div class="step-row"><strong>तिथि:</strong> ${panchang.tithi}</div>
    <div class="step-row"><strong>नक्षत्र:</strong> ${panchang.nakshatra}</div>
    <div class="step-row"><strong>योग:</strong> ${panchang.yoga}</div>
    <div class="step-row"><strong>करण:</strong> ${panchang.karana}</div>
  `;
});
// Custom Rule-Based Chatbot Logic
// ==========================================
const chatBody = document.getElementById('chat-body');
const chatInput = document.getElementById('chat-input');

// चैट विंडो को खोलने और बंद करने का फंक्शन
function toggleChat() {
  chatBody.classList.toggle('open');
}

// मैसेज भेजने और जवाब प्राप्त करने का फंक्शन
function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;

  // 1. स्क्रीन पर यूजर का मैसेज दिखाएं
  appendMessage(text, 'user-msg');
  chatInput.value = '';

  // 2. 0.5 सेकंड के बाद बॉट का जवाब दें (ताकि थोड़ा नैचुरल लगे)
  setTimeout(() => {
    const reply = getBotResponse(text.toLowerCase());
    appendMessage(reply, 'bot-msg');
  }, 500); 
}

// HTML में नया मैसेज जोड़ने का फंक्शन
function appendMessage(text, className) {
  const msgDiv = document.createElement('div');
  msgDiv.className = className;
  msgDiv.innerText = text;
  chatBody.appendChild(msgDiv);
  chatBody.scrollTop = chatBody.scrollHeight; // ऑटो-स्क्रॉल
}

// ==========================================
// बॉट के रूल्स (यहाँ आप अपने सवाल-जवाब जोड़ सकते हैं)
// बॉट के रूल्स (सूर्य सिद्धान्त - मध्यमाधिकार एवं स्पष्टाधिकार)
// ==========================================
function getBotResponse(input) {
    // इनपुट को छोटे अक्षरों में कर लें ताकि अंग्रेजी/हिंदी दोनों अच्छे से पकड़े जा सकें
    let text = input.toLowerCase();

    // 1. अहर्गण 
    if (text.includes("अहर्गण") || text.includes("ahargana")) {
        return "अहर्गण का अर्थ है कल्प या युग के आरंभ से आज (इष्ट काल) तक के बीते हुए सावन दिनों की कुल संख्या। यह सूर्य सिद्धान्त की सभी गणनाओं का मुख्य आधार है।";
    }
    // 2. पंचांग
    else if (text.includes("पंचांग") || text.includes("panchang")) {
        return "पंचांग के पांच अंग होते हैं: तिथि, वार, नक्षत्र, योग और करण। आप हमारे ऐप के '6. पंचांग साधन' विकल्प से इसे निकाल सकते हैं।";
    }
    // 3. मध्यम ग्रह साधन
    else if (text.includes("मध्यम ग्रह") || text.includes("madhyam graha")) {
        return "मध्यम ग्रह साधन: कल्प में किसी ग्रह के कुल भगणों (चक्करों) को इष्ट अहर्गण से गुणा करके कल्प के कुल सावन दिनों से भाग देने पर ग्रह का मध्यम भोगांश (Mean Longitude) प्राप्त होता है।";
    }
    // 4. संवत्सर साधन
    else if (text.includes("संवत्सर") || text.includes("samvatsar")) {
        return "संवत्सर साधन: बृहस्पति (गुरु) की मध्यम गति से संवत्सर निकाला जाता है। कल्प के आरम्भ से गुरु जितनी राशियाँ पार कर लेता है, 60 से भाग देने पर शेष प्रभवादि 60 संवत्सरों का वर्तमान क्रमांक होता है।";
    }
    // 5. मध्यम भू-परिधि
    else if (text.includes("मध्यम परिधि") || text.includes("मध्यम भू परिधि") || text.includes("madhyam bhu")) {
        return "मध्यम भू परिधि: सूर्य सिद्धान्त में पृथ्वी का व्यास 1600 योजन माना गया है। सूत्र (व्यास × व्यास × 10 का वर्गमूल) के अनुसार विषुवत रेखा पर मध्यम भू-परिधि लगभग 5059 योजन होती है।";
    }
    // 6. स्पष्ट भू-परिधि
    else if (text.includes("स्पष्ट परिधि") || text.includes("स्पष्ट भू परिधि") || text.includes("spasht bhu")) {
        return "स्पष्ट भू परिधि: किसी विशिष्ट अक्षांश पर पृथ्वी की गोलाई कम हो जाती है। इसे निकालने के लिए: (मध्यम भू-परिधि × उस स्थान की लम्बज्या) ÷ त्रिज्या (3438) का सूत्र लगाया जाता है।";
    }
    // 7. देशान्तर
    else if (text.includes("देशान्तर") || text.includes("deshantar")) {
        return "देशान्तर: उज्जैन/लंका की मध्य-रेखा से इष्ट स्थान की पूर्व-पश्चिम दूरी (योजनों में) को देशान्तर कहते हैं। इससे स्थानीय समय और ग्रहों की तात्कालिक स्थिति को शुद्ध किया जाता है। साधन सूत्र: देशान्तर गति कला = (ग्रह मध्यम गति × देशान्तर योजनानि) / स्पष्ट भूपरिधि ";
    }
    // 8. तात्कालिक ग्रह साधन
    else if (text.includes("तात्कालिक") || text.includes("tatkalik")) {
        return "तात्कालिक ग्रह साधन: अर्धरात्र या प्रातःकाल के मध्यम ग्रह में देशान्तर घटी और इष्ट काल की घटी का ग्रह की दैनिक गति के अनुपात से संस्कार (जोड़/घटाव) करने पर तात्कालिक ग्रह आता है।";
    }
    // 9. ज्या साधन (Sine)
    else if (text.includes("ज्या साधन") || text.includes("ज्या") || text.includes("jya")) {
        return "ज्या साधन: सूर्य सिद्धान्त में कोण नापने के लिए 3438 त्रिज्या मानकर 24 ज्या-खण्डों (225, 449, 671... 3438) का उपयोग किया जाता है। साधन सूत्र: इष्टज्या = (शेष × गतगम्यज्यान्तर / 225) + गतज्या";
    }
    // 10. चाप साधन (Arc)
    else if (text.includes("चाप साधन") || text.includes("चाप") || text.includes("chap")) {
        return "चाप साधन: यह ज्या की ठीक उल्टी प्रक्रिया है (Inverse Sine)। जब हमें ज्या का मान पता हो, तो ज्या-खण्डों की सहायता से वह कोण (धनु या चाप) ज्ञात किया जाता है। साधन सूत्र: इष्ट चाप = ((इष्टज्या - गतज्या) × 225 / गतगम्यज्यान्तर) + (गतज्या सङ्ख्या × 225)";
    }
    // 11. उत्क्रम ज्या (Versine)
    else if (text.includes("उत्क्रम") || text.includes("utkram")) {
        return "उत्क्रम ज्या: त्रिज्या (3438) में से कोटिज्या घटाने पर जो मान प्राप्त होता है, उसे उत्क्रम ज्या (Versine) कहते हैं। यह शर और बाण आदि की गणना में काम आता है।";
    }
    // 12. मन्द केन्द्र
    else if (text.includes("मन्द केन्द्र") || text.includes("manda kendra")) {
        return "मन्द केन्द्र साधन: ग्रह के 'मन्दोच्च' (Apogee) में से ग्रह के 'मध्यम' स्थान को घटाने पर 'मन्द केन्द्र' प्राप्त होता है। इसी से ग्रह का मन्द फल निकाला जाता है।";
    }
    // 13. शीघ्र केन्द्र
    else if (text.includes("शीघ्र केन्द्र") || text.includes("sheeghra kendra")) {
        return "शीघ्र केन्द्र साधन: 'शीघ्रोच्च' (Conjunction) में से 'मन्द-स्पष्ट ग्रह' को घटाने पर 'शीघ्र केन्द्र' मिलता है। तारा ग्रहों (मंगल आदि) में इसी से शीघ्र फल निकलता है।";
    }
    // 14. भुज और कोटि
    else if (text.includes("भुज") || text.includes("कोटि") || text.includes("bhuj") || text.includes("koti")) {
        return "भुज-कोटि साधन: केन्द्र को 4 समकोणों (पदों) में बांटा जाता है। केन्द्र का जो भाग 90° की ओर जाता है उसे भुज कहते हैं (जिससे भुजज्या निकलती है) और 90° में से भुज घटाने पर कोटि (कोटिज्या) प्राप्त होती है।";
    }
    // 15. अभीष्ट परिधि 
    else if (text.includes("अभीष्ट ग्रह परिधि") || text.includes("abhisht paridhi")) {
        return "अभीष्ट परिधि साधन: ग्रहों की मन्द और शीघ्र परिधियाँ सम (Even) और विषम (Odd) पदों पर अलग-अलग होती हैं। केन्द्र की ज्या के अनुपात से दोनों के बीच का यथार्थ मान 'अभीष्ट ग्रह परिधि' कहलाता है। साधन सूत्र: सम परिधि +- (सम-विषम परिध्यन्तर × भुजज्या) / 3438";
    }
    // 16. मन्द फल
    else if (text.includes("मन्द फल") || text.includes("मन्दफल") || text.includes("mandaphal")) {
        return "मन्द फल साधन: सूत्र -> (अभीष्ट मन्द परिधि × भुजज्या) ÷ 360। इस मन्द फल को मेषादि केन्द्र होने पर धन एवं तुलादि केन्द्र होने ऋण करने से ग्रह 'मन्द-स्पष्ट' होता है।";
    }
    // 17. शीघ्र कर्ण
    else if (text.includes("शीघ्र कर्ण") || text.includes("sheeghra karn")) {
        return "शीघ्र कर्ण साधन: मकरादि केन्द् होने पर  कोटिफल को त्रिज्या में जोड़कर एवं कर्कादि केन्द्र होने पर त्रिज्या में घटाकर उसका वर्ग करें, फिर उसमें भुजफल का वर्ग जोड़कर जो वर्गमूल (Square root) निकलेगा, वही शीघ्र कर्ण (Hypotenuse) है।";
    }
    // 18. शीघ्र फल
    else if (text.includes("शीघ्र फल") || text.includes("sheeghraphal")) {
        return "शीघ्र फल साधन: सूत्र -> (त्रिज्या × शीघ्र भुजफल) ÷ शीघ्र कर्ण। इससे जो ज्या आए उसका 'चाप' (कोण) बनाने पर 'शीघ्र फल' मिलता है।";
    }
    // 19. चार संस्कार (4 Samskaras)
    else if (text.includes("चार संस्कार") || text.includes("संस्कार") || text.includes("samskara")) {
        return "स्पष्टीकरण के 4 संस्कार: मंगल, बुध, गुरु, शुक्र और शनि के लिए क्रमशः 1. अर्ध शीघ्र फल, 2. अर्ध मन्द फल, 3. पूर्ण मन्द फल, 4. पूर्ण शीघ्र फल का क्रम अपनाया जाता है।";
    }
    // 20. भुजान्तर
    else if (text.includes("भुजान्तर संस्कार") || text.includes("bhujantar")) {
        return "भुजान्तर साधन: पृथ्वी की मन्द गति (या सूर्य के मन्द फल) के कारण मध्यम सावन दिन और यथार्थ सावन दिन में जो समय का अंतर आता है, उसे ठीक करने की प्रक्रिया को भुजान्तर कहते हैं। साधन सूत्र: ग्रहगति कला x रविमन्दफल / भचक्रकला";
    }
    // 21. इष्ट क्रान्ति
    else if (text.includes("क्रान्ति") || text.includes("kranti")) {
        return "इष्ट क्रान्ति साधन: ग्रह की सायन भुजज्या को 'परम क्रान्ति ज्या' (1397 कला या 24°) से गुणा करके त्रिज्या (3438) से भाग देने पर ग्रह की इष्ट क्रान्ति (Declination) आती है।";
    }
    // 22. परम क्रान्ति
    else if (text.includes("परम क्रान्ति") || text.includes("param kranti")) {
        return "परम क्रान्ति: सूर्य सिद्धान्त में क्रान्तिवृत्त (Ecliptic) और विषुवत रेखा (Equator) के बीच का अधिकतम झुकाव 24 अंश माना गया है, जिसकी ज्या 1397 कला होती है।";
    }
    // 23. शर (Vikshep/Latitude)
    else if (text.includes("शर साधन") || text.includes("शर") || text.includes("shar") || text.includes("विक्षेप")) {
        return "शर (विक्षेप) साधन: ग्रह क्रान्तिवृत्त से कितना उत्तर या दक्षिण है, यह उसका 'शर' है। सूत्र: चन्द्र के लिए (ग्रह और पात के अंतर की ज्या × परम विक्षेप) ÷ त्रिज्या। अन्य ग्रहों के लिए ग्रह और पात के अंतर की ज्या × परम विक्षेप) ÷ शीघ्रकर्ण। ";
    }
    // 24. चर साधन
    else if (text.includes("चर साधन") || text.includes("चर") || text.includes("char")) {
        return "चर साधन: विषुवत् रेखा से उत्तर या दक्षिण जाने पर दिन और रात बराबर नहीं रहते। दिन-रात के मान में जो अंतर आता है वह पल या घड़ियों में 'चर' कहलाता है। इसके लिए 'चरज्या' निकाली जाती है। साधन सूत्र: क्रान्तिज्याxपलाभाxत्रिज्या/१२xद्युज्या";
    }
    // 25. दिनमान (Length of Day)
    else if (text.includes("दिनमान") || text.includes("dinmaan")) {
        return "दिनमान साधन: 30 घटी (12 घंटे) में 'चर' को (सूर्य के उत्तरायण/दक्षिणायन होने के अनुसार) जोड़कर या घटाकर उस दिन का 'दिनमान' (दिन की कुल लम्बाई) प्राप्त होता है।";
    }
    // 26. रात्रिमान
    else if (text.includes("रात्रिमान") || text.includes("ratrimaan")) {
        return "रात्रिमान: एक पूरे अहोरात्र (60 घटी) में से दिनमान घटा देने पर जो शेष बचे, वह उस रात का रात्रिमान होता है।";
    }
    // 27. तिथि साधन
    else if (text.includes("तिथि") || text.includes("tithi")) {
        return "तिथि साधन: स्पष्ट चन्द्रमा में से स्पष्ट सूर्य को घटाकर जो अंश बचे, उसे 12 से भाग देने पर व्यतीत तिथियों की संख्या आती है। शुक्ल पक्ष में 1-15 और कृष्ण पक्ष में 16-30 तिथियाँ होती हैं।";
    }
    // 28. नक्षत्र साधन
    else if (text.includes("नक्षत्र") || text.includes("nakshatra")) {
        return "नक्षत्र साधन: स्पष्ट चन्द्रमा की कुल कलाओं को 800 कला (13°20') से भाग देने पर जो संख्या आए, उतने अश्विनी आदि नक्षत्र बीत चुके हैं और अगला नक्षत्र चल रहा है।";
    }
    // 29. योग साधन
    else if (text.includes("योग") || text.includes("yoga")) {
        return "योग साधन: स्पष्ट सूर्य और स्पष्ट चन्द्रमा के भोगांशों को जोड़कर 800 कलाओं से भाग देने पर विष्कुम्भ आदि 27 योगों की गणना होती है।";
    }
    // 30. करण साधन
    else if (text.includes("करण") || text.includes("karan")) {
        return "करण साधन: तिथि के ठीक आधे भाग (6 अंश) को करण कहते हैं। बव, बालव, कौलव आदि 11 करण होते हैं।";
    }
    // 31. वार (Weekday)
    else if (text.includes("वार") || text.includes("vaar") || text.includes("दिनपति")) {
        return "वार साधन: अहर्गण में 7 का भाग देने पर जो शेष बचे (यदि सृष्टि रविवार से मानी जाए), वही वर्तमान वार (रविवार, सोमवार आदि) होता है।";
    }
    // 32. वक्र गति (Retrograde)
    else if (text.includes("वक्र") || text.includes("vakra") || text.includes("retrograde")) {
        return "वक्र गति (Retrograde): जब मंगल, बुध आदि ग्रह अपने शीघ्रोच्च से बहुत दूर (लगभग 180°) होते हैं, तब वे पृथ्वी से विपरीत दिशा में चलते प्रतीत होते हैं। इसे वक्र गति कहते हैं।";
    }
    // 33. राहु और केतु (पात)
    else if (text.includes("राहु") || text.includes("केतु") || text.includes("पात") || text.includes("rahu")) {
        return "पात (राहु-केतु): ये कोई ठोस पिण्ड नहीं हैं बल्कि चन्द्रमा या ग्रहों की कक्षा और सूर्य की कक्षा (क्रान्तिवृत्त) के कटान-बिंदु (Nodes) हैं। इनकी गति उल्टी (वक्री) होती है।";
    }
    // 34. सावन दिन (Civil Day)
    else if (text.includes("सावन दिन") || text.includes("savan din")) {
        return "सावन दिन: एक सूर्योदय से अगले सूर्योदय तक के समय को 'सावन दिन' या अहोरात्र कहते हैं। हमारी घड़ियाँ और अहर्गण इसी पर आधारित हैं।";
    }
    // 35. चान्द्र मास (Lunar Month)
    else if (text.includes("चान्द्र मास") || text.includes("चन्द्र मास") || text.includes("chandra maas")) {
        return "चान्द्र मास: एक अमावस्या के अंत से अगली अमावस्या के अंत तक के समय को चान्द्र मास कहते हैं, जिसमें ठीक 30 चान्द्र-तिथियाँ होती हैं।";
    }
    // 36. सौर मास (Solar Month)
    else if (text.includes("सौर मास") || text.includes("solar month")) {
        return "सौर मास: सूर्य के एक राशि (30 अंश) में प्रवेश से लेकर दूसरी राशि में प्रवेश (संक्रान्ति) तक के समय को सौर मास कहते हैं।";
    }
    // 37. अधिमास (Malmas)
    else if (text.includes("अधिमास") || text.includes("मलमास") || text.includes("adhimas")) {
        return "अधिमास साधन: जब एक चान्द्र मास के भीतर सूर्य की कोई संक्रान्ति नहीं होती (अर्थात् सूर्य राशि नहीं बदलता), तो उसे अधिमास या मलमास कहते हैं।";
    }
    // 38. क्षय तिथि
    else if (text.includes("क्षय तिथि") || text.includes("kshaya")) {
        return "क्षय तिथि: यदि किसी सावन दिन (सूर्योदय से सूर्योदय के बीच) कोई तिथि शुरू होकर उसी दिन समाप्त हो जाए और सूर्योदय को न छुए, तो वह क्षय तिथि कहलाती है।";
    }
    // 39. महायुग
    else if (text.includes("महायुग") || text.includes("युग") || text.includes("yuga")) {
        return "महायुग: सूर्य सिद्धान्त में 43,20,000 सौर वर्षों का एक महायुग माना गया है। इसमें सतयुग, त्रेता, द्वापर और कलियुग (4:3:2:1 के अनुपात में) शामिल हैं।";
    }
    // 40. कल्प
    else if (text.includes("कल्प") || text.includes("kalpa")) {
        return "कल्प: 1000 महायुगों (या 14 मन्वन्तरों) को मिलाकर 1 कल्प होता है, जो 4 अरब 32 करोड़ वर्षों का है। यह ब्रह्मा का एक दिन माना जाता है।";
    }
    // 41. मन्वन्तर
    else if (text.includes("मन्वन्तर") || text.includes("manvantara")) {
        return "मन्वन्तर: एक कल्प में 14 मन्वन्तर होते हैं। प्रत्येक मन्वन्तर में 71 महायुग होते हैं। वर्तमान में 7वाँ (वैवस्वत) मन्वन्तर चल रहा है।";
    }
    // 42. त्रिज्या
    else if (text.includes("त्रिज्या") || text.includes("trijya")) {
        return "त्रिज्या: सूर्य सिद्धान्त में वृत्त की परिधि 21600 कला मानी गई है। अतः 'परिधि = 2πr' के सूत्र से त्रिज्या का मान 3438 कला लिया गया है।";
    }
    // 43. अयन चलन (Precession)
    else if (text.includes("अयन चलन") || text.includes("अयनांश") || text.includes("ayanansh")) {
        return "अयनांश साधन: वसंत सम्पात बिंदु (Equinox) के धीरे-धीरे खिसकने को अयन-चलन कहते हैं। इससे सायन और निरयण ग्रहों में अंतर (अयनांश) उत्पन्न होता है।";
    }
    // 44. सायन और निरयण
    else if (text.includes("सायन") || text.includes("निरयण") || text.includes("sayan")) {
        return "सायन-निरयण: जब ग्रह की स्थिति में अयनांश (Precession) जोड़ दिया जाता है तो वह 'सायन' (Tropical) कहलाता है। बिना अयनांश के वह 'निरयण' (Sidereal) होता है जो भारतीय ज्योतिष का आधार है।";
    }
    // 45. लम्बज्या (Cosine of Latitude)
    else if (text.includes("लम्बज्या") || text.includes("लम्बांश") || text.includes("lambajya")) {
        return "लम्बज्या साधन: अक्षांश के पूरक कोण (90° - अक्षांश) को लम्बांश कहते हैं और उसकी ज्या को लम्बज्या। यह स्पष्ट भू-परिधि निकालने में काम आती है।";
    }
    // 46. मन्दोच्च (Apogee)
    else if (text.includes("मन्दोच्च") || text.includes("mandochha")) {
        return "मन्दोच्च: ग्रह की कक्षा का वह बिंदु जो पृथ्वी से सबसे दूर होता है। यहाँ ग्रह की गति सबसे मन्द (धीमी) प्रतीत होती है।";
    }
    // 47. शीघ्रोच्च (Conjunction)
    else if (text.includes("शीघ्रोच्च") || text.includes("sheeghrocha")) {
        return "शीघ्रोच्च: बाहरी ग्रहों (मंगल, गुरु, शनि) के लिए मध्य सूर्य ही शीघ्रोच्च होता है। भीतरी ग्रहों (बुध, शुक्र) के लिए यह एक काल्पनिक तीव्र बिंदु है जिसके आधार पर शीघ्र फल निकलता है।";
    }
    // 48. इष्ट काल
    else if (text.includes("इष्ट काल") || text.includes("isht kal")) {
        return "इष्ट काल: जन्म या किसी घटना के समय को इष्ट काल कहते हैं। इसे सूर्योदय से घटी-पलों में नापा जाता है (इष्ट घटी)।";
    }
    // 49. उदयास्त (Heliacal Rising/Setting)
    else if (text.includes("उदयास्त") || text.includes("अस्त") || text.includes("udayast")) {
        return "उदयास्त: जब कोई ग्रह सूर्य के बहुत पास आ जाता है, तो सूर्य के तेज प्रकाश के कारण वह दिखना बंद हो जाता है, इसे अस्त होना कहते हैं। दूर जाने पर वह पुनः उदित होता है।";
    }
      // 50. योजन
    else if (text.includes("योजन") || text.includes("yojan")) {
        return "योजन: प्राचीन भारत में दूरी नापने की इकाई। सूर्य सिद्धान्त में 1 योजन को लगभग 4.5 से 5 मील के बराबर माना जा सकता है (पृथ्वी का व्यास 1600 योजन है)।";
    }
else if (text.includes("त्रिज्या") || text.includes("radius")) {
    return "त्रिज्या (R_JYA) = 3438";
}

else if (text.includes("कल्पीय सावन दिन") || text.includes("D_KALPA")) {
    return "कल्पीय सावन दिन संख्या = 1577917828000";
}

// ===== अहर्गण =====
else if (text.includes("अहर्गण")) {
    return "अहर्गण = सृष्ट्यादि से शकारम्भ तक के सौर वर्ष + मास + अधिमास + तिथि - तिथिक्षय";
}

// ===== मध्यम ग्रह =====
else if (text.includes("मध्यम ग्रह") || text.includes("mean longitude")) {
    return "मध्यम ग्रह = ((अहर्गण × N_mean) mod D_KALPA) / D_KALPA × 360°";
}

// ===== राहु =====
else if (text.includes("राहु")) {
    return "राहु में गति ऋणात्मक (retrograde) होती है";
}

// ===== मन्द केन्द्र =====
else if (text.includes("मन्द केन्द्र")) {
    return "मन्द केन्द्र = मन्दोच्च − मध्यम ग्रह";
}

// ===== ज्या =====
else if (text.includes("ज्या") || text.includes("jya")) {
    return "ज्या = R × sin(θ), जहाँ R = 3438";
}

// ===== ज्या interpolation =====
else if (text.includes("इष्ट ज्या") || text.includes("interpolation")) {
    return "Jya(θ) = Jya₀ + ( (θₘ − θ₀) / (θ₁ − θ₀) ) × (Jya₁ − Jya₀)";
}

// ===== मन्दफल =====
else if (text.includes("मन्दफल")) {
    return "मन्दफल = (स्पष्ट परिधि × ज्या) / 360";
}

// ===== परिधि संशोधन =====
else if (text.includes("परिधि") || text.includes("paridhi")) {
    return "फल = (P_even − P_odd) × ज्या / 3438";
}

// ===== शीघ्र केन्द्र =====
else if (text.includes("शीघ्र केन्द्र")) {
    return "शीघ्र केन्द्र = शीघ्रोच्च − ग्रह";
}

// ===== शीघ्रफल =====
else if (text.includes("शीघ्रफल")) {
    return "शीघ्रफल ज्या = (3438 × भुजफल) / चल कर्ण";
}

// ===== कर्ण =====
else if (text.includes("कर्ण")) {
    return "चल कर्ण = √(भुजफल² + कोटि²)";
}

// ===== चार संस्कार =====
else if (text.includes("चार संस्कार") || text.includes("4 samskara")) {
    return "मध्यमग्रह → ±½ शीघ्रफल → L1 → ±½ मन्दफल → L2 → ±पूर्ण मन्दफल → L3 → ±पूर्ण शीघ्रफल → अंतिम स्पष्ट ग्रह";
}

// ===== जोड़/घटाव नियम =====
else if (text.includes("जोड़ना") || text.includes("घटाना")) {
    return "यदि केन्द्र < 180° → जोड़ें, यदि केन्द्र > 180° → घटाएँ";
}

// ===== सूर्य =====
else if (text.includes("सूर्य")) {
    return "सूर्य: N_mean = 4320000000, मन्दोच्च = 387";
}

// ===== चन्द्र =====
else if (text.includes("चन्द्र")) {
    return "चन्द्र: N_mean = 57753336000, मन्दोच्च = 488203000";
}

// ===== मंगल =====
else if (text.includes("मंगल")) {
    return "मंगल: N_mean = 2296832000, मन्दोच्च = 204, शीघ्रोच्च = 4320000000";
}

// ===== बुध =====
else if (text.includes("बुध")) {
    return "बुध: N_mean = 4320000000, मन्दोच्च = 368, शीघ्रोच्च = 17937060000";
}

// ===== गुरु =====
else if (text.includes("गुरु")) {
    return "गुरु: N_mean = 364220000, मन्दोच्च = 900, शीघ्रोच्च = 4320000000";
}

// ===== शुक्र =====
else if (text.includes("शुक्र")) {
    return "शुक्र: N_mean = 4320000000, मन्दोच्च = 535, शीघ्रोच्च = 7022376000";
}

// ===== शनि =====
else if (text.includes("शनि")) {
    return "शनि: N_mean = 146568000, मन्दोच्च = 39, शीघ्रोच्च = 4320000000";
}

// ===== राहु mean =====
else if (text.includes("राहु mean") || text.includes("rahu mean")) {
    return "राहु: N_mean = 232238000";
}

// ===== दैनिक गति =====
else if (text.includes("दैनिक गति") || text.includes("daily motion")) {
    return "दैनिक गति = दो दिनों के बीच ग्रह द्वारा तय किया गया कोण";
}
 // 1. सावनाहर्गण
else if (text.includes("सावनाहर्गण") || text.includes("ahargan")) {
    return "सावनाहर्गण = 1955883179 + वर्तमान शकाब्द सङ्ख्या × 12 + चैत्रादि गत सौरमास सङ्ख्या + इष्ट अधिमास × 30 + वर्तमान गत चान्द्र तिथियाँ - इष्ट गत तिथिक्षय";
}

// 2. इष्ट अधिमास
else if (text.includes("अधिमास") || text.includes("adhimas")) {
    return "इष्ट अधिमास = (गत सौर वर्ष × 12 + चैत्रादि गत सौरमास सङ्ख्या) × युगीय अधिमास सङ्ख्या / युगीय सौर मास सङ्ख्या";
}

// 3. तिथिक्षय
else if (text.includes("तिथिक्षय") || text.includes("kshaya tithi")) {
    return "इष्ट क्षय तिथियाँ = (गत चान्द्रमास × 30 + वर्तमान गत चान्द्र तिथियाँ) × युगीय तिथिक्षय सङ्ख्या / युगीय चान्द्रतिथि सङ्ख्या";
}

// 4. मध्यम ग्रह
else if (text.includes("मध्यम ग्रह") || text.includes("mean planet")) {
    return "ग्रह भगण = (अहर्गण × युगीय ग्रह भगण) / युगीय सावन दिन सङ्ख्या";
}

// 5. मन्दोच्च
else if (text.includes("मन्दोच्च") || text.includes("mandoccha")) {
    return "मन्दोच्च भगण = (अहर्गण × कल्पीय मन्दोच्च भगण) / कल्पीय सावन दिन";
}

// 6. राहु स्पष्ट
else if (text.includes("राहु") || text.includes("rahu")) {
    return "राहु स्पष्ट = 12 - राश्यादि राहु";
}

// 7. देशान्तर
else if (text.includes("देशान्तर") || text.includes("deshantar")) {
    return "देशान्तर गति कला = (ग्रह मध्यम गति × देशान्तर योजनानि) / स्पष्ट भूपरिधि";
}

// 8. इष्ट ज्या
else if (text.includes("इष्ट ज्या") || text.includes("isht jya")) {
    return "इष्टज्या = (शेष × गतगम्यज्यान्तर / 225) + गतज्या";
}

// 9. चाप साधन
else if (text.includes("चाप") || text.includes("arc")) {
    return "इष्ट चाप = ((इष्टज्या - गतज्या) × 225 / गतगम्यज्यान्तर) + (गतज्या सङ्ख्या × 225)";
}

// 10. मन्द केन्द्र
else if (text.includes("मन्द केन्द्र") || text.includes("mand kendra")) {
    return "मन्द केन्द्र = मन्दोच्च – मध्यम ग्रह";
}

// 11. स्पष्ट परिधि
else if (text.includes("स्पष्ट परिधि") || text.includes("true circumference")) {
    return "फल = (सम-विषम परिध्यन्तर × भुजज्या) / 3438";
}

// 12. मन्दफल
else if (text.includes("मन्दफल") || text.includes("mand phal")) {
    return "मन्दफल = (स्पष्ट मन्द परिधि × भुजज्या) / 360";
}

// 13. कोटिफल
else if (text.includes("कोटिफल") || text.includes("kotiphal")) {
    return "कोटिफल = (स्पष्ट मन्द परिधि × कोटिज्या) / 360";
}

// 14. शीघ्र कर्ण
else if (text.includes("शीघ्र कर्ण") || text.includes("karn")) {
    return "चल कर्ण = √(भुजफल² + फल²)";
}

// 15. शीघ्रफल ज्या
else if (text.includes("शीघ्रफल") || text.includes("shighra phal")) {
    return "शीघ्रफल ज्या = (3438 × भुजफल) / चल कर्ण";
}
  // डिफ़ॉल्ट रिस्पांस
    else {
        return "क्षमा करें, मुझे आपका प्रश्न स्पष्ट नहीं हुआ। कृपया सूर्य सिद्धान्त के मध्यमाधिकार या स्पष्टाधिकार के विषयों जैसे- अहर्गण साधन, स्पष्ट ग्रह, मन्दफल, शीघ्रफल, ज्या, देशान्तर, पंचांग आदि के बारे में पूछें।";
    }
}