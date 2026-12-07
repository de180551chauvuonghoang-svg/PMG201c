const fs = require('fs');
const code = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(code + '; return FE_QUESTIONS_TEXT;');
const db = fn();

const EXAMS = [
  'PMG201c_FA26_FE_228696',
  'PMG201c_SP26_FE_6358', 'PMG201c_SP26_RE_6506', 'PMG201c_SU26_FE_7251',
  'PMG201c_SU26_FEHCM_7269', 'PMG201c_SU26_RE_7305', 'PMG201c_FA25_FE_5632',
  'PMG201c_FA25_RE_5711', 'PMG201c_SU25_FE_4759', 'PMG201c_SU25_RE_4834',
  'PMG201c_SP2025_FE_3814', 'PMG201c_SP2025_C2FE_3821', 'PMG201c_SP2025_RE_3866',
  'PMG201c_FA2024_FE_3127', 'PMG201c_FA2024_RE_3167', 'PMG201c_SU2024_1_2527',
  'PMG201c_SU2024_2_2575', 'PMG201c_FESP24_1814', 'PMG201c_RESP24_1862',
  'PMG201c_FE_FA2023_1189', 'PMG201_TE2_SU2023_676', 'PMG201c_FE_SU2023_646'
];

function norm(s) {
  return (s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

const specialNorms = new Set(
  (db['PMG201c_SPECIAL_TRICK_EXAM'] || [])
    .filter(q => !q.disabled)
    .map(q => norm(q.question))
);

const byOpts = new Map();

EXAMS.forEach(eKey => {
  (db[eKey] || []).forEach(q => {
    const opts = Object.values(q.options || {}).map(v => norm(v)).filter(Boolean);
    if (opts.length < 3) return; // skip True/False
    const sig = [...opts].sort().join(' || ');
    const nq = norm(q.question);
    const ansTexts = (q.answer || []).map(k => norm((q.options && q.options[k]) || '')).sort().join(' | ');

    if (!byOpts.has(sig)) byOpts.set(sig, new Map());
    const qMap = byOpts.get(sig);
    if (!qMap.has(nq)) {
      qMap.set(nq, {
        q: q.question,
        ansText: ansTexts,
        ansRaw: (q.answer || []).map(k => q.options[k]).join(' | '),
        inSpecial: specialNorms.has(nq),
        exam: eKey,
        num: q.number
      });
    }
  });
});

let clusterIdx = 0;
const extraClusters = [];
for (const [sig, qMap] of byOpts.entries()) {
  const items = Array.from(qMap.values());
  const distinctAns = new Set(items.map(x => x.ansText));
  if (items.length >= 2 && distinctAns.size >= 2) {
    clusterIdx++;
    const allInSpecial = items.every(x => x.inSpecial);
    const someInSpecial = items.some(x => x.inSpecial);
    if (!allInSpecial) {
      extraClusters.push({ sig, items, someInSpecial });
    }
  }
}

console.log(`Total same-option clusters with different answers: ${clusterIdx}`);
console.log(`Clusters with questions NOT yet in Special Exam: ${extraClusters.length}\n`);
extraClusters.forEach((c, i) => {
  console.log(`--- Extra/Partial Cluster ${i + 1} (${c.someInSpecial ? 'Một phần đã có trong Đề Đặc Biệt' : 'CHƯA có trong Đề Đặc Biệt'}) ---`);
  c.items.forEach(it => {
    console.log(`  [${it.inSpecial ? 'ĐÃ CÓ' : 'MỚI'}] (${it.exam} Q${it.num}) Q: ${it.q.slice(0, 110)}... -> ANS: ${it.ansRaw}`);
  });
});
