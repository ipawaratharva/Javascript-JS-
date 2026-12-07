 //dates 

//  let myDate=new Date()
//  console.log(myDate.toString());
//  console.log(myDate.toDateString());
//  console.log(myDate.toLocaleString());
//  console.log(typeof myDate);

//  let myCreatedDate = new Date(2023,0,23)
//  let myCreatedDate = new Date(2023,0,23,5,3)
//  console.log(myCreatedDate.toLocaleString());

//  let myCreatedDate = new Date("12-07-2026")
//  console.log(myCreatedDate.toLocaleString('em-IN'));
 
 //toLocaleString() is used to convert a Date object into a string representing the date and time in a particular regional format (locale).
 
 // Timestamp 

//  let myTimeStap = Date.now()


//  console.log(myTimeStap);

 let newDate = new Date()
 console.log(newDate.toLocaleDateString());
 console.log(newDate.getMonth());
 console.log(newDate.getDate());
 console.log(newDate.getDay());
 
 
 newDate.toLocaleString('default', {
    weekday: "long",
    timeZone:''

})