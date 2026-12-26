function add(num1, num2) {return num1 + num2}
function sub(num1, num2) {return num1 - num2}
function div(num1, num2) {return num1 / num2}
function mult(num1, num2) {return num1 * num2}

let first = 2;
let second = 3;
let operator = "add";

function operate(num1, num2, ope) {
        switch(ope) {
            case "add":
                return add(num1, num2);
            case "sub":
                return sub(num1, num2);
            case "div":
                return div(num1, num2);
            case "mult":
                return mult(num1, num2);
            default:
                console.log("The operator is not defined")
                break;
        }
    }   
const frame = document.querySelector("#frame");
function buttonGrid(size) {
    for (let i=0; i<size; i++) {
        const row = document.createElement("div");
        row.classList.add("row");
        frame.appendChild(row);

        for (let j=0; j<size; j++) {
            const box = document.createElement("button");
            box.classList.add("box")
            row.appendChild(box)
        }
    }
} 
buttonGrid(4)

