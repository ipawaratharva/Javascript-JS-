const course = {

    coursename: "js",
    price: "1000",
    courseInstructor: "Pawar"
}
//console.log(course.courseInstructor); // extract the values old way

const {courseInstructor:instructor } = course // destructuring; 
console.log(instructor);
// by assigning the instructor to courseInstructor we r making it small 

//JSON 
 