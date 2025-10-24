"use strict";

// const getWordElem = document.getElementById("word");

// getWordElem.addEventListener("click", function() {
//     this.classList.add("bounce");
//     setTimeout(()=>this.classList.remove("bounce"),600);
// });

// const getWordElem = document.getElementById("word");

// getWordElem.addEventListener("click", function() {
//     this.classList.add("shake");
//     setTimeout(()=>this.classList.remove("shake"),400);
// });

// const getWordElem = document.getElementById("word");

// getWordElem.addEventListener("click", function() {
//     this.classList.add("spin");
//     setTimeout(()=>this.classList.remove("spin"),600);
// });

// const getWordElem = document.getElementById("word");

// getWordElem.addEventListener("click", function () {
//   this.classList.add("spin");
//   setTimeout(() => this.classList.remove("spin"), 1000);
// });

//---------------------------------------------------------------------------------------------------------------
// classlist er css
// settimeout forsinker animationer
// Opgaven: lav 2 andre animationer, se 3w schools (css animationer) //

//mulighed 1
const getWordElem = document.getElementById("word");

getWordElem.addEventListener("click", function () {
  this.classList.add("pulse");
  setTimeout(() => this.classList.remove("pulse"), 600);
});

// mulighed 2
const getWordElem = document.getElementById("word");

getWordElem.addEventListener("click", function () {
  this.classList.add("flip");
  setTimeout(() => this.classList.remove("flip"), 800);
});
