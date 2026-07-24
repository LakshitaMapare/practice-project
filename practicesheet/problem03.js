    function add(a,b){
        return a+b;
    }

function subtract(a,b){
    return a-b;
}

function multiply(a,b){
    return a*b;
}

function divide(a,b){
    if (b===0) {
        return "cannot divide by zero";
        
    }
    return a/b;

    }
    function modulus(a,b){
        if (b===0) {
            console.log("cannot find remainder with zero");
            
        }
        return a%b;
    }

function calculate(firstNumber, secondNumber, operations)
{
    if (typeof firstNumber!=="number" | typeof secondNumber!=="number") {
        return ("pls write a valid Number");
        
    }
    return operations(firstNumber,secondNumber,operations);
}

console.log (calculate(5,2,add));
console.log (calculate(5,10,subtract));
console.log (calculate(5,0,divide));
console.log (calculate(10,0,modulus));


