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
function cleanAns(s) {
  let t = norm(s);
  if (t.startsWith('true')) return 'true';
  if (t.startsWith('false')) return 'false';
  // remove trailing OCR junk words
  t = t.replace(/\b(wo em|wo ean|0 0 em|back|eck|ck|ac go|os|bt|x|st|key s actual.*)$/g, '').trim();
  return t;
}

const qGroups = new Map();
EXAMS.forEach(eKey => {
  (db[eKey] || []).forEach(q => {
    const nq = norm(q.question);
    if (!qGroups.has(nq)) qGroups.set(nq, []);
    const ansCore = (q.answer || []).map(a => cleanAns((q.options && q.options[a]) || '')).sort().join(' | ');
    qGroups.get(nq).push({
      exam: eKey,
      num: q.number,
      q: q.question,
      ans: q.answer,
      ansRaw: (q.answer || []).map(a => `${a}:${(q.options && q.options[a]) || ''}`).join(' | '),
      ansCore
    });
  });
});

let realCount = 0;
for (const [nq, list] of qGroups.entries()) {
  // Check if two answers are genuinely different (not prefix/substring of each other)
  const cores = [...new Set(list.map(x => x.ansCore))];
  if (cores.length <= 1) continue;
  // Filter out minor typo diffs like "pian" vs "plan"
  const firstWords = new Set(cores.map(c => c.split(' ').slice(0, 2).join(' ')));
  if (cores.length === 2 && (cores[0].includes(cores[1]) || cores[1].includes(cores[0]))) continue;
  if (cores.every(c => c.length > 20) && firstWords.size === 1) continue;

  realCount++;
  console.log(`\n[REAL CONFLICT #${realCount}] Q: ${list[0].q}`);
  list.forEach(x => {
    console.log(`   - ${x.exam} Q${x.num}: [${x.ans.join(',')}] -> ${x.ansRaw}`);
  });
}
console.log(`\nTổng xung đột thực sự: ${realCount}`);
