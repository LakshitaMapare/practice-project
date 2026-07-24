//analyzeNumber(30)
// { sign: "positive", parity: "even", divisibleByFive: true, divisibleByThreeAndFive: true }

function analyzeNumber(40){
    if (typeof num !== "Number" | num==isNaN}) {
        console.log("write a valid Number")  ;
    }
    
const result{};
if (num>0){
    result.sign="positive";
}
else if(num<0){
    result.sign="negative";
}

else {
    result.sign="its a zero";
}
if (num%2===0){
    result.parity="even";
}

    result.divisible_by_5= num%5===0;

    result.divisibleby3and5= num%3===0 && num%5===0;
    return result;
}
