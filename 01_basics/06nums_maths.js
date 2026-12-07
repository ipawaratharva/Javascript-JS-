const score = 400;
console.log(score);

const balance = new Number(100)
console.log(balance)

console.log(balance.toString().length) // 3
console.log(balance.toFixed(3)); //100.000


const number2 = 300.9988;
console.log(number2.toPrecision(4)); // it will check first 4 numbers and then give the approximation or precision of the numbers ; now 4 will selct the first 4 numberss 300.9 and ther after will precise it and then will giev the 301.0 the output ; if we would have choose 3 for precision then 301 would be the answer 

hundred = 100000
console.log(hundred.toLocaleString('en-IN'));


// ===================maths===============(the library is already there is js )

// console.log(Math.abs(-4));   // absolute value 
// console.log(Math.round(7.69));  //roundoff 
// console.log(Math.ceil (4.9));
// console.log(Math.ceil(4.3));
// console.log(Math.ceil(4.6)); // ceil rounds always upwards 
// console.log(Math.floor(4.9)); // floor rounds always to downwards 

// Math.random() ; gives random number between 0 to 1 


