//const tinderUser = new Object() // SINGLETON OBJECT
 
const tinderUser = {} // OBJECT LITERAL NONSINGLETON OBJECT

tinderUser.id = "1223abc"
tinderUser.name = "John Doe"
tinderUser.age = 30
tinderUser.isActive = true

// console.log(tinderUser)


const tinderUser2 = {
  email: "someone@gmail.com",
  fullname: {
    userfullname: {
      first: "Jane",
      last: "Doe"
    }
  }
}
// NESTED OBJECTS / MULTIPLE NESTED OBJECTS

//console.log(tinderUser2.fullname)
// ACCESSING NESTED OBJECTS BY DOT NOTATION


// OBJECTS DESTRUCTURING

const course = {
  coursename: "JavaScript Basics",
  price: "99.99",
  courseId: "js101",
}

// course.courseInstructor 

const{courseId} = course

console.log(courseId);