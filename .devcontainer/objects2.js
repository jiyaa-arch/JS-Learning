//destructuring
const course={
    coursename:"js ",
    price:"999",
    courseInstructor:"jhbujbju"
}

//cource.courseInstructor  //ese bhi access kr skte h

//ese jada convinient hota h

const {courseInstructor:instructor}=course
console.log(instructor);

//API and JSON:generally object ki form me milte h but array ya object unke andr or array or object kuch bhi ho skta h , koi naam nhi hota 
//dono side "" aate h 
// {
//     "name":"jiya",
//     "coursename":"js",
//     "price":"free"
// }

// [
//     {}
//     {}
//     {}
// ]