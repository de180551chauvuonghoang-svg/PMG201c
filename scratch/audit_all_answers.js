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
  return (s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

// 1. Check same-question cross-exam answer conflicts
const qGroups = new Map();
EXAMS.forEach(eKey => {
  (db[eKey] || []).forEach(q => {
    const nq = norm(q.question);
    if (!qGroups.has(nq)) qGroups.set(nq, []);
    const ansTexts = (q.answer || []).map(a => norm((q.options && q.options[a]) || '')).sort().join(' | ');
    qGroups.get(nq).push({
      exam: eKey,
      num: q.number,
      q: q.question,
      ans: q.answer,
      ansRaw: (q.answer || []).map(a => `${a}:${(q.options && q.options[a]) || ''}`).join(' | '),
      ansNorm: ansTexts
    });
  });
});

console.log('=== 1. CÁC CÂU HỎI GIỐNG NHAU NHƯNG KHÁC ĐÁP ÁN GIỮA CÁC ĐỀ ===');
let conflictCount = 0;
for (const [nq, list] of qGroups.entries()) {
  const distinctAns = new Set(list.map(x => x.ansNorm));
  if (distinctAns.size > 1) {
    conflictCount++;
    console.log(`\n[Conflict #${conflictCount}] Q: ${list[0].q.slice(0, 120)}`);
    list.forEach(x => {
      console.log(`   - ${x.exam} Q${x.num}: [${x.ans.join(',')}] -> ${x.ansRaw}`);
    });
  }
}
console.log(`\nTổng số câu bị xung đột đáp án giữa các đề: ${conflictCount}`);

// 2. Check missing/invalid answers or empty options
console.log('\n=== 2. CÁC CÂU THIẾU ĐÁP ÁN HOẶC ĐÁP ÁN KHÔNG KHỚP OPTIONS ===');
let invalidCount = 0;
EXAMS.forEach(eKey => {
  (db[eKey] || []).forEach(q => {
    if (!Array.isArray(q.answer) || q.answer.length === 0) {
      invalidCount++;
      console.log(`  EMPTY ANS: ${eKey} Q${q.number}`);
    } else {
      q.answer.forEach(a => {
        if (!q.options || !q.options[a]) {
          invalidCount++;
          console.log(`  MISSING OPT '${a}': ${eKey} Q${q.number}`);
        }
      });
    }
  });
});
console.log(`Tổng lỗi cấu trúc đáp án/options: ${invalidCount}`);
