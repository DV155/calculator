const display = document.getElementById("result");
let displayValue = ""; 

// Numbers
document.getElementById("btn-1").addEventListener("click", chooseOne);
document.getElementById("btn-2").addEventListener("click", chooseTwo);
document.getElementById("btn-3").addEventListener("click", chooseThree);
document.getElementById("btn-4").addEventListener("click", chooseFour);
document.getElementById("btn-5").addEventListener("click", chooseFive);
document.getElementById("btn-6").addEventListener("click", chooseSix);
document.getElementById("btn-7").addEventListener("click", chooseSeven);
document.getElementById("btn-8").addEventListener("click", chooseEight);
document.getElementById("btn-9").addEventListener("click", chooseNine);
document.getElementById("btn-0").addEventListener("click", () => {
  displayValue += "0";
  updateDisplay();
});

// Operators
document.getElementById("btn-plus").addEventListener("click", choosePlus);
document.getElementById("btn-divide").addEventListener("click", chooseDivide);
document.getElementById("btn-multiply").addEventListener("click", chooseMultiply);
document.getElementById("btn-clear").addEventListener("click", chooseClearButton);
document.getElementById("btn-equals").addEventListener("click", chooseEquals);

function updateDisplay() {
  display.textContent = displayValue || "0";
}

function chooseOne() {
  displayValue += "1";
  updateDisplay();
}

function chooseTwo() {
  displayValue += "2";
  updateDisplay();
}

function chooseThree() {
  displayValue += "3";
  updateDisplay();
}

function chooseFour() {
  displayValue += "4";
  updateDisplay();
}

function chooseFive() {
  displayValue += "5";
  updateDisplay();
}

function chooseSix() {
  displayValue += "6";
  updateDisplay();
}

function chooseSeven() {
  displayValue += "7";
  updateDisplay();
}

function chooseEight() {
  displayValue += "8";
  updateDisplay();
}

function chooseNine() {
  displayValue += "9";
  updateDisplay();
}

function choosePlus() {
  displayValue += "+";
  updateDisplay();
}
function chooseMultiply() {
  displayValue += "*";
  updateDisplay();
}
function chooseDivide() {
  displayValue += "/";
  updateDisplay();
}
function chooseClearButton() {
  displayValue = "";
  updateDisplay();
}

function chooseEquals() {
  try {
    displayValue = eval(displayValue.replace(/√/g, "Math.sqrt"));
  } catch (e) {
    displayValue = "Error";
  }
  updateDisplay();
}

