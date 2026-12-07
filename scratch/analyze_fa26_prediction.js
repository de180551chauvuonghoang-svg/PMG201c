const fs = require('fs');
const code = fs.readFileSync('js/fe_questions.js', 'utf8');
eval(code.replace('const FE_QUESTIONS_TEXT =', 'global.FE_QUESTIONS_TEXT ='));

const EXAMS = [
  { key: 'PMG201c_FE_SU2023_646', label: 'SU23_FE', year: 2023, term: 'SU' },
  { key: 'PMG201_TE2_SU2023_676', label: 'SU23_TE2', year: 2023, term: 'SU' },
  { key: 'PMG201c_FE_FA2023_1189', label: 'FA23_FE', year: 2023, term: 'FA' },
  { key: 'PMG201c_FESP24_1814', label: 'SP24_FE', year: 2024, term: 'SP' },
  { key: 'PMG201c_RESP24_1862', label: 'SP24_RE', year: 2024, term: 'SP' },
  { key: 'PMG201c_SU2024_1_2527', label: 'SU24_FE1', year: 2024, term: 'SU' },
  { key: 'PMG201c_SU2024_2_2575', label: 'SU24_FE2', year: 2024, term: 'SU' },
  { key: 'PMG201c_FA2024_FE_3127', label: 'FA24_FE', year: 2024, term: 'FA' },
  { key: 'PMG201c_FA2024_RE_3167', label: 'FA24_RE', year: 2024, term: 'FA' },
  { key: 'PMG201c_SP2025_FE_3814', label: 'SP25_FE', year: 2025, term: 'SP' },
  { key: 'PMG201c_SP2025_C2FE_3821', label: 'SP25_C2FE', year: 2025, term: 'SP' },
  { key: 'PMG201c_SP2025_RE_3866', label: 'SP25_RE', year: 2025, term: 'SP' },
  { key: 'PMG201c_SU25_FE_4759', label: 'SU25_FE', year: 2025, term: 'SU' },
  { key: 'PMG201c_SU25_RE_4834', label: 'SU25_RE', year: 2025, term: 'SU' },
  { key: 'PMG201c_FA25_FE_5632', label: 'FA25_FE1', year: 2025, term: 'FA' },
  { key: 'PMG201c_FA25_FE_7526', label: 'FA25_FE2', year: 2025, term: 'FA' },
  { key: 'PMG201c_FA25_RE_5711', label: 'FA25_RE', year: 2025, term: 'FA' },
  { key: 'PMG201c_SP26_FE_6358', label: 'SP26_FE', year: 2026, term: 'SP' },
  { key: 'PMG201c_SP26_RE_6506', label: 'SP26_RE', year: 2026, term: 'SP' },
  { key: 'PMG201c_SU26_FE_7251', label: 'SU26_FE', year: 2026, term: 'SU' },
  { key: 'PMG201c_SU26_FEHCM_7269', label: 'SU26_HCM', year: 2026, term: 'SU' },
  { key: 'PMG201c_SU26_RE_7305', label: 'SU26_RE', year: 2026, term: 'SU' },
];

