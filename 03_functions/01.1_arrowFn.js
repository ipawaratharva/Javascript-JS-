// THIS : TO use for specific whihc object it is calling 

const user = {
    username: "jordan",
    age: 22,
    welcomeMessage: function() {
        console.log(`${this.username}, welcome to website`);
        console.log(this);// current context in output 

    }
        
} 

// user.welcomeMessage() // output will be :jordan welcome to website 
// user.username = "sammy"
// user.welcomeMessage() // output will be : sammy welcome to website 

//console.log(this); // current context empty output will be {}


// arrow fnction 

// const arrow = function() {
//     let username = " atharva "
//     console.log(this.username);
    
// }


//  () => {} // arrow function is this much only later we can stire it in a constant 


// const arrow = () => {
//     let username = " atharva "
//     console.log(this);
    
// }
// arrow() // undefined output 

// const addTwoNumbers=(num1,num2)=>{
//     return num1+num2 
// }

// console.log(addTwoNumbers(5,8));


// implicit function ; use when there is one line function:
// const addTwoNumbers=(num1,num2)=> num1+num2 
// console.log(addTwoNumbers(5,8)); // output is 13 

// differnece between two funcntions are wheever we use { } then compulsory we havce to use returnn key worrd and when we dont use we dont have to write the return keyword .

// passing objects in arrow function:

const addTwoNumbers=(num1,num2)=> ({username:"suman"})
console.log(addTwoNumbers(5,6)); // output will be suman not the addition of the numbers 




