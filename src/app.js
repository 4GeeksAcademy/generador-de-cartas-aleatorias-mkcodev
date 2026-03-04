import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

const carta = document.querySelector(".poker-card");
const palos = ["♦", "♥", "♠", "♣"];
const numeros = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

const numerosRandom = Math.floor(Math.random() * numeros.length);
const palosRandom = Math.floor(Math.random() * palos.length);

const numero = numeros[numerosRandom];
const palo = palos[palosRandom];

if (palo == "♦" || palo == "♥") {
  carta.classList.add("rojo");
} else {
  carta.classList.add("negro");
}

const cardNumbers = document.querySelectorAll(".card-number");
const cardSuits = document.querySelectorAll(".card-suit");

for (let i = 0; i < cardNumbers.length; i++) {
  cardNumbers[i].textContent = numero;
}

for (let i = 0; i < cardSuits.length; i++) {
  cardSuits[i].textContent = palo;
}

document.querySelector(".card-suit-big").textContent = palo;

console.log("Carta: " + numero + " de " + palo);