function norm(s) {
  return (s || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokens(s) {
  return new Set(norm(s).split(' ').filter(w => w.length > 2));
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

// Build clusters of identical/near-identical questions
const clusters = [];

EXAMS.forEach((exam, eIdx) => {
  const qs = global.FE_QUESTIONS_TEXT[exam.key] || [];
  qs.forEach(q => {
    const nq = norm(q.question);
    const tq = tokens(q.question);
    let matched = null;
    for (const c of clusters) {
      if (c.normQ === nq) {
        matched = c;
        break;
      }
      // Near match check (high Jaccard >= 0.85 and similar length)
      if (Math.abs(c.normQ.length - nq.length) < 25 && jaccard(c.tokens, tq) >= 0.88) {
        matched = c;
        break;
      }
    }
    if (!matched) {
      matched = {
        id: clusters.length + 1,
        normQ: nq,
        tokens: tq,
        sampleQ: q.question,
        options: q.options,
        answer: q.answer,
        occurrences: []
      };
      clusters.push(matched);
    }
    matched.occurrences.push({
      examKey: exam.key,
      label: exam.label,
      year: exam.year,
      term: exam.term,
      num: q.number,
      answer: q.answer,
      question: q.question,
      options: q.options
    });
  });
});

// Check bank reuse rate for 2026 exams
console.log('=== 1. TỔNG QUAN NGÂN HÀNG CÂU HỎI ===');
console.log(`Tổng số đề FE/RE thực tế: ${EXAMS.length} đề (${EXAMS.length * 50} lượt câu hỏi)`);
console.log(`Tổng số câu hỏi độc lập (unique clusters): ${clusters.length} câu`);

console.log('\n=== 2. TỶ LỆ TRÙNG LẶP ĐỀ MỚI (2026) SO VỚI CÁC KỲ TRƯỚC ===');
const exams2026 = EXAMS.filter(e => e.year === 2026);
exams2026.forEach(e26 => {
  const qs = global.FE_QUESTIONS_TEXT[e26.key];
  let seenBefore2026 = 0;
  let seenIn2025 = 0;
  let seenAnyEarlier = 0;
  const e26Idx = EXAMS.findIndex(x => x.key === e26.key);
  qs.forEach(q => {
    const nq = norm(q.question);
    const tq = tokens(q.question);
    const c = clusters.find(cl => cl.normQ === nq || (Math.abs(cl.normQ.length - nq.length) < 25 && jaccard(cl.tokens, tq) >= 0.88));
    const earlier = c.occurrences.filter(o => EXAMS.findIndex(x => x.key === o.examKey) < e26Idx);
    if (earlier.length > 0) seenAnyEarlier++;
    if (earlier.some(o => o.year < 2026)) seenBefore2026++;
    if (earlier.some(o => o.year === 2025)) seenIn2025++;
  });
  console.log(`${e26.label}: ${seenAnyEarlier}/50 câu (${seenAnyEarlier*2}%) đã xuất hiện ở đề trước | ${seenIn2025}/50 câu có mặt ở năm 2025`);
});

// Score each cluster for FA26 probability
clusters.forEach(c => {
  const uniqueExams = new Set(c.occurrences.map(o => o.label));
  c.totalCount = uniqueExams.size;
  c.count2026 = new Set(c.occurrences.filter(o => o.year === 2026).map(o => o.label)).size;
  c.count2025 = new Set(c.occurrences.filter(o => o.year === 2025).map(o => o.label)).size;
  c.countFall = new Set(c.occurrences.filter(o => o.term === 'FA').map(o => o.label)).size;
  c.lastYear = Math.max(...c.occurrences.map(o => o.year));
  // Weighted score: total appearances + 1.5*2026 + 1.0*2025 + 0.8*Fall
  c.score = c.totalCount + c.count2026 * 1.5 + c.count2025 * 1.0 + c.countFall * 0.8;
});

clusters.sort((a, b) => b.score - a.score || b.totalCount - a.totalCount);

console.log('\n=== 3. TOP 60 CÂU HỎI CÓ XÁC SUẤT RA LẠI CAO NHẤT CHO FA26 ===');
clusters.slice(0, 60).forEach((c, i) => {
  const latest = c.occurrences[c.occurrences.length - 1];
  const ansText = (latest.answer || []).map(k => `${k}: ${(latest.options && latest.options[k]) || ''}`).join(' | ');
  const examsList = [...new Set(c.occurrences.map(o => o.label))].join(', ');
  console.log(`${i + 1}. [Tổng: ${c.totalCount}/22 | 2026: ${c.count2026}/5 | 2025: ${c.count2025}/8 | Fall: ${c.countFall}/6]`);
  console.log(`   Q: ${latest.question}`);
  console.log(`   A: ${ansText}`);
  console.log(`   Đề: ${examsList}`);
});
