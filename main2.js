let body = document.querySelector(".body");
body.style.textAlign = "center";

let input1 = document.querySelector(".input1");
let input2 = document.querySelector(".input2");
let btn = document.querySelector(".btn");
let result = document.querySelector(".result");

btn.onclick = () => {
    let num1 = parseInt(input1.value);
    let num2 = parseInt(input2.value);
    if (num1 > num2) {
        result.textContent = num1 + " is greater than " + num2;
    }
    else if (num1 < num2) {
        result.textContent = num1 + " is less than " + num2;
    }
    else if (num1 == num2) {
        result.textContent = num1 + " is equal to " + num2;
    }
}