const symbols = Object.entries(window.TURF_EVENTS)
  .map(([key, event]) => ({ key, ...event }));
const reels = Array.from(document.querySelectorAll(".rij"));
const slotMachine = document.querySelector(".rijen");
const syncStatus = document.querySelector("#sync-status");
const databaseUrl = window.SYNC_DATABASE_URL.trim().replace(/\/+$/, "");
let spinning = false;

function randomSymbol() {
  return symbols[Math.floor(Math.random() * symbols.length)];
}

function getMiddleSymbols() {
  if (Math.random() < 1 / 3) {
    const matchingSymbol = randomSymbol();
    return reels.map(() => matchingSymbol);
  }

  const firstSymbol = randomSymbol();
  const secondSymbol = randomSymbol();
  const thirdSymbolOptions = firstSymbol.src === secondSymbol.src
    ? symbols.filter((symbol) => symbol.src !== firstSymbol.src)
    : symbols;

  return [
    firstSymbol,
    secondSymbol,
    thirdSymbolOptions[Math.floor(Math.random() * thirdSymbolOptions.length)]
  ];
}

function setSymbol(shape, symbol) {
  shape.src = symbol.src;
  shape.alt = symbol.name;
}

function createCell(symbol, isMiddle = false) {
  const cell = document.createElement("div");
  cell.className = isMiddle ? "symbool symbool--midden" : "symbool";
  const shape = document.createElement("img");
  shape.className = "shape";
  setSymbol(shape, symbol);
  cell.appendChild(shape);
  return cell;
}

async function publishWin(symbol) {
  if (!databaseUrl) {
    syncStatus.textContent = `Winst: ${symbol.name}. Vul de Firebase database-URL in bij sync-config.js om te synchroniseren.`;
    return;
  }

  syncStatus.textContent = `Winst: ${symbol.name}. Eventscherm bijwerken...`;
  try {
    const response = await fetch(`${databaseUrl}/slotmachine/latest.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventKey: symbol.key, rolledAt: Date.now() })
    });
    if (!response.ok) {
      throw new Error(`Firebase antwoordde met status ${response.status}`);
    }
    syncStatus.textContent = `Winst: ${symbol.name}. Het eventscherm is bijgewerkt.`;
  } catch (error) {
    console.error("De winst kon niet naar Firebase worden verstuurd.", error);
    syncStatus.textContent = `Winst: ${symbol.name}, maar synchroniseren is mislukt. Controleer de Firebase-verbinding.`;
  }
}

const initialSymbol = symbols[0];
reels.forEach((reel) => {
  const middleShape = reel.querySelector(".symbool--midden .shape");
  setSymbol(middleShape, initialSymbol);
});

function spinReels() {
  if (spinning) return;

  spinning = true;
  const middleSymbols = getMiddleSymbols();
  reels.forEach((reel, index) => {
    const track = reel.querySelector(".symbol-track");
    const finalSymbols = [randomSymbol(), middleSymbols[index], randomSymbol()];
    const rollingSymbols = [
      ...finalSymbols,
      ...Array.from({ length: 9 }, () => randomSymbol())
    ];
    const spinDuration = 9000 + index * 1000;

    track.replaceChildren(
      ...rollingSymbols.map((symbol, symbolIndex) => createCell(symbol, symbolIndex === 1))
    );
    track.style.setProperty("--spin-duration", `${spinDuration}ms`);
    reel.classList.add("rolling");

    window.setTimeout(() => {
      track.replaceChildren(
        ...finalSymbols.map((symbol, symbolIndex) => createCell(symbol, symbolIndex === 1))
      );
      reel.classList.remove("rolling");
      track.style.removeProperty("--spin-duration");
      if (index === reels.length - 1) {
        spinning = false;
        if (middleSymbols.every((symbol) => symbol.key === middleSymbols[0].key)) {
          publishWin(middleSymbols[0]);
        }
      }
    }, spinDuration);
  });
}

slotMachine.addEventListener("click", spinReels);

document.addEventListener("keydown", (event) => {
  if (event.code !== "Space" || event.repeat) return;
  event.preventDefault();
  spinReels();
});