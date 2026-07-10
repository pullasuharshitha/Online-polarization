/* ============================================================
   Bridging Divides — interactivity
   ============================================================ */

/* ---------- 1. Hero ticker ---------- */
/* Illustrative sample lines (safe, non-offensive) spanning several of the
   dataset's 22 languages, styled after the sample outputs shown in the
   project report. Not raw dataset rows. */
const tickerSamples = [
  { text: "今天的天气很温和，适合散步。", lang: "zh", polarized: false },
  { text: "ఈరోజు హైదరాబాద్‌లో వర్షం పడే అవకాశం ఉంది", lang: "te", polarized: false },
  { text: "Мужчины лучше подходят для лидерских должностей, а женщины слишком эмоциональны.", lang: "ru", polarized: true },
  { text: "Представители любого гендера способны успешно работать в любой сфере.", lang: "ru", polarized: false },
  { text: "Toutes les opinions politiques méritent d'être écoutées calmement.", lang: "fr", polarized: false },
  { text: "किसी भी धर्म के लोग समान सम्मान के हक़दार हैं।", lang: "hi", polarized: false },
  { text: "Only one political party truly cares about this country.", lang: "en", polarized: true },
  { text: "La cucina di ogni regione racconta una storia diversa.", lang: "it", polarized: false },
  { text: "Menschen aller Herkunft haben hier die gleichen Rechte verdient.", lang: "de", polarized: false },
  { text: "این گروه هیچ‌گاه حق نداشت اینجا زندگی کند.", lang: "fa", polarized: true },
  { text: "কারো ধর্ম নিয়ে বিচার করা উচিত নয়।", lang: "bn", polarized: false },
  { text: "Herkes fikrini özgürce paylaşabilmeli.", lang: "tr", polarized: false }
];

function buildTicker(){
  const track = document.getElementById('tickerTrack');
  const seq = [...tickerSamples, ...tickerSamples]; // duplicate for seamless loop
  track.innerHTML = seq.map(s => `
    <span class="tick">
      <span class="tick__dot ${s.polarized ? 'tick__dot--pos' : 'tick__dot--neg'}"></span>
      <span class="tick__lang">${s.lang}</span>
      <span>${s.text}</span>
    </span>
  `).join('');
}

/* ---------- 2. Language chips ---------- */
const languages = ["Amharic","Arabic","Bengali","Burmese","Chinese","English","German",
  "Hausa","Hindi","Italian","Khmer","Nepali","Odia","Persian","Polish","Punjabi",
  "Russian","Spanish","Swahili","Telugu","Turkish","Urdu"];

function buildLangChips(){
  const wrap = document.getElementById('langChips');
  wrap.innerHTML = languages.map(l => `<span class="lang-chip">${l}</span>`).join('');
}

/* ---------- 3. Result charts ---------- */
function buildCharts(){
  if (typeof Chart === 'undefined'){
    console.warn('[bridging-divides] Chart.js did not load — skipping charts.');
    document.querySelectorAll('#chartSubtask1, #chartSubtask2, #chartLabelDist').forEach(c => {
      c.replaceWith(Object.assign(document.createElement('p'), {
        textContent: 'Chart unavailable offline — figures are listed in the surrounding text.',
        style: 'font-family:var(--font-mono); font-size:13px; color:var(--text-muted-dark);'
      }));
    });
    return;
  }
  const inkText = '#16232A';
  const gridColor = 'rgba(22,35,42,0.08)';

  new Chart(document.getElementById('chartSubtask1'), {
    type: 'bar',
    data: {
      labels: ['Not polarizing (0)', 'Polarizing (1)'],
      datasets: [
        { label: 'Precision', data: [0.68, 0.81], backgroundColor: '#4FB0A5' },
        { label: 'Recall',    data: [0.81, 0.68], backgroundColor: '#D9A441' },
        { label: 'F1-score',  data: [0.74, 0.74], backgroundColor: '#E4572E' }
      ]
    },
    options: {
      responsive:true,
      scales:{
        y:{ beginAtZero:true, max:1, ticks:{ color:inkText }, grid:{ color:gridColor } },
        x:{ ticks:{ color:inkText }, grid:{ display:false } }
      },
      plugins:{ legend:{ labels:{ color:inkText, font:{ family:"'IBM Plex Sans'" } } } }
    }
  });

  new Chart(document.getElementById('chartSubtask2'), {
    type: 'bar',
    data: {
      labels: ['Political','Racial/ethnic','Religious','Gender/sexual','Other'],
      datasets: [
        { label:'Precision', data:[0.29,0.20,0.36,0.14,0.11], backgroundColor:'#4FB0A5' },
        { label:'Recall',    data:[0.65,0.58,0.86,0.67,1.00], backgroundColor:'#D9A441' },
        { label:'F1-score',  data:[0.40,0.30,0.51,0.24,0.20], backgroundColor:'#E4572E' }
      ]
    },
    options:{
      responsive:true,
      scales:{
        y:{ beginAtZero:true, max:1, ticks:{ color:inkText }, grid:{ color:gridColor } },
        x:{ ticks:{ color:inkText, font:{ size:11 } }, grid:{ display:false } }
      },
      plugins:{ legend:{ labels:{ color:inkText, font:{ family:"'IBM Plex Sans'" } } } }
    }
  });

  /* Real support counts from the classification reports — the held-out
     test split, not the full training set (that breakdown wasn't
     produced by the notebook). Shown to make the class imbalance
     visible rather than only implied by the F1 scores. */
  new Chart(document.getElementById('chartLabelDist'), {
    type: 'bar',
    data: {
      labels: ['Not polarizing','Polarizing','Political','Racial/ethnic','Religious','Gender/sexual','Other'],
      datasets: [{
        label: 'Test-split examples',
        data: [31, 37, 17, 12, 14, 6, 3],
        backgroundColor: ['#4FB0A5','#E4572E','#D9A441','#D9A441','#D9A441','#D9A441','#D9A441']
      }]
    },
    options:{
      responsive:true,
      plugins:{ legend:{ display:false } },
      scales:{
        y:{ beginAtZero:true, ticks:{ color:'#DCE4E6', stepSize:5 }, grid:{ color:'rgba(255,255,255,0.08)' } },
        x:{ ticks:{ color:'#DCE4E6', font:{ size:11 } }, grid:{ display:false } }
      }
    }
  });
}

