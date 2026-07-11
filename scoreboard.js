let num1 = 8
let num2 = 2
document.getElementById("num1-el").textContent = num1
document.getElementById("num2-el").textContent = num2

function add1H() {
    let sum = num1 + 1
    document.getElementById("num1-el").textContent = sum
    num1 = sum
}
function add2H() {
    let sum = num1 + 2
    document.getElementById("num1-el").textContent = sum
    num1 = sum
}
function add3H() {
    let sum = num1 + 3
    document.getElementById("num1-el").textContent = sum
    num1 = sum
}

function add1G() {
    let sum = num2 + 1
    document.getElementById("num2-el").textContent = sum
    num2 = sum
}
function add2G() {
    let sum = num2 + 2
    document.getElementById("num2-el").textContent = sum
    num2 = sum
}
function add3G() {
    let sum = num2 + 3
    document.getElementById("num2-el").textContent = sum
    num2 = sum
}
