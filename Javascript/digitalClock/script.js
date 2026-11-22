function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let period = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  hours = String(hours).padStart(2, "0");
  minutes = String(minutes).padStart(2, "0");
  seconds = String(seconds).padStart(2, "0");

  document.getElementById("clock").textContent =
    `${hours}:${minutes}:${seconds}`;

  document.getElementById("period").textContent = period;

  const options = {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  };

  document.getElementById("date").textContent = now.toLocaleDateString(
    "en-IN",
    options,
  );

  let greeting = "";

  if (now.getHours() < 12) {
    greeting = "GOOD MORNING";
  } else if (now.getHours() < 17) {
    greeting = "GOOD AFTERNOON";
  } else {
    greeting = "GOOD EVENING";
  }

  document.getElementById("greeting").textContent = greeting;
}
updateClock();

setInterval(updateClock, 1000);
