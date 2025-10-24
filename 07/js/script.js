"use strict";

// const getWordElem = document.getElementById("word");

// getWordElem.addEventListener("click", function() {
//     this.innerHTML = "<strong>BILKA!</strong>"
// });

// const getWordElem = document.getElementById("word");

// getWordElem.addEventListener("click", function() {

//     if (this.textContent == "Hvem ka"){
//         this.innerHTML = "<strong>BILKA!</strong>";
//     }
//     else {
//         this.innerHTML = "Hvem ka";
//      }
// });

// const getWordElem = document.getElementById("word");

// getWordElem.addEventListener("click", function () {
//   if (this.textContent == "Det ta'r kun 5 minutter") {
//     this.innerHTML = "<strong>og så er du i Netto.</strong>";
//   } else {
//     this.innerHTML = "Det ta'r kun 5 minutter";
//   }
// });

/// OPGAVEN: find et slogan for netto - istedet for 5 min + lav et ord mere underneden - nike

// Netto
const nettoElem = document.getElementById("netto");
nettoElem.addEventListener("click", function () {
  if (this.textContent.trim() === "Livet er dyrt") {
    this.textContent = "Gå i Netto";
  } else {
    this.textContent = "Livet er dyrt";
  }
});

// NIKE
const nikeElem = document.getElementById("nike");
nikeElem.addEventListener("click", function () {
  if (this.textContent.trim() === "NIKE") {
    this.textContent = "Just Do It";
  } else {
    this.textContent = "NIKE";
  }
});
