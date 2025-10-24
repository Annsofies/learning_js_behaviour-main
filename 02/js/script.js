"use strict";

const nightColorBtn = document.getElementById("nightColorBtn");
const lightColorBtn = document.getElementById("lightColorBtn");
const body = document.body;

nightColorBtn.addEventListener("click", () => {
  body.style = "background: #121212";
});

lightColorBtn.addEventListener("click", () => {
  body.style = "background: #FFFFFF";
});

// OPGAVEN: min ekstra knap //
barbieColorBtn.addEventListener("click", () => {
  body.style = "background: #ff84bdff";
});

//lær om funktioner - tekst
function greetings() {
  console.log("hej med dig");
}

greetings();

//lær om funktioner - lægge to tal sammen
function addNumbers(tal1, tal2) {
  const sum = tal1 + tal2;
  return sum;
}

const result = addNumbers(1.4, 4.9);
console.log(result);
