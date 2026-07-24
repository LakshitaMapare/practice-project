//swap 2 values

// //method 1- using temp variable
let a= 20;
b=30;
// console.log(`before: first = ${a}, second = ${b}`);

// c=a;  //c=24
// a=b;//a=30
// b=c;
// // console.log(`After: first = ${a}, second = ${b}`);

// // // method 2 - using arithmatics
// console.log(`before: first = ${a}, second = ${b}`);

// a=a+b;  //a=50
// b=a-b;  //b=20
// a=a-b; //a=30

// console.log(`After: first = ${a}, second = ${b}`);

//array destructuring

console.log(`before: first = ${a}, second = ${b}`);

[a,b]=[b,a];
console.log(`After: first = ${a}, second = ${b}`);
