const fs = require('fs');
const vm = require('vm');

const dataJsPath = 'js/data.js';
const feJsPath = 'js/fe_questions.js';
const indexHtmlPath = 'index.html';

const ctx = {};
const dataJs = fs.readFileSync(dataJsPath, 'utf8');
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(dataJs + '\n' + feJs + '\nthis.APP_DATA = APP_DATA; this.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const additions = [
  {
    exam: 'PMG201c_FA2024_FE_3127',
    num: 21,
    explanation: '📐 [CPM - Forward Pass]: Forward Pass đi xuôi để tính TỔNG THỜI GIAN dự án (total duration) → TRUE.\n• Nguồn đề gốc: FA2024 FE 3127 (Câu 21)'
  },
  {
    exam: 'PMG201c_SP2025_FE_3814',
    num: 22,
    explanation: '📐 [CPM - Forward Pass BẪY]: Forward Pass KHÔNG tính critical path & available float (đó là việc của Backward Pass) → FALSE.\n• Nguồn đề gốc: SP2025 FE 3814 (Câu 22)'
  },
  {
    exam: 'PMG201c_RESP24_1862',
    num: 50,
    explanation: '📐 [CPM - Backward Pass]: Backward Pass đi ngược để xác định critical path & available float (độ trễ cho phép) → TRUE.\n• Nguồn đề gốc: RESP24 1862 (Câu 50)'
  },
  {
    exam: 'PMG201c_FESP24_1814',
    num: 10,
    explanation: '📐 [CPM - Backward Pass BẪY]: Backward Pass KHÔNG dùng để tính tổng thời gian dự án (đó là việc của Forward Pass) → FALSE.\n• Nguồn đề gốc: FESP24 1814 (Câu 10)'
  },
  {
    exam: 'PMG201c_SU2024_1_2527',
    num: 21,
    explanation: '📐 [CPM - Forward + Backward Pass]: Chạy cả Forward & Backward Pass sẽ cho biết (1) Tổng thời gian dự án (total duration) và (2) Đường găng (critical path).\n• Nguồn đề gốc: SU2024 1 2527 (Câu 21)'
  },
  {
    exam: 'PMG201c_SU2024_2_2575',
    num: 20,
    explanation: '📐 [CPM - Critical Path = Float 0]: Đường găng (critical path) gồm các công việc có float = 0 → TRUE.\n• Nguồn đề gốc: SU2024 2 2575 (Câu 20)'
  },
  {
    exam: 'PMG201c_RESP24_1862',
    num: 28,
    explanation: '📐 [CPM - Critical Path BẪY]: Đường găng là đường DÀI NHẤT (longest path) và KHÔNG được trễ (float = 0), không phải shortest path → FALSE.\n• Nguồn đề gốc: RESP24 1862 (Câu 28)'
  },
  {
    exam: 'PMG201c_FE_FA2023_1189',
    num: 27,
    explanation: '📐 [Ước Lượng - Analogous]: Lấy dự án cũ (20,000h) rồi cộng/trừ phạm vi (+10,000h - 5,000h = 25,000h × $27.5/h = $687,500) là Analogous estimating (so sánh tương tự có điều chỉnh).\n• Nguồn đề gốc: FE FA2023 1189 (Câu 27)'
  },
  {
    exam: 'PMG201c_FE_SU2023_646',
    num: 39,
    explanation: '📐 [Ước Lượng - Parametric ($50/sq ft)]: Rủi ro khi dùng lại mô hình tham số cũ ở thành phố khác/thời điểm khác là dữ liệu chi phí lịch sử có thể không còn phù hợp (no longer applicable).\n• Nguồn đề gốc: FE SU2023 646 (Câu 39)'
  }
];

const calcExam = ctx.APP_DATA.feExams.find(e => e.id === 'PMG201c_ALL_CALC');
const calcText = ctx.FE_QUESTIONS_TEXT['PMG201c_ALL_CALC'];
if (!calcExam || !calcText) throw new Error('Missing PMG201c_ALL_CALC');
if (calcText.length !== 33) throw new Error(`Expected 33 items in ALL_CALC, got ${calcText.length}`);

const newRelPaths = [];
const newTextEntries = [];

additions.forEach((item, idx) => {
  const srcExam = ctx.APP_DATA.feExams.find(e => e.id === item.exam);
  const srcQ = (ctx.FE_QUESTIONS_TEXT[item.exam] || []).find(q => q.number === item.num);
  if (!srcExam || !srcQ) throw new Error(`Missing source ${item.exam} Q${item.num}`);
  const imgFile = srcExam.questions[item.num - 1];
  const relPath = `${item.exam}/${imgFile}`;
  if (!fs.existsSync(`FE/${relPath}`)) throw new Error(`Missing image FE/${relPath}`);

  newRelPaths.push(relPath);
  newTextEntries.push({
    number: 34 + idx,
    type: srcQ.type || 'single',
    instruction: srcQ.instruction || '(Choose 1 answer)',
    question: srcQ.question,
    options: srcQ.options,
    answer: srcQ.answer,
    explanation: item.explanation,
    imagePath: relPath,
    sourceExam: item.exam,
    sourceIndex: item.num
  });
});

const updatedQuestionsList = [...calcExam.questions, ...newRelPaths];
const updatedDataJs = dataJs.replace(
  /("id":\s*"PMG201c_ALL_CALC"[\s\S]*?"title":\s*")[^"]*("[\s\S]*?"totalQuestions":\s*)33([\s\S]*?"questions":\s*)\[[\s\S]*?\]/,
  (_, p1, p2, p3) =>
    `${p1}🔢 ĐỀ TÍNH TOÁN: Toàn Bộ 42 Câu Tính & Công Thức${p2}42${p3}${JSON.stringify(updatedQuestionsList, null, 8).replace(/^/gm, '      ').trim()}`
);
if (updatedDataJs === dataJs) throw new Error('Failed to update js/data.js');
fs.writeFileSync(dataJsPath, updatedDataJs, 'utf8');

calcText.push(...newTextEntries);
const serializedCalc = JSON.stringify(calcText, null, 4);
const updatedFeJs = feJs.replace(
  /("PMG201c_ALL_CALC":\s*)\[[\s\S]*?\](\s*,\s*\n\s*"PMG201c_FA26_RE_MOCK_1")/,
  (_, p1, p2) => `${p1}${serializedCalc}${p2}`
);
if (updatedFeJs === feJs) throw new Error('Failed to update js/fe_questions.js');
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
indexHtml = indexHtml.replace(/\?v=8\.2/g, '?v=8.3');
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

console.log('Updated PMG201c_ALL_CALC from 33 -> 42 questions!');
