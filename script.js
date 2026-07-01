// const inputValue = document.getElementById('input')

let calculationDone = false;

const inputValue = (numerals) => {
    const input = document.getElementById('input');
    if(input.value === "Error"){
        input.valuen= "";
    }
    const operators = ['+', '-', '*', '/', '/100'];
    if (calculationDone) {
        if (!operators.includes(numerals)) {
            input.value = "";
        }
        calculationDone = false
    }
    input.value += numerals;
}


const clearInput = () => {
    document.getElementById('input').value = "";
} 

const remove = () => {
    const input = document.getElementById('input')
    if(input.value === "Error") {
        input.value = "";
    } else {
        input.value = input.value.slice(0,-1);
    }
} 

const calc = () => {
    const input = document.getElementById('input');

        if(input.value === "" || input.value ==="Error") {
               return;
            }
            try {
                let result = eval(input.value);
                if (isNaN(result) || !isFinite(result)) {
                    input.value = "Error";
                } else {
                    input.value = result;
                    calculationDone = true;
                }
            } catch (error) {
            input.value = "Error";
            }
        }

const toggleSign = () => {
    const input = document.getElementById('input');
    if(input.value !== "" && input.value !== "Error") {
        try {
            input.value = eval(input.value) * -1;
        } catch(error) {
            input.value = "Error";
        }
    }
}