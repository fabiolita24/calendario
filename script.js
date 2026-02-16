const calendar = document.getElementById("calendar");
const modal = document.getElementById("modal");
const dateText = document.getElementById("dateText");
const saveBtn = document.getElementById("save");
const closeBtn = document.getElementById("close");
const monthTitle = document.getElementById("monthTitle");

const today = new Date();
const year = today.getFullYear();
const month = today.getMonth();

const monthNames = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

monthTitle.textContent = `💘 ${monthNames[month]} ${year} 💘`;

const daysInMonth = new Date(year, month + 1, 0).getDate();
let selectedDay = null;

for (let day = 1; day <= daysInMonth; day++) {

  const dayDiv = document.createElement("div");
  dayDiv.className = "day";
  dayDiv.innerHTML = `<strong>${day}</strong>`;

  const key = `${year}-${month}-${day}`;
  const saved = localStorage.getItem(key);

  if (saved) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "❤️";
    dayDiv.appendChild(heart);
  }

  dayDiv.addEventListener("click", () => {
    selectedDay = day;
    dateText.value = saved || "";
    modal.style.display = "block";
  });

  calendar.appendChild(dayDiv);
}

saveBtn.addEventListener("click", () => {
  if (selectedDay !== null) {
    const key = `${year}-${month}-${selectedDay}`;
    localStorage.setItem(key, dateText.value);
    modal.style.display = "none";
    location.reload();
  }
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});
