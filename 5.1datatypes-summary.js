// Primitive - 7 types

// 1. Number
// 2. String
// 3. Boolean
// 4. Undefined
// 5. Null
// 6. Symbol -> To create unique identifiers
// 7. BigInt

// Non-Primitive/Reference - 2 types

// 1. Object
// 2. Array
// 3. Function
// 4. Date

const id = Symbol('123');
const id2 = Symbol('123');
console.log(id === id2);// false because symbol use different allocations chahe fir data same kyu na ho

//Array
const arr = [1, 2, 3, 4, 5];

//Object curLy bracket notation
const obj = {
  name: 'John',
  age: 30,
  isEmployed: true,
};

//Function
myfun = function greet(name) {
  return `Hello, ${name}!`;
}
