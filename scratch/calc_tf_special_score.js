const fs = require('fs');
const code = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(code + '; return FE_QUESTIONS_TEXT;');
const db = fn();

const EXAMS_2026 = [
  'PMG201c_FA26_FE_228696',
  'PMG201c_SP26_FE_6358',
  'PMG201c_SP26_RE_6506',
  'PMG201c_SU26_FE_7251',
  'PMG201c_SU26_FEHCM_7269',
  'PMG201c_SU26_RE_7305'
];

const ALL_22 = [
  ...EXAMS_2026,
  'PMG201c_FA25_FE_5632', 'PMG201c_FA25_RE_5711', 'PMG201c_SU25_FE_4759', 'PMG201c_SU25_RE_4834',
  'PMG201c_SP2025_FE_3814', 'PMG201c_SP2025_C2FE_3821', 'PMG201c_SP2025_RE_3866',
  'PMG201c_FA2024_FE_3127', 'PMG201c_FA2024_RE_3167', 'PMG201c_SU2024_1_2527',
  'PMG201c_SU2024_2_2575', 'PMG201c_FESP24_1814', 'PMG201c_RESP24_1862',
  'PMG201c_FE_FA2023_1189', 'PMG201_TE2_SU2023_676', 'PMG201c_FE_SU2023_646'
];

function norm(s) {
  return (s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

const specialNorms = new Set(
  (db['PMG201c_SPECIAL_TRICK_EXAM'] || []).filter(q => !q.disabled).map(q => norm(q.question))
);

function evalSet(examList, label) {
  let sumTF = 0, sumSp = 0, sumTotal = 0;
  console.log(`=== ${label} ===`);
  examList.forEach(k => {
    const qs = db[k] || [];
    let tf = 0, sp = 0, both = 0;
    qs.forEach(q => {
      const opts = Object.values(q.options || {}).map(v => v.toLowerCase().trim());
      const isTF = opts.length === 2 && opts.some(v => v.startsWith('true')) && opts.some(v => v.startsWith('false'));
      const isSp = specialNorms.has(norm(q.question));
      if (isTF) tf++;
      if (isSp) sp++;
      if (isTF || isSp) both++;
    });
    sumTF += tf; sumSp += sp; sumTotal += both;
    console.log(`  ${k.replace('PMG201c_','')}: T/F=${tf} + ĐặcBiệt=${sp} -> Tổng=${both}/50 (${both*2}% = ${(both*0.2).toFixed(1)}đ)`);
  });
  const n = examList.length;
  const avg = sumTotal / n;
  console.log(`  TRUNG BÌNH: T/F=${(sumTF/n).toFixed(1)} + ĐặcBiệt=${(sumSp/n).toFixed(1)} -> Tổng=${avg.toFixed(1)}/50 (${(avg*2).toFixed(1)}% = ${(avg*0.2).toFixed(2)} điểm)\n`);
}

evalSet(EXAMS_2026, '6 ĐỀ NĂM 2026');
evalSet(ALL_22, 'TOÀN BỘ 22 ĐỀ (2023–2026)');
