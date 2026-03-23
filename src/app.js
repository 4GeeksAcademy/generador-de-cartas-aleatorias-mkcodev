import "./style.css";

const palos = ["♦", "♥", "♠", "♣"];
const numeros = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

function generarCarta() {
  const cartaEl = document.querySelector(".poker-card");

  const idxNumero = Math.floor(Math.random() * numeros.length);
  const idxPalo = Math.floor(Math.random() * palos.length);

  const num = numeros[idxNumero];
  const palo = palos[idxPalo];

  cartaEl.className = "poker-card";

  if (palo == "♦" || palo == "♥") {
    cartaEl.classList.add("rojo");
  } else {
    cartaEl.classList.add("negro");
  }

  document.querySelectorAll(".card-number").forEach(el => {
    el.textContent = num;
  });

  document.querySelectorAll(".card-suit").forEach(el => {
    el.textContent = palo;
  });

  document.querySelector(".card-suit-big").textContent = palo;
}

generarCarta();

document.querySelector(".poker-card").addEventListener("click", () => {
  location.reload();
});
