// השנה הנוכחית, לחישוב הגיל
const currentYear = new Date().getFullYear();

// מחזירה את הגיל של זמר: השנה הנוכחית פחות שנת הלידה
function getAge(singer) {
  return currentYear - singer.year;
}

// ===== חלק 2 =====

// פונקציה 1: יוצרת כרטיס של זמר אחד ומוסיפה אותו למכיל
function createCard(singer, container) {
  // א. אלמנט article
  const article = document.createElement("article");
  article.classList.add("card");

  // ב. כותרת h2 עם שם הזמר
  const title = document.createElement("h2");
  title.textContent = singer.name;

  // שורת פרטים: זמר/זמרת, שנת לידה וגיל
  const info = document.createElement("p");
  info.classList.add("info");
  const type = singer.gentar === "female" ? "זמרת" : "זמר";
  info.textContent = `${type} | שנת לידה: ${singer.year} | גיל: ${getAge(singer)}`;

  // ג. פסקה עם תיאור קורות החיים
  const bio = document.createElement("p");
  bio.textContent = singer.descripsion;

  // ד. תמונה: המקור מהמערך, alt עם שם הזמר, גודל 200X200
  const img = document.createElement("img");
  img.src = singer.pic;
  img.alt = singer.name;
  img.width = 200;
  img.height = 200;

  article.appendChild(title);
  article.appendChild(info);
  article.appendChild(bio);
  article.appendChild(img);

  // ה. הוספת ה-article שנוצר למכיל
  container.appendChild(article);
}

// פונקציה 2: מציגה רשימת זמרים בתוך ה-section
function renderCards(list, label) {
  // א. קבלת האלמנט מה-HTML
  const container = document.getElementById("cards");

  // ב. ניקוי התוכן הקיים
  container.replaceChildren();

  const resultTitle = document.getElementById("resultTitle");
  resultTitle.textContent = `${label} (${list.length})`;

  // ג. מעבר על כל הזמרים ויצירת כרטיס לכל אחד
  list.forEach((singer) => {
    createCard(singer, container);
  });
}

// ===== חלק 3: כפתורי הסינון =====

// סימון הכפתור שנבחר
const filterButtons = document.querySelectorAll("#filters button");

function setActive(button) {
  filterButtons.forEach((b) => b.classList.remove("active"));
  button.classList.add("active");
}

const btnAll = document.getElementById("btnAll");
const btnFemale = document.getElementById("btnFemale");
const btnMale = document.getElementById("btnMale");
const btnUnder30 = document.getElementById("btnUnder30");
const btnMaleOver30 = document.getElementById("btnMaleOver30");
const btnFemaleOver28 = document.getElementById("btnFemaleOver28");

// א. כל הזמרים: ללא סינון
btnAll.addEventListener("click", () => {
  setActive(btnAll);
  renderCards(singers, "כל הזמרים והזמרות");
});

// ב. זמרות: gender = female
btnFemale.addEventListener("click", () => {
  setActive(btnFemale);
  const females = singers.filter((s) => s.gentar === "female");
  renderCards(females, "זמרות");
});

// ג. זמרים: gender = male
btnMale.addEventListener("click", () => {
  setActive(btnMale);
  const males = singers.filter((s) => s.gentar === "male");
  renderCards(males, "זמרים");
});

// ד. מתחת לגיל 30: סינון לפי גיל בלבד
btnUnder30.addEventListener("click", () => {
  setActive(btnUnder30);
  const young = singers.filter((s) => getAge(s) < 30);
  renderCards(young, "מתחת לגיל 30");
});

// ה. סינון כפול: זמרים מעל גיל 30
btnMaleOver30.addEventListener("click", () => {
  setActive(btnMaleOver30);
  const result = singers.filter((s) => s.gentar === "male" && getAge(s) > 30);
  renderCards(result, "זמרים מעל גיל 30");
});

// ו. סינון כפול: זמרות מעל גיל 28
btnFemaleOver28.addEventListener("click", () => {
  setActive(btnFemaleOver28);
  const result = singers.filter((s) => s.gentar === "female" && getAge(s) > 28);
  renderCards(result, "זמרות מעל גיל 28");
});

// תצוגה ראשונית כשהדף נטען
setActive(btnAll);
renderCards(singers, "כל הזמרים והזמרות");
