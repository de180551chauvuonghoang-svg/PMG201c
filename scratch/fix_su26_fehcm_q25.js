const fs = require('fs');
const vm = require('vm');

const feJsPath = 'js/fe_questions.js';
const indexHtmlPath = 'index.html';

const ctx = {};
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(feJs + '\nthis.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const arr = ctx.FE_QUESTIONS_TEXT['PMG201c_SU26_FEHCM_7269'];
if (!arr) throw new Error('Missing PMG201c_SU26_FEHCM_7269');
const q25 = arr.find(q => q.number === 25);
if (!q25) throw new Error('Missing Q25 in PMG201c_SU26_FEHCM_7269');

q25.answer = ['B'];
q25.explanation =
  '✅ Đáp án chuẩn PMBOK là [B] False (ảnh gốc HAWK ghi nhầm A).\n' +
  '• Giải thích: Khi thời gian hoặc nguồn lực không chắc chắn ("uncertain"), phải dùng Three-Point Estimating (ước lượng 3 điểm), KHÔNG phải Bottom-up estimating (dùng khi đã có chi tiết & cần độ chính xác). Đồng bộ với FE FA2023 1189 & SP2025 RE 3866.';

const startMarker = '"PMG201c_SU26_FEHCM_7269": [';
const startIdx = feJs.indexOf(startMarker);
if (startIdx === -1) throw new Error('Cannot find PMG201c_SU26_FEHCM_7269');
const arrStart = startIdx + startMarker.length - 1;
let depth = 0, inStr = false, esc = false, endIdx = -1;
for (let i = arrStart; i < feJs.length; i++) {
  const ch = feJs[i];
  if (esc) { esc = false; continue; }
  if (ch === '\\') { esc = true; continue; }
  if (ch === '"') { inStr = !inStr; continue; }
  if (!inStr) {
    if (ch === '[') depth++;
    else if (ch === ']') { depth--; if (depth === 0) { endIdx = i + 1; break; } }
  }
}
if (endIdx === -1) throw new Error('Unclosed array');

const updatedFeJs = feJs.slice(0, arrStart) + JSON.stringify(arr, null, 4) + feJs.slice(endIdx);
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
indexHtml = indexHtml.replace(/js\/fe_questions\.js\?v=[0-9.]+/g, 'js/fe_questions.js?v=9.2');
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

console.log('Fixed PMG201c_SU26_FEHCM_7269 Q25 -> [B] False!');
