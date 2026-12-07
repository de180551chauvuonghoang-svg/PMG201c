const fs = require('fs');
let feCode = fs.readFileSync('js/fe_questions.js', 'utf8');
eval(feCode.replace('const FE_QUESTIONS_TEXT =', 'global.FE_QUESTIONS_TEXT ='));
let dataCode = fs.readFileSync('js/data.js', 'utf8');
eval(dataCode.replace('const APP_DATA =', 'global.APP_DATA ='));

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
  return (s || '')
    .toLowerCase()
    .replace(/^true or false[:,]?\s*/i, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getTrickTip(qText, isTrue) {
  const ql = qText.toLowerCase();
  if (ql.includes('earned value integrates')) {
    return isTrue
      ? '✅ Mẹo: Earned Value kết hợp đủ bộ 3 "Scope – Schedule – Budget" (không có Quality) ➔ TRUE.'
      : '❌ Từ khóa bẫy "quality": Earned Value chỉ kết hợp Scope, Schedule, Budget; hễ thấy chữ "quality" chen vào ➔ FALSE.';
  }
  if (ql.includes('product quality focuses on')) {
    return isTrue
      ? '✅ Cặp song sinh: Product quality = Goods and services (sản phẩm/dịch vụ) ➔ TRUE.'
      : '❌ Cặp song sinh bị tráo: Product quality mà ghi "processes" là sai (đó là Project quality) ➔ FALSE.';
  }
  if (ql.includes('project quality focuses on')) {
    return isTrue
      ? '✅ Cặp song sinh: Project quality = Processes (quy trình quản lý dự án) ➔ TRUE.'
      : '❌ Cặp song sinh bị tráo: Project quality mà ghi "goods and services" là sai (đó là Product quality) ➔ FALSE.';
  }
  if (ql.includes('quality assurance') && ql.includes('processes needed')) {
    return '✅ QA (Quality Assurance) = đảm bảo tuân thủ quy trình (processes) ➔ TRUE.';
  }
  if (ql.includes('quality control') && ql.includes('processes needed')) {
    return '❌ Bẫy đảo QA/QC: QC không phải "ensure employs all processes" (đó là QA) ➔ FALSE.';
  }
  if (ql.includes('quality control') && ql.includes('eliminate causes')) {
    return '✅ QC (Quality Control) = kiểm tra & loại bỏ nguyên nhân gây lỗi (eliminate causes) ➔ TRUE.';
  }
  if (ql.includes('quality assurance') && ql.includes('eliminate causes')) {
    return '❌ Bẫy đảo QA/QC: "eliminate causes of unsatisfactory" là việc của QC, không phải QA ➔ FALSE.';
  }
  if (ql.includes('quality assurance') && ql.includes('test plan')) {
    return '❌ Bẫy QA/QC: Lập test plan & test case là việc của Quality Control (QC), không phải QA ➔ FALSE.';
  }
  if (ql.includes('quality control') && ql.includes('test plan')) {
    return '✅ QC (Quality Control) phối hợp lập test plan & test case để ngăn lỗi tới tay khách hàng ➔ TRUE.';
  }
  if (ql.includes('process improvement plan')) {
    return isTrue
      ? '✅ Process Improvement Plan nhằm "increase their value" (tăng giá trị quy trình) ➔ TRUE.'
      : '❌ Từ khóa bẫy "reduce their value": Kế hoạch cải tiến phải tăng giá trị, không phải giảm ➔ FALSE.';
  }
  if (ql.includes('stakeholder expectations management')) {
    return isTrue
      ? '✅ Project Manager là người chịu trách nhiệm quản lý kỳ vọng stakeholder ➔ TRUE.'
      : '❌ Đầu câu bẫy "Project Sponsor is responsible...": Quản lý kỳ vọng stakeholder là việc của PM, không phải Sponsor ➔ FALSE.';
  }
  if (ql.includes('authority means')) {
    return '✅ Authority (Thẩm quyền) = quyền dùng nguồn lực, ra quyết định và phê duyệt ➔ TRUE.';
  }
  if (ql.includes('influence means')) {
    return '❌ Đầu câu bẫy "Influence means...": Quyền ra quyết định/phê duyệt là Authority, không phải Influence ➔ FALSE.';
  }
  if (ql.includes('forward pass')) {
    return isTrue
      ? '✅ Forward Pass xác định tổng thời lượng dự án (total duration) ➔ TRUE.'
      : '❌ Bẫy Forward/Backward: Forward Pass không tìm critical path & float (đó là Backward Pass) ➔ FALSE.';
  }
  if (ql.includes('backward pass')) {
    return isTrue
      ? '✅ Backward Pass xác định đường găng (critical path) & độ trễ cho phép (float) ➔ TRUE.'
      : '❌ Bẫy Forward/Backward: Backward Pass không dùng để tính total duration ➔ FALSE.';
  }
  if (ql.includes('fast tracking') && ql.includes('crashing')) {
    return isTrue
      ? '✅ Crashing tốn thêm tiền (pay more), Fast Tracking làm song song nên ít tốn tiền hơn ➔ TRUE.'
      : '❌ Bẫy đảo Crashing/Fast Tracking: Câu này gán "pay more" cho Fast Tracking ➔ FALSE.';
  }
  if (ql.includes('fast tracking')) {
    return isTrue
      ? '✅ Fast Tracking = làm song song các công việc tuần tự (overlapping / in parallel) ➔ TRUE.'
      : '❌ Bẫy Fast Tracking: Không phải thêm người (Crashing) và cũng không phải làm lại việc đã hoàn thành ➔ FALSE.';
  }
  if (ql.includes('crashing')) {
    return '✅ Crashing = thêm nguồn lực (labor, overtime) để rút ngắn thời gian ➔ TRUE.';
  }
  if (ql.includes('cost baseline')) {
    return isTrue
      ? '✅ Cost Baseline = Activity Cost Estimates + Contingency Reserves ➔ TRUE.'
      : '❌ Bẫy thiếu Contingency Reserves: Cost Baseline không chỉ bằng tổng Activity Cost Estimates ➔ FALSE.';
  }
  if (ql.includes('project budget')) {
    return isTrue
      ? '✅ Project Budget = Cost Baseline + Management Reserve ➔ TRUE.'
      : '❌ Từ khóa đỏ "only": Project Budget không chỉ bằng Cost Baseline (thiếu Management Reserve) ➔ FALSE.';
  }
  if (ql.includes('resources only refers')) {
    return '❌ Từ khóa đỏ "only": Resources gồm cả con người, tiền bạc, vật tư, thiết bị ➔ FALSE.';
  }
  if (ql.includes('not only people')) {
    return '✅ Resources bao gồm con người, tiền bạc, vật tư, thiết bị ➔ TRUE.';
  }
  if (ql.includes('just by the project manager') || ql.includes('himself/herself') || ql.includes('by project managers only')) {
    return '❌ Từ khóa đỏ "just / himself / only": WBS và Quản lý chất lượng là việc của cả team, không chỉ riêng PM ➔ FALSE.';
  }
  if (ql.includes('always a bad thing') || ql.includes('always be the functional') || ql.includes('never assigned') || ql.includes('one-time process')) {
    return '❌ Từ khóa tuyệt đối ("always / never / one-time") ➔ FALSE.';
  }
  if (ql.includes('undefined start and finish')) {
    return '❌ Từ khóa bẫy "undefined": Dự án phải có điểm bắt đầu và kết thúc XÁC ĐỊNH (defined) ➔ FALSE.';
  }
  if (ql.includes('definitely')) {
    return '❌ Từ khóa tuyệt đối "definitely": Transfer risk chỉ chuyển trách nhiệm chứ không chắc chắn triệt tiêu hay sinh rủi ro thứ cấp ➔ FALSE.';
  }
  if (ql.includes('positive risk')) {
    return isTrue
      ? '✅ Positive risk = Opportunity (cơ hội); Negative risk = Threat (mối đe dọa) ➔ TRUE.'
      : '❌ Bẫy đảo ngược khái niệm Positive/Negative risk ➔ FALSE.';
  }
  if (ql.includes('bottom-up estimating')) {
    return isTrue
      ? '✅ Bottom-up dùng khi cần độ chính xác cao và có đủ chi tiết ➔ TRUE.'
      : '❌ Bẫy Top-down/Bottom-up: Khi thông số chưa chắc chắn (uncertain) phải dùng Top-down, không phải Bottom-up ➔ FALSE.';
  }
  if (ql.includes('top-down estimating')) {
    return isTrue
      ? '✅ Top-down dùng khi thông số còn bất định (uncertain) ➔ TRUE.'
      : '❌ Bẫy Top-down/Bottom-up: Khi cần độ chính xác và đủ chi tiết phải dùng Bottom-up ➔ FALSE.';
  }
  if (ql.includes('performance reporting')) {
    return isTrue
      ? '✅ Performance reporting thông báo cách các nguồn lực đang được sử dụng ➔ TRUE.'
      : '❌ Bẫy: Performance reporting không chỉ báo cáo "good achievements weekly/monthly" ➔ FALSE.';
  }
  return isTrue
    ? '✅ Kiến thức chuẩn PMBOK: Câu phát biểu đúng bản chất quản lý dự án ➔ TRUE.'
    : '❌ Phát biểu sai bản chất / bẫy khái niệm PMBOK ➔ FALSE.';
}

const tfMap = new Map();
EXAMS.forEach(eKey => {
  const qs = global.FE_QUESTIONS_TEXT[eKey] || [];
  const examMeta = global.APP_DATA.feExams.find(e => e.id === eKey);
  qs.forEach(q => {
    const opts = Object.values(q.options || {}).map(v => v.toLowerCase().trim());
    const isTF = opts.length === 2 && opts.some(v => v.startsWith('true')) && opts.some(v => v.startsWith('false'));
    if (!isTF) return;

    const nq = norm(q.question);
    const ansKey = (q.answer || [])[0];
    const ansVal = (q.options && q.options[ansKey]) || '';
    const isTrue = ansVal.toLowerCase().startsWith('true');

    if (!tfMap.has(nq)) {
      const imgFile = examMeta && examMeta.questions && examMeta.questions[q.number - 1];
      const imgPath = imgFile ? `${eKey}/${imgFile}` : '';
      tfMap.set(nq, {
        q,
        isTrue,
        sourceExam: eKey,
        sourceIndex: q.number,
        imagePath: imgPath,
        count: 0,
        exams: new Set()
      });
    }
    const item = tfMap.get(nq);
    if (!item.exams.has(eKey)) {
      item.exams.add(eKey);
      item.count++;
    }
  });
});

// Sort by frequency descending, then TRUE/FALSE
const sorted = Array.from(tfMap.values()).sort((a, b) => b.count - a.count || (a.isTrue === b.isTrue ? 0 : a.isTrue ? -1 : 1));

const tfQuestions = sorted.map((item, idx) => {
  const orig = item.q;
  const trick = getTrickTip(orig.question, item.isTrue);
  const ansLabel = item.isTrue ? 'TRUE' : 'FALSE';
  const examDisplay = item.sourceExam.replace('PMG201c_', '').replace('PMG201_', '').replace(/_/g, ' ');
  return {
    number: idx + 1,
    type: 'single',
    instruction: `(Choose 1 answer)`,
    question: orig.question,
    options: orig.options,
    answer: orig.answer,
    explanation: `📊 [Tần suất: ${item.count}/22 đề] • Đáp án: ${ansLabel}\n${trick}\n• Nguồn ảnh: ${examDisplay} (Câu ${item.sourceIndex})`,
    imagePath: item.imagePath,
    sourceExam: item.sourceExam,
    sourceIndex: item.sourceIndex
  };
});

global.FE_QUESTIONS_TEXT['PMG201c_ALL_TRUE_FALSE'] = tfQuestions;

const headerEnd = feCode.indexOf('const FE_QUESTIONS_TEXT =');
const newFeContent = feCode.slice(0, headerEnd) +
  'const FE_QUESTIONS_TEXT = ' +
  JSON.stringify(global.FE_QUESTIONS_TEXT, null, 2) +
  ';\n';
fs.writeFileSync('js/fe_questions.js', newFeContent, 'utf8');
console.log(`Updated js/fe_questions.js with PMG201c_ALL_TRUE_FALSE (${tfQuestions.length} questions).`);

// Update js/data.js
if (!dataCode.includes('"PMG201c_ALL_TRUE_FALSE"')) {
  const targetMarker = '    {\n      "id": "PMG201c_FA26_FE_228696",';
  const targetMarkerCRLF = '    {\r\n      "id": "PMG201c_FA26_FE_228696",';
  const qFiles = tfQuestions.map(q => `        "${q.imagePath}"`).join(',\n');
  const newEntry = `    {
      "id": "PMG201c_ALL_TRUE_FALSE",
      "title": "✅ ĐỀ TRUE/FALSE: Toàn Bộ ${tfQuestions.length} Câu Đúng/Sai",
      "folder": "FE",
      "totalQuestions": ${tfQuestions.length},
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
  console.log('Added PMG201c_ALL_TRUE_FALSE to js/data.js.');
}
