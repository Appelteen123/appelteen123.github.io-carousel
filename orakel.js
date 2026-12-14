const vibes = [
  { emoji: "🔍", text: "Ontdekken bij" },
  { emoji: "🍔", text: "Eet of drink iets bij" },
  { emoji: "🎧", text: "Luister naar muziek bij" },
  { emoji: "🎮", text: "Speel een game bij" },
  { emoji: "🤝", text: "Ontmoet mensen bij" }
];

const stops = [
  { emoji: "🏨", text: "Hotel Nassau" },
  { emoji: "🏙️", text: "Grote Markt" },
  { emoji: "🍽️", text: "De Rooi Pannen" },
  { emoji: "🛹", text: "Pier 15" },
  { emoji: "⛪", text: "Grote Kerk" }
];

let isSpinning = false;

function spin() {
  if (isSpinning) return;
  isSpinning = true;

  const box1 = document.querySelector("#box1");
  const box2 = document.querySelector("#box2");
  box1.classList.add("spinning");
  box2.classList.add("spinning");

  const interval1 = window.setInterval(() => {
    const result = vibes[Math.floor(Math.random() * vibes.length)];
    document.querySelector("#emoji1").textContent = result.emoji;
    document.querySelector("#text1").textContent = result.text;
  }, 80);

  const interval2 = window.setInterval(() => {
    const result = stops[Math.floor(Math.random() * stops.length)];
    document.querySelector("#emoji2").textContent = result.emoji;
    document.querySelector("#text2").textContent = result.text;
  }, 80);

  window.setTimeout(() => {
    window.clearInterval(interval1);
    box1.classList.remove("spinning");
  }, 1500);

  window.setTimeout(() => {
    window.clearInterval(interval2);
    box2.classList.remove("spinning");
    isSpinning = false;
  }, 2300);
}

document.querySelector(".orakel-rollen").addEventListener("click", spin);

document.addEventListener("keydown", (event) => {
  if (event.code !== "Space" || event.repeat) return;
  event.preventDefault();
  spin();
});
