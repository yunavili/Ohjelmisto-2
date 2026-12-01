"use strict";

const num1Input = document.getElementById('num1');
const num2Input = document.getElementById("num2");const operationSelect = document.getElementById("operation");
const calculateButton = document.getElementById("start");
const resultPara = document.getElementById("result");

calculateButton.addEventListener("click", () => {
    const num1 = Number(num1Input.value);
    const num2 = Number(num2Input.value);

    const operation = operationSelect.value;

    let result;

    switch (operation) {
        case "add": 
            result = num1 + num2;
            break;
        case "sub":
            result = num1 - num2;
            break;
        case "multi":
            result = num1 * num2;
            break;
        case "div":
            if (num2 === 0) {
                result = "cannot divide by zero";
            } else {
                result = num1 / num2;
            }
            break;
        default:
            result = "unknown operation"
    }

    resultPara.textContent = `Result: ${result}`;
});