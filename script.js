let firstOperand = "";
let secondOperand = "";
let currentOperator = null;
let shouldResetDisplay = false;

const display = document.getElementById("display");

function add(num1, num2) {
  return num1 + num2;
}

function subtract(num1, num2) {
  return num1 - num2;
}

function multiply(num1, num2) {
  return num1 * num2;
}

function divide(num1, num2) {
  if (num2 === 0) {
    return "Nice try! Can't divide by 0";
  }
  return num1 / num2;
}

function operate(operator, num1, num2) {
  const a = Number(num1);
  const b = Number(num2);

  switch (operator) {
    case "+":
      return add(a, b);

    case "-":
      return subtract(a, b);

    case "*":
      return multiply(a, b);

    case "/":
      return divide(a, b);

    default:
      return "Wrong operator!";
  }
}

function appendDigit(digit) {
  if (display.textContent === "0" || shouldResetDisplay) {
    display.textContent = digit;
    shouldResetDisplay = false;
  } else {
    display.textContent += digit;
  }
}

function evaluate() {
  shouldResetDisplay = true;
  if (isNaN(Number(display.textContent))) {
    return;
  }
  secondOperand = display.textContent;
  firstOperand = operate(currentOperator, firstOperand, secondOperand);
}

function handleOperator(operator) {
  if (currentOperator !== null) {
    evaluate();
    display.textContent = operator;
    currentOperator = operator;
  } else {
    firstOperand = display.textContent;
    display.textContent = operator;
    currentOperator = operator;
    shouldResetDisplay = true;
  }
}

function handleActions(action) {
  if (action === "equals") {
    secondOperand = display.textContent;
    display.textContent = operate(currentOperator, firstOperand, secondOperand);
    shouldResetDisplay = true;
    currentOperator = null;
  } else if (action === "clear") {
    display.textContent = "0";
  } else {
    if (display.textContent !== "0" && display.textContent.length !== 1) {
      display.textContent = display.textContent.slice(0, -1);
    } else {
      display.textContent = "0";
    }
  }
}

document.querySelectorAll("[data-digit]").forEach((button) => {
  button.addEventListener("click", () => {
    appendDigit(button.dataset.digit);
  });
});

document.querySelectorAll("[data-operator]").forEach((button) => {
  button.addEventListener("click", () => {
    handleOperator(button.dataset.operator);
  });
});

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    handleActions(button.dataset.action);
  });
});
