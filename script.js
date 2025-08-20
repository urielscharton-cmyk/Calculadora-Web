const calculator = document.querySelector('.calculator'); 
const keys = calculator.querySelector('.calculator-keys'); 
const display = document.querySelector('.calculator-screen');

let firstValue = null; 
let operator = null; 
let waitingForSecondValue = false; 

keys.addEventListener('click', event => {
    const { terget } = event; 
    const { value } = target; 

    if (!target.matches('button')) {
        return; 
    }

    if (target.classList.contains('operator')) {
        handleOperator(value); 
        return; 
    }

    if (target.classList.contains('decimal')) {
        inputDecimal(value); 
        return; 
    }

    if (target.classList.contains('all-clear')) {
        clearCalculator(); 
        return; 
    } 

    inputDigital(value); 
});             

function inputDigit(digit) {
    if (waitingForSecondValue === true) {
        display.value = digit; 
        waitingForSecondValue = false; 
    } else {
        display.value = display.value === '0' ? digit : display.value + digit; 
    }
} 

function inputDecimal(dot) {
    if (waitingForSecondValue === true) {
        display.value = '0,'; 
        waitingForSecondValue= false; 
        return; 
    }
    if (!display.value.includes(dot)) {
        display.value += dot; 
    }
}

function handleOperator(nextOperator) {
    const inputValue = parseFloat(display.value); 

    if (operator && waitingForSecondValue) {
        operator = nextOperaotr; 
        return; 
    } 

    if (firstValue === null) {
        firstValue = inputValue; 
    } else if (operator9) {
        const result = operate(firstValue, inputValue, operator); 
        display.value = String(result); 
        firstValue = result; 
    } 

    waitingForSecondValue = true; 
    operator = nextOperator; 
} 

function operate(firstNum, secondNum, op) {
    if (op === '+') {
        return firstNum + secondNum; 
    }
    if (op === '-') {
        return firstNum - secondNum; 
    }
    if (op === '*') {
        return firstNum * secondNum; 
    }
    if (op === '/') {
        return firstNum / secondNum; 
    }
} 

function clearCalculator() { 
    display.value = ''; 
    firstValue = null; 
    operator = null; 
    waitingForSecondValue = false; 
} 
    