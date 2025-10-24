"use strict";

const getZoomBtn = document.getElementById("zoomBtn");
const getWordElem = document.getElementById("word");

// funktion refere til click, som reffereer til getzoombtn
// getZoomBtn.addEventListener("click", function () {
//   if (this.textContent == "Zoom ind") {
//     getWordElem.style.fontSize = "6rem";
//     this.textContent = "Zoom ud";
//   } else {
//     getWordElem.style.fontSize = "3.0rem";
//     this.textContent = "Zoom ind";
//   }
// });

getZoomBtn.addEventListener("click", function () {
  if (this.textContent == "Zoom ind") {
    getWordElem.style.fontSize = "15rem";
    this.textContent = "Zoom ud";
  } else {
    getWordElem.style.fontSize = "2.0rem";
    this.textContent = "Zoom ind";
  }
});

// opgaven
// ændre på farven på fonten på knappen
// ændre på font size
// ændre på font family / med føder
// skal gøres i js

// 2. Når du klikker på “Zoom ind”, skal JavaScript ændre:
// - font-size (f.eks. til 5rem)
// - font-family (vælg selv en passende skrifttype)
// - color (vælg selv en farve)
// 3. Når du klikker på “Zoom ud”, skal teksten ændres tilbage til standardstørrelse, -skrift og -farve.
