const pageBody = document.body;
let pointerFrame = 0;
let burstTimeout = 0;

document.addEventListener("pointermove", (event) => {
  if (pageBody.classList.contains("is-spinning") || pointerFrame) return;
  const pointerX = (event.clientX / window.innerWidth) * 100;
  const pointerY = (event.clientY / window.innerHeight) * 100;

  pointerFrame = window.requestAnimationFrame(() => {
    pageBody.style.setProperty("--pointer-x", `${pointerX}%`);
    pageBody.style.setProperty("--pointer-y", `${pointerY}%`);
    pageBody.style.setProperty("--gradient-x", `${100 - pointerX}%`);
    pageBody.style.setProperty("--gradient-y", `${100 - pointerY}%`);
    pointerFrame = 0;
  });
}, { passive: true });

document.addEventListener("keydown", (event) => {
  if (event.code !== "Space" || event.repeat) return;

  pageBody.classList.remove("background-burst");
  window.clearTimeout(burstTimeout);
  window.requestAnimationFrame(() => pageBody.classList.add("background-burst"));
  burstTimeout = window.setTimeout(() => {
    pageBody.classList.remove("background-burst");
  }, 900);
});
