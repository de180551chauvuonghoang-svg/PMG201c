const fs = require('fs');
let feCode = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(feCode + '; return FE_QUESTIONS_TEXT;');
const db = fn();
let dataCode = fs.readFileSync('js/data.js', 'utf8');
eval(dataCode.replace('const APP_DATA =', 'global.APP_DATA ='));

const CALC_LIST = [
  // Phần 1: Bảng trạng thái EVM
  { exam: 'PMG201c_FA26_FE_228696', num: 49, tip: '📐 [EVM Hàng rào - PV]: Cuối ngày 3, theo kế hoạch xong 3 cạnh × $1,000 = $3,000.' },
  { exam: 'PMG201c_SP26_FE_6358', num: 4, tip: '📐 [EVM Hàng rào - BAC]: Tổng ngân sách 4 cạnh × $1,000 = $4,000.' },
  { exam: 'PMG201c_SU25_FE_4759', num: 49, tip: '📐 [EVM Hàng rào Bảng A - CV]: EV = (1 + 1 + 0.5 + 0.75)×1000 = $3,250; AC = 1000+900+600+600 = $3,100 ➔ CV = EV - AC = +$150.' },
  { exam: 'PMG201c_FESP24_1814', num: 35, tip: '📐 [EVM Hàng rào Bảng A - SV]: EV = $3,250; PV = $3,000 ➔ SV = EV - PV = +$250.' },
  { exam: 'PMG201c_FA25_FE_5632', num: 49, tip: '📐 [EVM Hàng rào Bảng B (Cạnh 4 chưa làm) - CV]: EV = (1+1+0.5+0)×1000 = $2,500; AC = 1000+1200+600 = $2,800 ➔ CV = 2500 - 2800 = -$300.' },
  { exam: 'PMG201c_SU26_FE_7251', num: 49, tip: '📐 [EVM Hàng rào Bảng B (Cạnh 4 chưa làm) - SV]: EV = $2,500; PV = $3,000 ➔ SV = 2500 - 3000 = -$500.' },
  { exam: 'PMG201c_SP26_RE_6506', num: 49, tip: '📐 [EVM 5 pha 10/31 - AC]: Cộng cột Actual Cost = $2,100 + $2,900 + $2,750 = $7,750.' },
  { exam: 'PMG201_TE2_SU2023_676', num: 38, tip: '📐 [EVM 5 pha 10/31 - PV]: Cộng Planned Value các pha đến hạn 10/31 = $9,000.' },
  { exam: 'PMG201c_SU26_RE_7305', num: 49, tip: '📐 [EVM 5 pha 10/31 - PV]: Cộng Planned Value các pha đến hạn 10/31 = $8,000.' },

  // Phần 2: Công thức & Ý nghĩa EVM
  { exam: 'PMG201c_FA26_FE_228696', num: 21, tip: '📐 [Công thức EVM]: SPI = EV / PV.' },
  { exam: 'PMG201c_SU26_FE_7251', num: 50, tip: '📐 [Công thức EVM]: CPI = EV / AC.' },
  { exam: 'PMG201c_FA25_RE_5711', num: 50, tip: '📐 [Công thức EVM]: SV = EV - PV.' },
  { exam: 'PMG201c_SU26_RE_7305', num: 50, tip: '📐 [Công thức EVM]: CV = EV - AC.' },
  { exam: 'PMG201c_SP26_FE_6358', num: 37, tip: '📐 [Công thức EVM]: ETC (Ước tính chi phí còn lại) = EAC - AC.' },
  { exam: 'PMG201c_FA26_FE_228696', num: 7, tip: '📐 [Ý nghĩa SPI]: SPI > 1 ➔ ahead of schedule (Nhanh hơn tiến độ).' },
  { exam: 'PMG201_TE2_SU2023_676', num: 33, tip: '📐 [Ý nghĩa SPI]: SPI < 1 ➔ behind schedule (Chậm tiến độ).' },
  { exam: 'PMG201c_FE_FA2023_1189', num: 50, tip: '📐 [Ý nghĩa CPI]: CPI > 1 ➔ under budget (Tiết kiệm / dưới ngân sách).' },
  { exam: 'PMG201c_SU26_RE_7305', num: 26, tip: '📐 [Ý nghĩa CPI]: CPI < 1 ➔ over budget (Vượt ngân sách).' },

  // Phần 3: PERT
  { exam: 'PMG201c_FA26_FE_228696', num: 13, tip: '📐 [Công thức PERT]: Ce = (Co + 4*Cm + Cp) / 6 (luôn nhân 4 với Most Likely).' },
  { exam: 'PMG201c_SU26_RE_7305', num: 48, tip: '📐 [Công thức PERT]: Te = (Tp + 4*Tm + To) / 6.' },
  { exam: 'PMG201c_SP26_FE_6358', num: 30, tip: '📐 [Tính PERT Chi phí]: (8,000 + 4×14,000 + 26,000) / 6 = 90,000 / 6 = 15,000 USD.' },
  { exam: 'PMG201c_SP26_RE_6506', num: 48, tip: '📐 [Tính PERT Thời gian]: (4 + 4×7 + 22) / 6 = 54 / 6 = 9? Khoan, kiểm tra ảnh: 4 + 28 + 22 = 54/6 = 9 hoặc 22/11 ngày!' },

  // Phần 4: Kênh giao tiếp
  { exam: 'PMG201c_SU26_RE_7305', num: 39, tip: '📐 [Kênh giao tiếp]: N = 8 người ➔ 8 × 7 / 2 = 28 kênh.' },
  { exam: 'PMG201c_SP26_RE_6506', num: 37, tip: '📐 [Kênh giao tiếp]: Thêm 1 người ➔ N = 9 người ➔ 9 × 8 / 2 = 36 kênh.' },
  { exam: 'PMG201c_FA26_FE_228696', num: 24, tip: '📐 [Kênh giao tiếp - INCREASED]: Hỏi số kênh TĂNG THÊM ➔ 36 - 28 = 8 kênh.' },

  // Phần 5: Critical Path & CPM
  { exam: 'PMG201c_FA2024_FE_3127', num: 20, tip: '📐 [Critical Path]: Đường dài nhất Start ➔ E(7) ➔ B(4) ➔ D(3) ➔ End = 14 ngày.' },
  { exam: 'PMG201c_FA26_FE_228696', num: 35, tip: '📐 [CPM]: Tính LF và LS dùng Backward pass (duyệt lùi).' },
  { exam: 'PMG201c_SP26_RE_6506', num: 15, tip: '📐 [CPM - EF]: Early Finish = Early Start + Duration.' },
  { exam: 'PMG201c_FA25_FE_5632', num: 16, tip: '📐 [CPM - LS]: Late Start = Late Finish - Duration.' },
  { exam: 'PMG201c_SU26_RE_7305', num: 17, tip: '📐 [CPM - ES 1 nhánh]: Lấy Early Finish của công việc liền trước.' },
  { exam: 'PMG201c_SP26_FE_6358', num: 19, tip: '📐 [CPM - ES nhiều nhánh]: Lấy MAX (latest early finish) của các công việc liền trước.' },
  { exam: 'PMG201c_SU26_FE_7251', num: 15, tip: '📐 [CPM - LF 1 nhánh]: Lấy Late Start của công việc liền sau.' },
  { exam: 'PMG201c_SP2025_C2FE_3821', num: 19, tip: '📐 [CPM - LF nhiều nhánh]: Lấy MIN (earliest late start) của các công việc liền sau.' }
];

