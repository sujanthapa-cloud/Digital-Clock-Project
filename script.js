const timeElement = document.getElementById("time");
const periodElement = document.getElementById("period");
const dateElement = document.getElementById("date");
const greetingElement = document.getElementById("greeting");
const timezoneElement = document.getElementById("timezone");
const formatButton = document.getElementById("formatBtn");
const themeButton = document.getElementById("themeBtn");

let is24Hour = false;

function updateClock() {
  const now = new Date();

  const timeOptions = {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !is24Hour
  };

  const timeParts = new Intl.DateTimeFormat(undefined, timeOptions).formatToParts(now);
  const getPart = (type) => timeParts.find(part => part.type === type)?.value || "";

  timeElement.textContent = is24Hour
    ? `${getPart("hour")}:${getPart("minute")}:${getPart("second")}`
    : `${getPart("hour")}:${getPart("minute")}:${getPart("second")}`;
  periodElement.textContent = is24Hour ? "" : getPart("dayPeriod");

  dateElement.textContent = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(now);

  const hour = now.getHours();
  greetingElement.textContent =
    hour < 12 ? "Good morning" :
    hour < 18 ? "Good afternoon" : "Good evening";

  timezoneElement.textContent =
    `Local time · ${Intl.DateTimeFormat().resolvedOptions().timeZone}`;
}

formatButton.addEventListener("click", () => {
  is24Hour = !is24Hour;
  formatButton.textContent = is24Hour ? "12-hour format" : "24-hour format";
  updateClock();
});

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  themeButton.textContent = isLight ? "Dark theme" : "Light theme";
});

updateClock();
setInterval(updateClock, 1000);
