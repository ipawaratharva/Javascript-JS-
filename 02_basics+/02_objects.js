// // // singleton 
// // //Object.create

// // // objects literals 

//  const mySym = Symbol("key1")


//  const JsUser = {
//      name: "Atharva",
//      "full name": "Atharva Pawar", 
//      [mySym]: "mykey1", // to declare symbol in object ; it should be declared like that 
//      age : 21,
//      email: "vtrekkers@gmail.com",
//      isLoggedIn : "false",
//     lastLoginDays: ["monday","tuesday"]

//  }

// // console.log(JsUser["email"]); // access the objects elements 
// // console.log(JsUser["full name"]); // access objects elements 
// // console.log(typeof mySym); // this means that we are accessing the mySym outside the objects and it will return the Symbol ; and if it wants to access inside the object we have to us JsUser.[mysym] then it will return the value as string valeu which is being stored in the mySym .
// // console.log(typeof JsUser[mySym]) // access ysmbol within objects the use [] but still it will return an string value as the retiurn not the symbol 


//  JsUser.email="pawar@gmail.com";
// // console.log(JsUser["email"]);

// // //Object.freeze(JsUser) // now it will further not change any values inside the object 

//  JsUser.email="pawar1122334455@gmail.com";
// // console.log(JsUser["email"]);

// JsUser.greeting = function() {
//     console.log("hello js user");
// }

// JsUser.greeting();

// JsUser.greetingTwo = function() {
//     console.log(`hello js user, ${this.name}`);
// }
// JsUser.greetingTwo(); // fucntions in objects 


// objects part 2 // objecys singleton 

// supose we are creating a tinder application: 
const tinderUser = new Object()

tinderUser.id ="1234"
tinderUser.name = "Pawar"
tinderUser.isLoggedIn ="false"


// console.log(tinderUser);

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname : {
            firstname: "atharva",
            lastname: "pawar"
        }
    }
}

//console.log(regularUser.fullname.userfullname.firstname);


const obj1 ={1:"a",2:"b",3:"c"}
const obj2 ={4:"d",5:"e",6:"f"}
const obj4 ={7:"g",8:"h",9:"i"}


// obj3 ={obj1,obj2} // this will combine the 2 objects in one but both will act as a separate thing 

const obj3 = Object.assign({},obj1,obj2,obj4) // at the start {}which means that the all objects values are stored into the {},m but only normal assigning will add the all elemnentsb to the first obj1 ; suppose it is return as obj1,obj2,obj3,obj4 then all other items are written in obj1
console.log(obj3);


console.log(tinderUser);
console.log(Object.keys(tinderUser)) // basically it will give only the keys and the output is ion array datatype , all keys are returned in and array 
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));

console.log(tinderUser.hasOwnProperty('isLoggedIn'));
// to check whether it is present or not the property mentioned 