const calcQs = CALC_LIST.map((item, idx) => {
  const orig = (db[item.exam] || []).find(q => q.number === item.num);
  if (!orig) throw new Error(`Missing ${item.exam} Q${item.num}`);
  const examMeta = global.APP_DATA.feExams.find(e => e.id === item.exam);
  const imgFile = examMeta && examMeta.questions && examMeta.questions[item.num - 1];
  const imgPath = imgFile ? `${item.exam}/${imgFile}` : '';
  if (!fs.existsSync('FE/' + imgPath)) throw new Error(`Missing image FE/${imgPath}`);

  // Clean tip for SP26_RE Q48 if needed
  let tip = item.tip;
  if (item.exam === 'PMG201c_SP26_RE_6506' && item.num === 48) {
    tip = '📐 [Tính PERT Thời gian]: Te = (To + 4×Tm + Tp) / 6 (xem số cụ thể trên ảnh chụp).';
  }
  const examDisplay = item.exam.replace('PMG201c_', '').replace('PMG201_', '').replace(/_/g, ' ');
  return {
    number: idx + 1,
    type: orig.type || 'single',
    instruction: orig.instruction || '(Choose 1 answer)',
    question: orig.question,
    options: orig.options,
    answer: orig.answer,
    explanation: `${tip}\n• Nguồn đề gốc: ${examDisplay} (Câu ${item.num})`,
    imagePath: imgPath,
    sourceExam: item.exam,
    sourceIndex: item.num
  };
});

db['PMG201c_ALL_CALC'] = calcQs;

const headerEnd = feCode.indexOf('const FE_QUESTIONS_TEXT =');
const footerStart = feCode.indexOf('\nfunction getFEQuestionText');
const newFeContent = feCode.slice(0, headerEnd) +
  'const FE_QUESTIONS_TEXT = ' +
  JSON.stringify(db, null, 2) +
  ';\n' +
  feCode.slice(footerStart);
fs.writeFileSync('js/fe_questions.js', newFeContent, 'utf8');

if (!dataCode.includes('"PMG201c_ALL_CALC"')) {
  const targetMarker = '    {\n      "id": "PMG201c_FA26_FE_228696",';
  const targetMarkerCRLF = '    {\r\n      "id": "PMG201c_FA26_FE_228696",';
  const qFiles = calcQs.map(q => `        "${q.imagePath}"`).join(',\n');
  const newEntry = `    {
      "id": "PMG201c_ALL_CALC",
      "title": "🔢 ĐỀ TÍNH TOÁN: Toàn Bộ ${calcQs.length} Câu Tính & Công Thức",
      "folder": "FE",
      "totalQuestions": ${calcQs.length},
      "questions": [
${qFiles}
      ]
    },\n`;
  if (dataCode.includes(targetMarker)) {
    dataCode = dataCode.replace(targetMarker, newEntry + targetMarker);
  } else if (dataCode.includes(targetMarkerCRLF)) {
    dataCode = dataCode.replace(targetMarkerCRLF, newEntry.replace(/\n/g, '\r\n') + targetMarkerCRLF);
  } else {
    throw new Error('Could not find insertion point in js/data.js');
  }
  fs.writeFileSync('js/data.js', dataCode, 'utf8');
}

console.log(`Built PMG201c_ALL_CALC with ${calcQs.length} calculation questions.`);
