// Global Scope and Local Scope 


// whatever wriiteen inside the if else condition is known as local scope and it will not access outside 
// global scope is all that which is written outaide the loop and can be accessed indise and outside also 

let a = 555;

if (true) {
    let a = 10
    const b = 20
    var c = 50
}

//console.log(a); // a not accessed 
//console.log(c); // but value defined under varchar is accessed everywhere 
//console.log(a);// value will be returned as 555


// ......................//................//

// hoisting and declaring of the function:


//console.log(addone(10)) ; value is available 

function  addone(num) {
    return num +1 
}

//console.log(addone(10)) ; value is available 
 
 
console.log(addition(5))// no value ; error 

const addition = function(num){
        return num +2 ;
}
console.log(addition(5)) // output is there ;7

 
// first function is declareed but not stored in any const so it can access the value anyhow before or fter the initialization of the function itself 
// but second function it will not access because it is stored in a constant and therefore if want to access then we have to write it after the iniitialixztaion 



