function add(n1, n2) {
    return n1 + n2
}


function subtract(n1, n2) {
    return n1 - n2
}


function multiply(n1, n2) {
    return n1 * n2
}


function divide(n1, n2) {
    return n1 / n2
}


function operate(op, n1, n2) {
    switch (op) {
        case "+":
            return add(n1, n2)
        case "-":
            return subtract(n1, n2)
        case "x":
            return multiply(n1, n2)
        case "/":
            return divide(n1, n2)
    }
}

const display = document.querySelector(".display")
const btns = document.querySelectorAll(".btn")


let n1, op, n2


btns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        if(!n1 && !e.target.classList.contains("op")){
            console.log(e.target.textContent)
            display.textContent = display.textContent.toString() + e.target.textContent
            display.textContent = Number(display.textContent)
        }
        if(e.target.classList.contains("clear")){
            display.textContent = "0"
        }
    })
})
