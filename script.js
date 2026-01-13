const moodButtons = document.querySelectorAll(".mood-select button");
const selectedMoodText = document.getElementById("selectedMood");
const diaryText = document.getElementById("diaryText");
const saveBtn = document.getElementById("saveBtn");
const diaryList = document.getElementById("diaryList");

let selectedMood = "";
let editingIndex = null; // 新增：追蹤目前正在編輯哪一筆

let diaries = JSON.parse(localStorage.getItem("hamsterDiary")) || [];

moodButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    selectedMood = btn.dataset.mood;
    selectedMoodText.textContent = "今日心情：" + btn.textContent;
  });
});

saveBtn.addEventListener("click", () => {
  if (!selectedMood || diaryText.value.trim() === "") {
    alert("請選擇心情並輸入內容 🐹");
    return;
  }

  if (editingIndex !== null) {
    // --- 編輯邏輯 ---
    diaries[editingIndex].mood = selectedMood;
    diaries[editingIndex].text = diaryText.value;
    // (選擇性) 如果你想更新時間，可以把這行打開：
    // diaries[editingIndex].date = new Date().toLocaleString();
    editingIndex = null; 
    saveBtn.innerHTML = "🐹 儲存日記"; // 恢復按鈕文字
  } else {
    // --- 新增邏輯 ---
    const diary = {
      mood: selectedMood,
      text: diaryText.value,
      date: new Date().toLocaleString()
    };
    diaries.unshift(diary);
  }

  localStorage.setItem("hamsterDiary", JSON.stringify(diaries));

  // 重置輸入框
  diaryText.value = "";
  selectedMoodText.textContent = "今日心情：尚未選擇";
  selectedMood = "";

  renderDiaries();
});

function renderDiaries() {
  diaryList.innerHTML = "";
  diaries.forEach((d, index) => {
    const div = document.createElement("div");
    div.className = "diary";
    // 加入 onclick="editDiary(${index})" 讓整條記錄可以點擊
    div.innerHTML = `
      <div onclick="editDiary(${index})" style="cursor: pointer; flex-grow: 1;">
        <div class="date">${d.date}</div>
        <p><strong>${d.mood}</strong> ${d.text}</p>
      </div>
      <span class="delete" onclick="deleteDiary(${index})">✖</span>
    `;
    diaryList.appendChild(div);
  });
}

// 新增：編輯功能
window.editDiary = function(index) {
  const d = diaries[index];
  selectedMood = d.mood;
  selectedMoodText.textContent = "正在編輯：" + d.mood;
  diaryText.value = d.text;
  editingIndex = index;
  
  saveBtn.innerHTML = "🐹 更新日記內容"; // 提醒使用者正在編輯
  diaryText.focus(); // 自動跳到輸入框
};

function deleteDiary(index) {
  // 防止刪除時觸發編輯
  event.stopPropagation(); 
  
  if(confirm("確定要刪除這則心情嗎？")) {
    diaries.splice(index, 1);
    localStorage.setItem("hamsterDiary", JSON.stringify(diaries));
    renderDiaries();
  }
}

renderDiaries();