// Dates

let today = new Date();
console.log(today.toString()); // Tue Jun 17 2025 15:52:49 GMT+0530 (India Standard Time)
console.log(today.toDateString()); // Tue Jun 17 2025
console.log(today.toISOString()); // 2025-06-17T10:22:49.541Z
console.log(today.toJSON()); // 2025-06-17T10:22:49.541Z


console.log(typeof today); // object

let myTimestamp = Date.now();
console.log(myTimestamp); 