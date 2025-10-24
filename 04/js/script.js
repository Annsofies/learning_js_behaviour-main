"use strict";

// gange istedet for +
const getNumber1Field = document.getElementById("number1");
const getNumber2Field = document.getElementById("number2");
const resultMultiplicationField = document.getElementById(
  "resultMultiplication"
);
const multiplicationBtn = document.getElementById("multiplicationBtn");

multiplicationBtn.addEventListener("click", () => {
  const number1 = Number(getNumber1Field.value);
  const number2 = Number(getNumber2Field.value);
  const result = number1 * number2;
  resultMultiplicationField.value = result;
});

// dividere istedet for -
const getNumber3Field = document.getElementById("number3");
const getNumber4Field = document.getElementById("number4");
const resultDividedField = document.getElementById("resultDivided");
const dividedBtn = document.getElementById("dividedBtn");

dividedBtn.addEventListener("click", () => {
  const number3 = Number(getNumber3Field.value);
  const number4 = Number(getNumber4Field.value);
  const result = number3 / number4;
  resultDividedField.value = result;
});
