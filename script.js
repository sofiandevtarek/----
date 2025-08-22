let counter = 0;

// Elements
const counterEl = document.querySelector(".counter");
const increment = document.querySelector(".increment");
const dincrement = document.querySelector(".dincrement");
const repeat = document.querySelector(".repeat");
// =============

counterEl.innerText = counter;

// increment
increment.addEventListener("click", () => {
  counter++;
  counterEl.innerText = counter;
});

// dincrement
dincrement.addEventListener("click", () => {
  counter--;
  if (counter < 0) {
    counter = 0;
  }
  counterEl.innerText = counter;
});

// repeat
repeat.addEventListener("click", () => {
  counter = 0;
  counterEl.innerText = counter;
});
