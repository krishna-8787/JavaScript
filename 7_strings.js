// const name = "krishna"
// const age = 25;

// console.log(`My name is ${name} and I am ${age} years old.`);

//${} it is new style of concatenation

const Game = new String("Cricket")

console.log(Game[5]);//e
console.log(Game.__proto__);//String.prototype
console.log(Game.toUpperCase());//CRICKET

const newGame = Game.substring(0, 4);
console.log(newGame);//Cric

const newGame2 = Game.slice(-6, 4);
console.log(newGame2);//ric

const newstring = "    Hello World  ";
console.log(newstring.trim());//Hello World
// #.trim No faltu spaces/adjust the spaces