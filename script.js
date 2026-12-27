function add(num1, num2) {return num1 + num2}
function sub(num1, num2) {return num1 - num2}
function div(num1, num2) {return num1 / num2}
function mult(num1, num2) {return num1 * num2}

function operate(num1, num2, ope) {
        switch(ope) {
            case "nadd":
                return add(num1, num2);
            case "nsub":
                return sub(num1, num2);
            case "ndiv":
                return div(num1, num2);
            case "nmult":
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

function arrayToNumber (arr) {
    let num = Number(arrayToString(arr))
    return num
}

let phase = 1
let array1 = [];
let array2 = [];
let result = 0;
let operator = ""


function adjustDigits (num) {
    let twoDigits = Math.round(num*100)/100
    let toString = twoDigits.toString()
    if (Math.round(num).toString().length > 6) {
        let maxSeven = Math.round(num).toString().slice(0, 6)
        maxSeven = maxSeven + ` E${Math.round(num).toString().length - 6}`
        return maxSeven
    } else {return toString}
}

frame.addEventListener("click", (e) => {
    let target = e.target;
    let numberCheck = target.classList
                            .value
                            .split(" ")
                            .some(item => item == "number");


    function storeNDisplay(val, array) {
        array.push(val)
        console.log(array)
        let string = array.toString().replaceAll(",", "")
        console.log(string)
        display.textContent = string;
    }

    function del(array) {
        array.pop();
        let string = array.toString().replaceAll(",", "");
        display.textContent = string;
    }

    function clear() {
        phase = 1
        array1 = [];
        array2 = [];
        display.textContent = "0"
    }

    function adjustDigits (num) {
        let twoDigits = Math.round(num*100)/100
        let toString = twoDigits.toString()
        if (toString.length > 10) {
            let maxSeven = toString.slice(0, -7)
            maxSeven = maxSeven + ` E${toString.length - (toString.length - 7)}`
            toString = maxSeven
        }
        return toString
    } 


    if (phase === 1) {
        if (numberCheck &&
            array1.length < 10
        ) {storeNDisplay(target.textContent, array1)}

        if (target.textContent === "." &&
            array1.every(item => item !== ".") &&
            array1.length !== 0
        ) {storeNDisplay(target.textContent, array1)}

        if ((target.id == "ndiv" ||
            target.id == "nmult" ||
            target.id == "nsub" ||
            target.id == "nadd") &&
            array1.some(item => item > 0))
         { operator = target.id;
            phase = 2
        }
        if (target.id == "ndelete" &&
            array1.length > 0
        ) {del(array1)
        }

        if (target.id == "nclear") {
            clear()
        }
    }

    if (phase === 2) {
        if (numberCheck &&
            array2.length < 10
        ) {storeNDisplay(target.textContent, array2)}

        if (target.textContent === "." &&
            array2.every(item => item !== ".") &&
            array2.length !== 0
        ) {storeNDisplay(target.textContent, array2)}

        if ((target.id == "ndiv" ||
            target.id == "nmult" ||
            target.id == "nsub" ||
            target.id == "nadd") &&
            array2.length > 0) {
                if (operator == "ndiv" &&
                    array2[0] == 0
                ) { clear();
                    display.textContent = "ERROR";
                 } else {
                let num1 = arrayToNumber(array1)
                let num2 = arrayToNumber(array2)
                result = operate(num1, num2, operator)
                result = adjustDigits(result)
                display.textContent = result;
                array1 = [];
                array1.push(result);
                array2 = []
                operator = target.id
            }
        }
        if (target.id == "n=") {
            if (operator == "ndiv" &&
                    array2[0] == 0
                ) { clear();
                    display.textContent = "ERROR";
                 } else {
            let num1 = arrayToNumber(array1)
            let num2 = arrayToNumber(array2)
            let result = operate(num1, num2, operator)
            result = adjustDigits(result)
            display.textContent = result;
            array1 = [];
            array2 = [];
            phase = 1;
            }
        }

        if (target.id == "ndelete" &&
            array2.length > 0) {
            del(array2)
        }

        if (target.id == "nclear") {
            clear()
        }
    }
})
