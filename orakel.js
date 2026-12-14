const vibes = [
  { key: "discover", emoji: "🔍", text: "Ontdekken bij" },
  { key: "eat-drink", emoji: "🍔", text: "Eet of drink iets bij" },
  { key: "music", emoji: "🎧", text: "Luister naar muziek bij" },
  { key: "game", emoji: "🎮", text: "Speel een game bij" },
  { key: "meet-people", emoji: "🤝", text: "Ontmoet mensen bij" }
];

const stops = [
  { key: "hotel-nassau", emoji: "🏨", text: "Hotel Nassau" },
  { key: "grote-markt", emoji: "🏙️", text: "Grote Markt" },
  { key: "de-rooi-pannen", emoji: "🍽️", text: "De Rooi Pannen" },
  { key: "pier-15", emoji: "🛹", text: "Pier 15" },
  { key: "grote-kerk", emoji: "⛪", text: "Grote Kerk" },
  { key: "bruine-pij", emoji: "🍺", text: "Cafe de Bruine Pij" }
];

const unavailableStopsByVibe = {
  music: ["grote-kerk", "grote-markt"],
  game: ["de-rooi-pannen", "grote-kerk", "grote-markt", "pier-15"]
};

let isSpinning = false;

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function getAllowedStops(vibe) {
  const unavailableStops = unavailableStopsByVibe[vibe.key] || [];
  return stops.filter((stop) => !unavailableStops.includes(stop.key));
}

function showVibe(vibe) {
  document.querySelector("#emoji1").textContent = vibe.emoji;
  document.querySelector("#text1").textContent = vibe.text;
}

function showStop(stop) {
  document.querySelector("#emoji2").textContent = stop.emoji;
  document.querySelector("#text2").textContent = stop.text;
}

function spin() {
  if (isSpinning) return;
  isSpinning = true;
  document.body.classList.add("is-spinning");

  const box1 = document.querySelector("#box1");
  const box2 = document.querySelector("#box2");
  const finalVibe = randomItem(vibes);
  const allowedStops = getAllowedStops(finalVibe);
  const finalStop = randomItem(allowedStops);
  box1.classList.add("spinning");
  box2.classList.add("spinning");

  const interval1 = window.setInterval(() => {
    const vibe = randomItem(vibes);
    showVibe(vibe);
    showStop(randomItem(getAllowedStops(vibe)));
  }, 80);

  window.setTimeout(() => {
    window.clearInterval(interval1);
    showVibe(finalVibe);
    showStop(randomItem(allowedStops));
    box1.classList.remove("spinning");

    const interval2 = window.setInterval(() => {
      showStop(randomItem(allowedStops));
    }, 80);

    window.setTimeout(() => {
      window.clearInterval(interval2);
      showStop(finalStop);
      box2.classList.remove("spinning");
      isSpinning = false;
      document.body.classList.remove("is-spinning");
    }, 800);
  }, 1500);
}

document.querySelector(".orakel-rollen").addEventListener("click", spin);

document.addEventListener("keydown", (event) => {
  if (event.code !== "Space" || event.repeat) return;
  event.preventDefault();
  spin();
});
