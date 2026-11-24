const fullname = {firstname: "Muhammed", lastname: "Idowu"};
const {firstname, lastname} = fullname;
console.log(firstname, lastname);


//----Merge 2 object---
const num1 = [1, 2, 3, 4, 5];
const num2 = [6, 7, 8, 9, 10];
const merged = [...num1, ...num2];
const flipped = [...num2, ...num1];
console.log (merged);
console.log (flipped);


//---String method---
const raw= "   Learn node in 120 days   ";
const clean = raw.trim();
console.log(clean); // "Learn node in 120 days"
console.log(clean.toLowerCase()); // "learn node in 120 days"
console.log(clean.includes("Node")); // true
console.log(clean.slice(0, 5)); // "Learn"
console.log(clean.slice(-4)); // "days"
console.log(clean.split(", ")); // ["Learn", "node", "in", "120", "days"]
console.log(clean.split(" ").map(w => w.toLowerCase())); // chain them