/* ---------- 4. Illustrative demo ---------- */
/* Lightweight, transparent keyword heuristic — NOT the trained model.
   Mirrors the *shape* of the pipeline (score -> threshold -> type labels
   -> rule-based correction) described in the report, using small
   multilingual keyword lists instead of transformer embeddings. */
const keywordBank = {
  political: ["government","election","party","president","vote","politic","policy",
    "left-wing","right-wing","democrat","republican","government","governo","gouvernement",
    "sarkar","सरकार","hükümet","دولت","политик"],
  religious: ["religion","god","islam","muslim","christian","hindu","church","temple","mosque",
    "faith","دين","धर्म","din","religione","glauben"],
  "racial/ethnic": ["race","ethnic","immigrant","foreigner","nation","tribe","migrant",
    "आप्रवासी","مهاجر","göçmen","razza"],
  "gender/sexual": ["gender","women","men","woman","man","feminis","gay","lesbian","trans",
    "फेमिनिस्ट","kadın","erkek","гендер","женщин","мужчин"],
  other: ["hate","stupid","idiot","worthless","disgusting","dumb"]
};

const heat = ["never","always","only one","true patriots","real men","real women",
  "don't belong","don't deserve","should leave","are the problem","destroying",
  "лучше","хуже","всегда","никогда","real","fake","enemy","traitor"];

function analyzeText(raw){
  const text = raw.toLowerCase();
  let score = 0.12; // baseline
  const hitTypes = {};

  Object.entries(keywordBank).forEach(([type, words]) => {
    words.forEach(w => {
      if (text.includes(w.toLowerCase())) {
        score += 0.14;
        hitTypes[type] = (hitTypes[type]||0) + 1;
      }
    });
  });

  heat.forEach(w => { if (text.includes(w)) score += 0.1; });

  // length-based nudge: short exclamatory bursts read a touch more charged
  if (/[!?]{2,}/.test(raw)) score += 0.05;

  score = Math.min(0.97, score);

  const threshold = 0.44; // mirrors Subtask 1's tuned cutoff, scaled for this demo
  const isPolarized = score >= threshold;

  let types = {};
  if (isPolarized){
    Object.keys(keywordBank).forEach(t => { types[t] = hitTypes[t] ? 1 : 0; });
    // no keyword type fired but text is polarized -> fall back to "other"
    if (!Object.values(types).some(v => v)) types.other = 1;
    // rule-based correction, mirroring the notebook's correct_polarization_types()
    if (types["gender/sexual"] === 1){ types.political = 0; types.other = 0; }
    if (types.religious === 1 && types.political === 1){ types.political = 0; }
    if (types["racial/ethnic"] === 1 && types.other === 1){ types.other = 0; }
  }

  return { score, isPolarized, types };
}

function renderVerdict(result){
  const out = document.getElementById('demoOutput');
  const pct = Math.round(result.score * 100);

  let typesHTML = '';
  if (result.isPolarized){
    typesHTML = `
      <div class="demo__stagelabel">Stage 5 · Type classification + rule-based correction</div>
      <div class="demo__types">
        ${Object.entries(result.types).map(([t,v]) => `
          <span class="type-chip ${v ? 'type-chip--on' : ''}">${t}${v ? ' ✓' : ''}</span>
        `).join('')}
      </div>`;
  }

  out.innerHTML = `
    <div class="verdict">
      <div class="verdict__head">
        <span class="verdict__badge ${result.isPolarized ? 'verdict__badge--pos' : 'verdict__badge--neg'}">
          ${result.isPolarized ? 'Polarized' : 'Not polarized'}
        </span>
        <span class="verdict__prob">polarization score · ${result.score.toFixed(2)}</span>
      </div>
      <div class="demo__stagelabel">Stage 4 · Threshold calibration (demo cutoff 0.44)</div>
      <div class="meter"><div class="meter__fill" style="width:${pct}%; background:${result.isPolarized ? 'var(--coral)' : 'var(--teal)'}"></div></div>
      ${typesHTML}
    </div>
  `;
}

function initDemo(){
  const input = document.getElementById('demoInput');
  const runBtn = document.getElementById('demoRun');
  const clearBtn = document.getElementById('demoClear');

  runBtn.addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) return;
    renderVerdict(analyzeText(text));
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    document.getElementById('demoOutput').innerHTML =
      '<div class="demo__placeholder">Run a sentence to see the demo pipeline light up.</div>';
    input.focus();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) runBtn.click();
  });
}

/* ---------- init ---------- */
/* Each piece is wrapped separately so a failure in one (e.g. the Chart.js
   CDN being blocked) can never prevent the others — like the demo's
   click handler — from being set up. */
function safeInit(name, fn){
  try { fn(); }
  catch (err){ console.error(`[bridging-divides] ${name} failed:`, err); }
}

document.addEventListener('DOMContentLoaded', () => {
  safeInit('demo', initDemo);
  safeInit('ticker', buildTicker);
  safeInit('language chips', buildLangChips);
  safeInit('charts', buildCharts);
});
