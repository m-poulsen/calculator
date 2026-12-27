function add(num1, num2) {return num1 + num2}
function sub(num1, num2) {return num1 - num2}
function div(num1, num2) {return num1 / num2}
function mult(num1, num2) {return num1 * num2}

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

const display = document.querySelector("#display")
display.textContent = "0"

const frame = document.querySelector("#frame");
function buttonGrid(size) {
    for (let i=0; i<size+1; i++) {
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

const buttons = document.querySelectorAll(".box")
const ids = [ "clear", "", "", "delete", 
             7,8,9, "div", 
             4,5,6, "mult", 
             1,2,3, "sub", 
             0, ".", "add", "="]

const lable = ids.map((item) => {
              if (item === "div") {item = "/"}
              if (item === "mult") {item = "x"}
              if (item === "sub") {item = "-"}
              if (item === "add") {item = "+"}
              return item
})

for (let i=0; i<20; i++) {
    buttons[i].id = `n${ids[i]}` 
    buttons[i].textContent = `${lable[i]}`
}

for (let i=0; i<=9; i++) {
    let id = document.querySelector(`#n${i}`)
    id.classList.add("number")
}

function arrayToString (arr) {
    let string = arr.toString().replaceAll(",", "")
    return string
}

let array1 = [];
let array2 = [];
let num1 = 0;
let num2 = 0;
let operator = ""
let obj = {array1, array2, num1, num2, operator}

frame.addEventListener("click", (e) => {
    let target = e.target;
    let numberCheck = target.classList
                            .value
                            .split(" ")
                            .some(item => item == "number")

    if (operator !== "") {array1 = array2;
                          num1 = num2;
                          console.log(array1)
                          console.log(array2)
    }

    if (numberCheck &&
        array1.length < 10
    ) { array1.push(Number(target.textContent))
    } else if (
        target.textContent === "." &&
        array1.length < 10 &&
        array1.every(item => !(item == "."))
    ) { array1.push(target.textContent)
    }
    
    display.textContent = arrayToString(array1)
    num1 = Number(arrayToString(array1))

    if (target.id == "ndiv" ||
        target.id == "nmult" ||
        target.id == "nsub" ||
        target.id == "nadd"
    ) {operator = target.id.replace("n","")
    }
})


//Listener for the operator
frame.addEventListener("click", (e) => {

})
//some(item => item == "number")