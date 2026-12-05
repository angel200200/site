const tabs = document.querySelectorAll(".tab");
const idLabel = document.getElementById("idLabel");
const idInput = document.getElementById("idInput");
const birthRow = document.getElementById("birthRow");
const birthInput = document.getElementById("birthInput");
const captchaInput = document.getElementById("captchaInput");
const captchaCode = document.getElementById("captchaCode");
const refreshCaptcha = document.getElementById("refreshCaptcha");
const queryForm = document.getElementById("queryForm");
const errorMsg = document.getElementById("errorMsg");
const resultBox = document.getElementById("resultBox");

let currentType = "personal";

// 1. 個人 / 法人分頁切換
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    currentType = tab.dataset.type;

    if (currentType === "personal") {
      idLabel.textContent = "身分證字號：";
      idInput.placeholder = "請輸入身分證字號";
      birthRow.style.display = "grid";
    } else {
      idLabel.textContent = "統一編號：";
      idInput.placeholder = "請輸入8碼統一編號";
      birthRow.style.display = "none";
    }
    errorMsg.textContent = "";
    resultBox.classList.add("hidden");
  });
});

// 2. 產生隨機驗證碼
function generateCaptcha() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  captchaCode.textContent = code;
}
refreshCaptcha.addEventListener("click", generateCaptcha);

// 3. 表單驗證與前端模擬結果（不傳送任何外部資料）
queryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  errorMsg.textContent = "";
  resultBox.classList.add("hidden");

  const idVal = idInput.value.trim().toUpperCase();
  const birthVal = birthInput.value.trim();
  const capVal = captchaInput.value.trim().toUpperCase();

  if (currentType === "personal" && !/^[A-Z][12]\d{8}$/.test(idVal)) {
    errorMsg.textContent = "請輸入正確格式的身分證字號（1碼英文字母＋9碼數字）。";
    return;
  }
  if (currentType === "company" && !/^\d{8}$/.test(idVal)) {
    errorMsg.textContent = "請輸入8碼數字統一編號。";
    return;
  }
  if (currentType === "personal" && !/^\d{7}$/.test(birthVal)) {
    errorMsg.textContent = "請輸入7碼民國出生年月日（例如 0780702）。";
    return;
  }
  if (capVal !== captchaCode.textContent) {
    errorMsg.textContent = "驗證碼輸入錯誤，請重新輸入。";
    generateCaptcha();
    return;
  }

  resultBox.innerHTML = `
    <strong>【前端互動模擬結果】</strong><br />
    已通過格式檢核（未傳送任何個資至外部伺服器）。<br />
    防詐辨識重點：真實政府服務網網域應為 <code>.gov.tw</code> 結尾，且不會透過簡訊或 Email 附帶短網址催繳罰鍰。
  `;
  resultBox.classList.remove("hidden");
});
