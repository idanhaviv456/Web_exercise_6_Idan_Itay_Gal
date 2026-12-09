// לחישוב הגיל
const currentYear = 2026;

function getAge(singer) {
  return currentYear - singer.year;
}

// יצירת כרטיס לזמר
function createCard(singer, container) {
  const article = document.createElement("article");
  article.classList.add("card");

  const title = document.createElement("h2");
  title.textContent = singer.name;

  const info = document.createElement("p");
  info.classList.add("info");
  const type = singer.gentar === "female" ? "זמרת" : "זמר";
  info.textContent = `${type} | שנת לידה: ${singer.year} | גיל: ${getAge(singer)}`;

  const bio = document.createElement("p");
  bio.textContent = singer.descripsion;

  const img = document.createElement("img");
  img.src = singer.pic;
  img.alt = singer.name;

  article.appendChild(title);
  article.appendChild(info);
  article.appendChild(bio);
  article.appendChild(img);

  container.appendChild(article);
}

// הצגת רשימת זמרים
function renderCards(list, label) {
  const container = document.getElementById("cards");

  container.replaceChildren();

  const resultTitle = document.getElementById("resultTitle");
  resultTitle.textContent = `${label} (${list.length})`;

  list.forEach((singer) => {
    createCard(singer, container);
  });
}

// צביעת הכפתור שנבחר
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

btnAll.addEventListener("click", () => {
  setActive(btnAll);
  renderCards(singers, "כל הזמרים והזמרות");
});

btnFemale.addEventListener("click", () => {
  setActive(btnFemale);
  const females = singers.filter((s) => s.gentar === "female");
  renderCards(females, "זמרות");
});

btnMale.addEventListener("click", () => {
  setActive(btnMale);
  const males = singers.filter((s) => s.gentar === "male");
  renderCards(males, "זמרים");
});

btnUnder30.addEventListener("click", () => {
  setActive(btnUnder30);
  const young = singers.filter((s) => getAge(s) < 30);
  renderCards(young, "מתחת לגיל 30");
});

btnMaleOver30.addEventListener("click", () => {
  setActive(btnMaleOver30);
  const result = singers.filter((s) => s.gentar === "male" && getAge(s) > 30);
  renderCards(result, "זמרים מעל גיל 30");
});

btnFemaleOver28.addEventListener("click", () => {
  setActive(btnFemaleOver28);
  const result = singers.filter((s) => s.gentar === "female" && getAge(s) > 28);
  renderCards(result, "זמרות מעל גיל 28");
});

// בהתחלה מציגים את כולם
setActive(btnAll);
renderCards(singers, "כל הזמרים והזמרות");
