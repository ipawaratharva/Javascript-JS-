
// array 

// how to declare the array 
  const myArr =[0,1,2,3,4,5,'true'] //1 
//  const myArray = new Array(1,2,3,4,5) //2 


// Array methods 

// myArr.push(6)  
// myArr.push(7)     // add value in the last of an array 
// console.log(myArr)

// myArr.pop() // delete last element 

// myArr.unshift(9) // add value directly to the first position: 
// console.log(myArr)

// myArr.shift(myArr) // remove value which is placed at the first position 
// console.log(myArr)

// console.log(myArr.includes(10)); // check whether the value is present in the array or not ; and the return value is boolean (true / false )
// console.log(myArr.indexOf(88)); //it will check if the elemenht is present or not in the array ; if yes then it will return the index number and if no then it will return -1 

// const newArr = myArr.join() // it is used to bind like it will remove al the extra spaces in the array and then it will give the output as string 
// console.log(myArr);
// console.log(newArr);

const myArr2 = myArr.slice(1,4)
console.log(myArr2);
console.log(myArr);


// slice , splice 

//slice will return the values , like from the index we have mentioned and then before the end index we have mentioned it iwll not include the last index that we hav ementioned & also it will not chnge the original array and when we prijt thye orriginal arraybotnwill return the same array 
//splice will return the values,  like it from the index we have entioned and will aslo include the last index too and it will remove the elements from the orginal array and will not return the orioginal array 



