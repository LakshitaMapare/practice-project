// function orderPizza(callback) {
    
//     setTimeout(function (message) {
//         callback("Pizza Delivered 🍕");
//     }, 5000)

//     console.log("Ordering pizza...");
// ;

// }

// orderPizza(function (message) {
//     console.log(message);
// });





// function washClothes(callback) {

//     console.log("Washing clothes...");

//     setTimeout(function () {

//         callback("Clothes are clean 👕");

//     }, 3000);

// }

// washClothes(function(result) {

//     console.log(result);

// });


// function coffeemaking(callback){
//     console.log("preparing your coffee");
//     setTimeout(function(){
//         callback("coffee is ready");
//     }, 3000);
// }
// coffeemaking(function(oo){
//     console.log(oo)
// });


// function ATMtransaction(callback){
// console.log("verifying your account");
// setTimeout(function(){
//    callback("Rs 5000 withdraw");}, 3000);
// }
// ATMtransaction(function(msg){
//     console.log(msg)
// // });


// function login(callback) {

//     console.log("Logging In...");

//     setTimeout(function () {

//         console.log("Login Successful");

//         callback();

//     }, 2000);

// }

// function getUser(callback) {

//     console.log("Fetching User...");

//     setTimeout(function () {

//         console.log("User Found");

//         callback();

//     }, 2000);

// }

// function getOrders(callback) {

//     console.log("Fetching Orders...");

//     setTimeout(function () {

//         console.log("Orders Found");

//         callback();

//     }, 2000);

// }

// function logout() {

//     console.log("Logging Out...");

// }

// login(function () {

//     getUser(function () {

//         getOrders(function () {

//             logout();

//         });

//     });

// });