function getNumber() {
    let n1 = Number(document.getElementById("num1").value);
    let n2 = Number(document.getElementById("num2").value);

    return {n1, n2 };
}

function add(){
    let {n1, n2} = getNumber();
    document.getElementById("result").innerText = n1 + n2;
}

function subtract(){
    let {n1, n2} = getNumber();
    document.getElementById("result").innerText = n1 - n2;
}

function multiply(){
    let {n1, n2} = getNumber();
    document.getElementById("result").innerText = n1 * n2;
}

function divide(){
    let {n1, n2 } = getNumber();
    if (n2 === 0) {
        document.getElementById("result").innerText = "cannot divide by zero";
        return;
    }
    document.getElementById("result").innerText = n1 / n2;
}

function clearResult() {
    document.getElementById("result").innerText = "";
}

