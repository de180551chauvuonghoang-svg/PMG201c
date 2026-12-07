const fs = require('fs');
const code = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(code + '; return FE_QUESTIONS_TEXT;');
const db = fn();

const EXAMS = [
  'PMG201c_FA26_FE_228696',
  'PMG201c_SP26_FE_6358', 'PMG201c_SP26_RE_6506', 'PMG201c_SU26_FE_7251',
  'PMG201c_SU26_FEHCM_7269', 'PMG201c_SU26_RE_7305', 'PMG201c_FA25_FE_5632',
  'PMG201c_FA25_FE_7526', 'PMG201c_FA25_RE_5711', 'PMG201c_SU25_FE_4759',
  'PMG201c_SU25_RE_4834', 'PMG201c_SP2025_FE_3814', 'PMG201c_SP2025_C2FE_3821',
  'PMG201c_SP2025_RE_3866', 'PMG201c_FA2024_FE_3127', 'PMG201c_FA2024_RE_3167',
  'PMG201c_SU2024_1_2527', 'PMG201c_SU2024_2_2575', 'PMG201c_FESP24_1814',
  'PMG201c_RESP24_1862', 'PMG201c_FE_FA2023_1189', 'PMG201_TE2_SU2023_676',
  'PMG201c_FE_SU2023_646'
];

function norm(s) {
  return (s || '').toLowerCase().replace(/^true or false[:,]?\s*/i, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

const tfMap = new Map();
EXAMS.forEach(eKey => {
  (db[eKey] || []).forEach(q => {
    const opts = Object.values(q.options || {}).map(v => v.toLowerCase().trim());
    const isTF = opts.length === 2 && opts.some(v => v.startsWith('true')) && opts.some(v => v.startsWith('false'));
    if (!isTF) return;
    const nq = norm(q.question);
    const ansKey = (q.answer || [])[0];
    const ansVal = (q.options && q.options[ansKey]) || '';
    const isTrue = ansVal.toLowerCase().startsWith('true');
    if (!tfMap.has(nq)) tfMap.set(nq, []);
    tfMap.get(nq).push({ exam: eKey, num: q.number, ansKey, opts: q.options, isTrue, q: q.question });
  });
});

console.log('=== TẤT CẢ CÂU TRUE/FALSE BỊ LỆCH ĐÁP ÁN GIỮA CÁC ĐỀ ===');
for (const [nq, list] of tfMap.entries()) {
  const vals = new Set(list.map(x => x.isTrue));
  if (vals.size > 1) {
    console.log('\nQ:', list[0].q);
    list.forEach(x => console.log(`  - ${x.exam} Q${x.num}: ${x.isTrue ? 'TRUE' : 'FALSE'} (key=${x.ansKey}, opts=${JSON.stringify(x.opts)})`));
  }
}

console.log('\n=== CHECK RIÊNG SP26_RE_6506 Q39 ===');
console.log(db['PMG201c_SP26_RE_6506'][38]);
