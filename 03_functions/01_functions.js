

// function sayMyName () {     // basic function 

// console.log("P");
// console.log("A");
// console.log("W");
// console.log("A");
// console.log("R");


// }

// sayMyName  (only  function name it will not execute)
// sayMyName() (it will execute and give me the o/p)

//sayMyName()

// function addTwoNumbers(number1 , number2) { // parameters
//        console.log(number1+number2);
// }

//addTwoNumbers(2,5)  // arguments
// can store function in a constant as well and hen can print that .

// const result = addTwoNumbers(4,5) // it will still give you the answer 
// console.log(result); // it will give you the undefined 


 function addTwoNumbers(number1 , number2) { // parameters
        let result = number1+number2
        return result 
 }

 const result = addTwoNumbers (9,8) 
// console.log("Result : ",result);

function loginUserMesaage(username) {
       // if no name is entered and we have to detect that thing then use if-else condition 
       if(username === undefined ) {
              console.log("please enter a username ");
              
       }
       return `${username} just logged in`
}

//console.log(loginUserMesaage("Pawar"));
//console.log(loginUserMesaage()); // when u dont pass any paramter it will return undefined 

function calculateCartPrice (num1) {
       return(num1)
}

//console.log(calculateCartPrice(200,400));
// output will only return 200 

function calculateCartPrice (...num1) {
       return(num1)
}

//console.log(calculateCartPrice(200,400,600,8000));
// now the output will be every number added into that fucntion 
// ...num1 //dot dot dot means rest operator it will include every number i the output 

 
function calculateCartPrice (val1 , val2 ,...num1) {
       return(num1)
}

//console.log(calculateCartPrice(400,600,700,800));
// now the output will be 700 and 800 beacause first 2 numbers will be stored in the val1 val2
// note : every outputs datatype will be an array 


// to pass object into function 

//create and object first 
const user = {
       username: "atharva",
       age: 21
}

const user1 = {
       username:"jordan",
       age: 22
}
 // thi is like an in general fucntion to ha ndle any of the object available in the code 
function handleObject(anyobject) {
 console.log(`Username is ${anyobject.username} 
       and age is ${anyobject.age}`);

}

//handleObject(user)//this is that in general fucntion where we have called that specific object name user 
//handleObject(user1)

// if directly u want to pass the full object in that function then u can pass simply by doing this:

// handleObject({
//        username: "sam",
//        age:30
// })
// the output will display the name sam and age 30 





// pass array into the function 

const myNewArray= [200,400,600]

function returnSecondValue(getArray) {
       return getArray
}
console.log(returnSecondValue(myNewArray));

