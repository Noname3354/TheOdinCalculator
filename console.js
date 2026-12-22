function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

let operator = "";
let numberFirst = "";
let numberLast = "";

function operate(number1, number2, operator) {
  if (operator === "+") {
    return add(number1, number2);
  } else if (operator === "-") {
    return subtract(number1, number2);
  } else if (operator === "*") {
    return multiply(number1, number2);
  } else if (operator === "/") {
    return divide(number1, number2);
  }
}

const values = document.querySelectorAll(".number");
const oprt = document.querySelectorAll(".operator");

const display = document.querySelector("#display");

values.forEach((button) => {
  button.addEventListener("click", () => {
    if (operator === "") {
      numberFirst += button.textContent;
      display.textContent = numberFirst;
    } else {
      numberLast += button.textContent;
      display.textContent = numberLast;
    }
  });
});

oprt.forEach((oprtr) => {
  oprtr.addEventListener("click", () => {
    if (numberFirst === "") return;   // no number yet

    if (numberLast !== "") {          // finish the pending calculation
      const result = operate(Number(numberFirst), Number(numberLast), operator);
      display.textContent = result;
      numberFirst = String(result);
      numberLast = "";
    }

    operator = oprtr.textContent;
  });
});

const equal = document.querySelector("#equal");
equal.addEventListener("click", () => {
  if (numberFirst !== "" && numberLast !== "" && operator !== "") {
    const result = operate(Number(numberFirst), Number(numberLast), operator);
    display.textContent = result;
    numberFirst = String(result);
    numberLast = "";
    operator = "";
  }
});

const clearing = document.querySelector("#clear");
clearing.addEventListener("click", () => {
  numberFirst = "";
  numberLast = "";
  operator = "";
  display.textContent = "";
});
