// "use strict";

// const changeImgBtn = document.getElementById("changeImage");
// const getImage = document.getElementById("imagePlaceholder");

// // function reffere til yderfunktionen addEvent... som reagere på click
// // this referere til click
// changeImgBtn.addEventListener("click", function () {
//   if (this.textContent == "Before") {
//     getImage.src = "img/before.png";
//     this.textContent = "After";
//   } else {
//     getImage.src = "img/after.png";
//     this.textContent = "Before";
//   }
// });

// dobbelt == virker som en rigtig = tegn

/// OPGAVEN: lav om på teksen + nye billeder ///

"use strict";

const changeImgBtn = document.getElementById("changeImage");
const getImage = document.getElementById("imagePlaceholder");

changeImgBtn.addEventListener("click", function () {
  if (this.textContent == "Big Dog") {
    getImage.src = "img/bigdog.png";
    this.textContent = "Little Dog";
  } else {
    getImage.src = "img/littledog.png";
    this.textContent = "Big Dog";
  }
});
