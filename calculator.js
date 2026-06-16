// 1. Grab inputted number from user
// 2. When an operation is pressed that is when number ends
// 3. Grab next number from user and return the result

let number = document.querySelectorAll(".normal-button");
let operator = document.querySelectorAll(".operation");
let clear = document.querySelector(".clear");
let equals = document.querySelector(".equals");
let result = document.querySelector(".result");

let current = 0;
// Concatenates string and parses int to display in result
number.forEach(num => {
  num.addEventListener('click', (event) => {
    current += event.target.innerText;
    result.innerText = parseInt(current);
  });
});

// Clears result
clear.addEventListener('click', (event) => {
  result.innerText = 0;
  current = 0;
})

// Extracts the operator
let op = '';
let firstNumber = 0;
operator.forEach(operation => {
  operation.addEventListener('click', (event) => {
    op = event.target.innerText;
    firstNumber = result.innerText;
    current = 0;
  })
})

let answer = 0;
let secondNumber = 0;
equals.addEventListener('click', (event) => {
  secondNumber = parseInt(result.innerText);
  answer = correctOperation(firstNumber, secondNumber, op);
  result.innerText = answer;
})

function correctOperation(firstNumber, secondNumber, op) {
  if (op === '+') {
    return parseInt(firstNumber) + parseInt(secondNumber);
  }
  else if (op === '-') {
    return parseInt(firstNumber) - parseInt(secondNumber);
  }
  else if (op === 'x') {
    return parseInt(firstNumber) * parseInt(secondNumber);
  }
  else if (op === '÷') {
    return parseInt(firstNumber) / parseInt(secondNumber);
  }
}