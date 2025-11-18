// object literals

// symbol declaration
const mysymbol = Symbol('key1');


const Jsperson = {
  name: 'John',
  [mysymbol]: "mykey1", //[] ye lagana zaroori hai symbol ke liye
  age: 30,
  isEmployed: true,
  email: "krishna@mail.com"
}

// console.log(Jsperson.isEmployed); // true
// console.log(Jsperson['name']); // John
// console.log(Jsperson[mysymbol]); // mykey1
//idhar symbol ke liye [] use karna zaroori hai, bina [] ke error aayega

//FUNCTIONS////////////////

Jsperson.greeting = function() {
  console.log("Hello, my name is krishna");
}

console.log(Jsperson.greeting());