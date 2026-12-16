// Keep the pending calculation separate from the value currently shown.
let firstOperand = "";
let secondOperand = "";
let currentOperator = null;
let shouldResetDisplay = false;

const display = document.getElementById("display");

// Core arithmetic operations (kept separate from DOM state)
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
  // Return a user-facing message instead of Infinity or NaN
  if (num2 === 0) {
    return "Nice try! Can't divide by 0";
  }
  return num1 / num2;
}

/**
 * Casts string operands to numbers and dispatches to the matching math function.
 */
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

/**
 * Appends a digit to the display, replacing leading zeros or post-operator text.
 */
function appendDigit(digit) {
  const trimmedDisplayText = display.textContent.trim();
  if (trimmedDisplayText === "0" || shouldResetDisplay) {
    display.textContent = digit;
    shouldResetDisplay = false;
  } else {
    display.textContent += digit;
  }
}

/**
 * Adds one decimal point to the current operand and prevents duplicate decimals.
 */
function appendDecimal() {
  if (shouldResetDisplay) {
    display.textContent = "0.";
  } else {
    if (display.textContent.includes(".")) {
      return;
    }
    display.textContent += ".";
  }
  shouldResetDisplay = false;
}

/**
 * Computes the pending binary operation when a numeric second operand is present.
 */
function evaluate() {
  shouldResetDisplay = true;
  // Skip evaluation if the display currently shows an operator symbol or error text
  if (isNaN(Number(display.textContent))) {
    return;
  }
  // Store the result as the next first operand to support chained operations.
  secondOperand = display.textContent.trim();
  firstOperand = operate(currentOperator, firstOperand, secondOperand);
}

/**
 * Handles operator selection, chaining any active operation before queuing the next.
 */
function handleOperator(operator) {
  if (currentOperator !== null) {
    // Finish the current calculation before starting one with the new operator.
    evaluate();
    display.textContent = operator;
    currentOperator = operator;
  } else {
    firstOperand = display.textContent.trim();
    display.textContent = operator;
    currentOperator = operator;
    shouldResetDisplay = true;
  }
}

/**
 * Dispatches non-digit utility buttons (equals, clear, and delete/backspace).
 */
function handleActions(action) {
  if (action === "equals") {
    secondOperand = display.textContent.trim();
    display.textContent = operate(currentOperator, firstOperand, secondOperand);
    shouldResetDisplay = true;
    currentOperator = null;
  } else if (action === "clear") {
    clearState();
  } else if (action === "delete") {
    // Delete the trailing character, falling back to "0" so the display is never empty
    if (display.textContent !== "0" && display.textContent.length !== 1) {
      display.textContent = display.textContent.slice(0, -1);
    } else {
      display.textContent = "0";
    }
  } else {
    appendDecimal();
  }
}

/**
 * Resets all calculator state variables to their default values.
 */
function clearState() {
  firstOperand = "";
  secondOperand = "";
  currentOperator = null;
  shouldResetDisplay = false;
  display.textContent = "0";
}

// Bind keypad buttons using their data-* attributes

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

// Core arithmetic operations (kept separate from DOM state)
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
  // Return a user-facing message instead of Infinity or NaN
  if (num2 === 0) {
    return "Nice try! Can't divide by 0";
  }
  return num1 / num2;
}

/**
 * Casts string operands to numbers and dispatches to the matching math function.
 */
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

/**
 * Appends a digit to the display, replacing leading zeros or post-operator text.
 */
function appendDigit(digit) {
  const trimmedDisplayText = display.textContent.trim();
  if (trimmedDisplayText === "0" || shouldResetDisplay) {
    display.textContent = digit;
    shouldResetDisplay = false;
  } else {
    display.textContent += digit;
  }
}

/**
 * Adds one decimal point to the current operand and prevents duplicate decimals.
 */
function appendDecimal() {
  if (shouldResetDisplay) {
    display.textContent = "0.";
  } else {
    if (display.textContent.includes(".")) {
      return;
    }
    display.textContent += ".";
  }
  shouldResetDisplay = false;
}

/**
 * Computes the pending binary operation when a numeric second operand is present.
 */
function evaluate() {
  shouldResetDisplay = true;
  // Skip evaluation if the display currently shows an operator symbol or error text
  if (isNaN(Number(display.textContent))) {
    return;
  }
  // Store the result as the next first operand to support chained operations.
  secondOperand = display.textContent.trim();
  firstOperand = operate(currentOperator, firstOperand, secondOperand);
}

/**
 * Handles operator selection, chaining any active operation before queuing the next.
 */
function handleOperator(operator) {
  if (currentOperator !== null) {
    // Finish the current calculation before starting one with the new operator.
    evaluate();
    display.textContent = operator;
    currentOperator = operator;
  } else {
    firstOperand = display.textContent.trim();
    display.textContent = operator;
    currentOperator = operator;
    shouldResetDisplay = true;
  }
}

/**
 * Dispatches non-digit utility buttons (equals, clear, and delete/backspace).
 */
function handleActions(action) {
  if (action === "equals") {
    secondOperand = display.textContent.trim();
    display.textContent = operate(currentOperator, firstOperand, secondOperand);
    shouldResetDisplay = true;
    currentOperator = null;
  } else if (action === "clear") {
    clearState();
  } else if (action === "delete") {
    // Delete the trailing character, falling back to "0" so the display is never empty
    if (display.textContent !== "0" && display.textContent.length !== 1) {
      display.textContent = display.textContent.slice(0, -1);
    } else {
      display.textContent = "0";
    }
  } else {
    appendDecimal();
  }
}

/**
 * Resets all calculator state variables to their default values.
 */
function clearState() {
  firstOperand = "";
  secondOperand = "";
  currentOperator = null;
  shouldResetDisplay = false;
  display.textContent = "0";
}

// Bind keypad buttons using their data-* attributes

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
