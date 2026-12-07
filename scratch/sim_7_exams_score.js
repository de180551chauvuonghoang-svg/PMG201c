const fs = require('fs');
const code = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(code + '; return FE_QUESTIONS_TEXT;');
const db = fn();

const SEVEN = [
  'PMG201c_FA26_FE_228696',
  'PMG201c_SP26_FE_6358',
  'PMG201c_FA24_RE_3167',
  'PMG201c_SP26_RE_6506',
  'PMG201c_SU26_FEHCM_7269',
  'PMG201c_SU26_RE_7305',
  'PMG201c_SU26_FE_7251'
];

const OTHER_EXAMS = [
  'PMG201c_FA25_FE_5632', 'PMG201c_FA25_RE_5711', 'PMG201c_SU25_FE_4759', 'PMG201c_SU25_RE_4834',
  'PMG201c_SP2025_FE_3814', 'PMG201c_SP2025_C2FE_3821', 'PMG201c_SP2025_RE_3866',
  'PMG201c_FA2024_FE_3127', 'PMG201c_SU2024_1_2527', 'PMG201c_SU2024_2_2575',
  'PMG201c_FESP24_1814', 'PMG201c_RESP24_1862', 'PMG201c_FE_FA2023_1189',
  'PMG201_TE2_SU2023_676', 'PMG201c_FE_SU2023_646'
];

function norm(s) {
  return (s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

const specialNorms = new Set(
  (db['PMG201c_SPECIAL_TRICK_EXAM'] || []).filter(q => !q.disabled).map(q => norm(q.question))
);

const allUnique = new Set();
[...SEVEN, ...OTHER_EXAMS].forEach(k => (db[k] || []).forEach(q => allUnique.add(norm(q.question))));

const knownPool = new Set(specialNorms);
SEVEN.forEach(k => (db[k] || []).forEach(q => knownPool.add(norm(q.question))));

// Check bank coverage (including all T/F)
let coveredUnique = 0;
[...SEVEN, ...OTHER_EXAMS].forEach(k => {
  (db[k] || []).forEach(q => {
    const opts = Object.values(q.options || {}).map(v => v.toLowerCase().trim());
    const isTF = opts.length === 2 && opts.some(v => v.startsWith('true')) && opts.some(v => v.startsWith('false'));
    if (isTF) knownPool.add(norm(q.question));
  });
});

allUnique.forEach(nq => { if (knownPool.has(nq)) coveredUnique++; });
console.log(`Tổng số câu độc lập toàn ngân hàng: ${allUnique.size}`);
console.log(`Đã phủ (T/F + 53 Đặc Biệt + 7 đề): ${coveredUnique}/${allUnique.size} (${(coveredUnique/allUnique.size*100).toFixed(1)}%)\n`);

// Test on 15 unseen exams (2023-2025)
let sumScore = 0;
console.log('=== KIỂM THỬ TRÊN 15 ĐỀ CÒN LẠI (2023–2025) ===');
OTHER_EXAMS.forEach(k => {
  const qs = db[k] || [];
  const hits = qs.filter(q => knownPool.has(norm(q.question))).length;
  sumScore += hits;
  console.log(`  ${k.replace('PMG201c_','')}: trúng ${hits}/50 (${hits*2}% = ${(hits*0.2).toFixed(1)}đ)`);
});
const avg15 = sumScore / OTHER_EXAMS.length;
console.log(`TRUNG BÌNH TRÊN 15 ĐỀ KHÁC: ${avg15.toFixed(1)}/50 (${(avg15*2).toFixed(1)}% = ${(avg15*0.2).toFixed(2)} điểm)\n`);

// Leave-one-out on 2026 exams (if you had studied the other 6 of the 7 + T/F + Special, what would you score on the held-out 2026 exam?)
console.log('=== KIỂM THỬ CHÉO TRÊN CHÍNH 6 ĐỀ NĂM 2026 (Bỏ đề đang thi ra, chỉ học 6 đề kia + T/F + Đặc Biệt) ===');
let sum26 = 0;
const EXAMS_2026 = ['PMG201c_FA26_FE_228696','PMG201c_SP26_FE_6358','PMG201c_SP26_RE_6506','PMG201c_SU26_FEHCM_7269','PMG201c_SU26_RE_7305','PMG201c_SU26_FE_7251'];
EXAMS_2026.forEach(heldOut => {
  const pool = new Set(specialNorms);
  SEVEN.filter(x => x !== heldOut).forEach(k => (db[k] || []).forEach(q => pool.add(norm(q.question))));
  const qs = db[heldOut] || [];
  const hits = qs.filter(q => {
    const opts = Object.values(q.options || {}).map(v => v.toLowerCase().trim());
    const isTF = opts.length === 2 && opts.some(v => v.startsWith('true')) && opts.some(v => v.startsWith('false'));
    return isTF || pool.has(norm(q.question));
  }).length;
  sum26 += hits;
  console.log(`  Thi thử ${heldOut.replace('PMG201c_','')}: trúng ${hits}/50 (${hits*2}% = ${(hits*0.2).toFixed(1)}đ)`);
});
const avg26 = sum26 / EXAMS_2026.length;
console.log(`TRUNG BÌNH KIỂM THỬ CHÉO 2026: ${avg26.toFixed(1)}/50 (${(avg26*2).toFixed(1)}% = ${(avg26*0.2).toFixed(2)} điểm)`);
