function isPalindrome(str){
    
    let reversed =str.split("").reverse().join("");
if (str===reversed){
    return "palindrome";
}
else
    {
    return "Not Palindrome";
}}

console.log(isPalindrome("level"));
console.log(isPalindrome("hello"));
console.log(isPalindrome("Racecar"));






