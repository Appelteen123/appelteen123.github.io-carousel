 const symbols = [
   { name: "Stargate", src: "image/stargate.png" },
   { name: "Pop-up store", src: "image/popupstore.png" },
   { name: "Film", src: "image/movie.png" },
   { name: "Microbiome restaurant", src: "image/microbiomerestaurant.png" },
   { name: "Lemniscate", src: "image/lemniscate.png" },
   { name: "Drinks", src: "image/drinkscn.png" }
    ];
    const reels = Array.from(document.querySelectorAll(".rij"));
    const slotMachine = document.querySelector(".rijen");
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

    const initialSymbol = symbols[0];
    reels.forEach((reel) => {
      const middleShape = reel.querySelector(".symbool--midden .shape");
      setSymbol(middleShape, initialSymbol);
    });

    function spinReels() {
      if (spinning) return;

      spinning = true;
      document.body.classList.add("is-spinning");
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
            document.body.classList.remove("is-spinning");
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