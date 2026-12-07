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

const REMAINING = [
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

const allExams = [...SEVEN, ...REMAINING];
const allUnique = new Set();
const freqMap = new Map();
allExams.forEach(k => {
  const seenInExam = new Set();
  (db[k] || []).forEach(q => {
    const nq = norm(q.question);
    allUnique.add(nq);
    if (!seenInExam.has(nq)) {
      seenInExam.add(nq);
      freqMap.set(nq, (freqMap.get(nq) || 0) + 1);
    }
  });
});

// Base pool: T/F + Special 53 + 7 exams
const basePool = new Set(specialNorms);
allExams.forEach(k => (db[k] || []).forEach(q => {
  const opts = Object.values(q.options || {}).map(v => v.toLowerCase().trim());
  const isTF = opts.length === 2 && opts.some(v => v.startsWith('true')) && opts.some(v => v.startsWith('false'));
  if (isTF) basePool.add(norm(q.question));
}));
SEVEN.forEach(k => (db[k] || []).forEach(q => basePool.add(norm(q.question))));

// Score each remaining exam by:
// 1. How many NEW unseen questions it adds
// 2. Sum of frequency of those NEW unseen questions across the 22 exams (so we pick high-recurrence unseen questions!)
console.log('=== ĐÁNH GIÁ TỪNG ĐỀ CÒN LẠI (Xếp theo tổng tần suất câu mới đóng góp) ===');
const scored = REMAINING.map(k => {
  let newUnique = 0, weightedRecurrence = 0;
  const seen = new Set();
  (db[k] || []).forEach(q => {
    const nq = norm(q.question);
    if (!basePool.has(nq) && !seen.has(nq)) {
      seen.add(nq);
      newUnique++;
      weightedRecurrence += (freqMap.get(nq) || 1);
    }
  });
  return { k, newUnique, weightedRecurrence };
}).sort((a, b) => b.weightedRecurrence - a.weightedRecurrence);

scored.slice(0, 8).forEach((x, i) => {
  console.log(`  ${i+1}. ${x.k}: +${x.newUnique} câu mới | Trọng số lặp lại: ${x.weightedRecurrence}`);
});

// Greedy pick best 3 maximizing weighted recurrence
const picked3 = [];
const curPool = new Set(basePool);
const rem = [...REMAINING];
for (let step = 0; step < 3; step++) {
  let best = null, bestScore = -1, bestCnt = 0;
  rem.forEach(k => {
    let cnt = 0, w = 0;
    const seen = new Set();
    (db[k] || []).forEach(q => {
      const nq = norm(q.question);
      if (!curPool.has(nq) && !seen.has(nq)) {
        seen.add(nq);
        cnt++;
        w += (freqMap.get(nq) || 1);
      }
    });
    if (w > bestScore) { bestScore = w; best = k; bestCnt = cnt; }
  });
  picked3.push({ k: best, cnt: bestCnt, w: bestScore });
  (db[best] || []).forEach(q => curPool.add(norm(q.question)));
  rem.splice(rem.indexOf(best), 1);
}

console.log('\n=== TOP 3 ĐỀ BỔ SUNG TỐI ƯU NHẤT ===');
picked3.forEach((p, i) => console.log(`  +${i+1}. ${p.k} (+${p.cnt} câu mới, trọng số lặp: ${p.w})`));

let cov = 0;
allUnique.forEach(nq => { if (curPool.has(nq)) cov++; });
console.log(`\nTổng độ phủ ngân hàng sau 10 đề: ${cov}/${allUnique.size} (${(cov/allUnique.size*100).toFixed(1)}%)`);

// Test on the remaining 12 unseen exams
let sum12 = 0, min12 = 50, max12 = 0;
console.log('\n=== KIỂM THỬ TRÊN 12 ĐỀ CÒN LẠI (CHƯA TỪNG HỌC) ===');
rem.forEach(k => {
  const hits = (db[k] || []).filter(q => curPool.has(norm(q.question))).length;
  sum12 += hits;
  if (hits < min12) min12 = hits;
  if (hits > max12) max12 = hits;
  console.log(`  ${k.replace('PMG201c_','')}: trúng ${hits}/50 (${hits*2}% = ${(hits*0.2).toFixed(1)}đ)`);
});
const avg12 = sum12 / rem.length;
console.log(`TRUNG BÌNH TRÊN 12 ĐỀ CHƯA HỌC: ${avg12.toFixed(1)}/50 (${(avg12*2).toFixed(1)}% = ${(avg12*0.2).toFixed(2)} điểm cứng) | Thấp nhất: ${(min12*0.2).toFixed(1)}đ | Cao nhất: ${(max12*0.2).toFixed(1)}đ`);

// Leave-one-out on 2026 exams with the 3 extra exams added!
console.log('\n=== KIỂM THỬ CHÉO TRÊN 6 ĐỀ NĂM 2026 (Học 9 đề kia + T/F + Đặc Biệt) ===');
let sum26 = 0, min26 = 50;
const EXAMS_2026 = ['PMG201c_FA26_FE_228696','PMG201c_SP26_FE_6358','PMG201c_SP26_RE_6506','PMG201c_SU26_FEHCM_7269','PMG201c_SU26_RE_7305','PMG201c_SU26_FE_7251'];
const TEN = [...SEVEN, ...picked3.map(p => p.k)];
EXAMS_2026.forEach(heldOut => {
  const pool = new Set(specialNorms);
  TEN.filter(x => x !== heldOut).forEach(k => (db[k] || []).forEach(q => pool.add(norm(q.question))));
  const hits = (db[heldOut] || []).filter(q => {
    const opts = Object.values(q.options || {}).map(v => v.toLowerCase().trim());
    const isTF = opts.length === 2 && opts.some(v => v.startsWith('true')) && opts.some(v => v.startsWith('false'));
    return isTF || pool.has(norm(q.question));
  }).length;
  sum26 += hits;
  if (hits < min26) min26 = hits;
  console.log(`  Thi thử ${heldOut.replace('PMG201c_','')}: trúng ${hits}/50 (${hits*2}% = ${(hits*0.2).toFixed(1)}đ)`);
});
const avg26 = sum26 / EXAMS_2026.length;
console.log(`TRUNG BÌNH KIỂM THỬ CHÉO 2026: ${avg26.toFixed(1)}/50 (${(avg26*2).toFixed(1)}% = ${(avg26*0.2).toFixed(2)} điểm cứng) | Thấp nhất: ${(min26*0.2).toFixed(1)}đ`);
