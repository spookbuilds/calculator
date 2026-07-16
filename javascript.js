const display = document.querySelector(".display");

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

    if (b === 0) {
        return "Oww.. 👻";
    }

    return a / b;
}

function operate(operator, a, b) {

    if (operator === "+") {
    return add(a, b);
    }

    if (operator === "-") {
    return subtract(a, b);
    }

    if (operator === "*") {
    return multiply(a, b);
    }

    if (operator === "/") {
    return divide(a, b);
    }
}



let firstNumber = null;
let secondNumber = null;
let operator = null;
let currentNumber = "";
let calculationComplete = false;



const numberButtons = document.querySelectorAll(".number");

numberButtons.forEach((button) => {

    button.addEventListener("click", () => {

    if (calculationComplete) {
        currentNumber = "";
        calculationComplete = false;
        }

    currentNumber += button.dataset.number;
    display.textContent = currentNumber;

    });

});



const operatorButtons = document.querySelectorAll(".operator");

operatorButtons.forEach((button) => {

    button.addEventListener("click", () => {

        if (currentNumber === "") {
            operator = button.dataset.operator;
            return;
        }

        firstNumber = Number(currentNumber);
        operator = button.dataset.operator;
        currentNumber = "";
        display.textContent = "";

    });

});



const equalsButton = document.querySelector(".equals");

equalsButton.addEventListener("click", () => {

    secondNumber = Number(currentNumber);

    let result = operate(operator, firstNumber, secondNumber);

    if (typeof result === "number") {
    display.textContent = Number(result.toFixed(5));
    }
    else {
    display.textContent = result;
}

    currentNumber = result;
    calculationComplete = true;

});


const clearButton = document.querySelector(".clear");

clearButton.addEventListener("click", () => {

    firstNumber = null;
    secondNumber = null;
    operator = null;
    currentNumber = "";
    calculationComplete = false;
    display.textContent = "0";

});



const decimalButton = document.querySelector(".decimal");

decimalButton.addEventListener("click", () => {

    if (currentNumber.includes(".")) {
    return;
    }

    currentNumber += ".";
    display.textContent = currentNumber;

});



const backspaceButton = document.querySelector(".backspace");

backspaceButton.addEventListener("click", () => {

    currentNumber = currentNumber.slice(0, -1);
    display.textContent = currentNumber;

});



document.addEventListener("keydown", (event) => {

    if (event.key >= "0" && event.key <= "9") {

        currentNumber += event.key;
        display.textContent = currentNumber;

    }

    else if (["+", "-", "*", "/"].includes(event.key)) {

    firstNumber = Number(currentNumber);
    operator = event.key;
    currentNumber = "";
    display.textContent = "";

    }

    else if (event.key === "Enter") {

    secondNumber = Number(currentNumber);

    let result = operate(operator, firstNumber, secondNumber);

    display.textContent = result;

    currentNumber = result;
    calculationComplete = true;

    }

    else if (event.key === "Backspace") {

    currentNumber = currentNumber.slice(0, -1);

    display.textContent = currentNumber;

    }

    else if (event.key === "Escape") {

    firstNumber = null;
    secondNumber = null;
    operator = null;
    currentNumber = "";
    calculationComplete = false;
    display.textContent = "0";

    }

});
