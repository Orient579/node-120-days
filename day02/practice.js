//----destructuring----
const person = {name: "Ayo", age: 22, city: "Lagos"};
const {name, age, city} = person;
console.log(name, age, city);

//-----Rename and set  DEFAULT value
const {city: town, country = "Nigeria"} = person;
console.log(town, country);

const numbers = [1, 2, 3, 4, 5, 6, ];
const [first, second, third] = numbers;
console.log(first, second, third);

//------skip an item-----
const [a, , c, d, ...others] = numbers;
console.log(a, c, d, others);


//----swap 2 variables-----
let x =1, y = 2;
[x, y] = [y, x];
console.log(x, y);


const nums1 = [1, 2, 3];
const nums2 = [4, 5, 6];
const merged = [...nums1, ...nums2];
console.log(merged);

const copy = [...nums1];
copy.push(99);
console.log(nums1, copy);

const updated = { ...person, newKey: 1,  age: 23 };
console.log(updated);
 

//---rest parameter---
function sum(...values) {
    return values.reduce((total, n) => total + n , 0);
}

//------String method-------
const raw = "  Hello, Node World  ";
const clean = raw.trim();
console.log(clean); // "Hello, Node World"
console.log(clean.toLowerCase()); // "hello, node world"
console.log(clean.includes("Node")); // true
console.log(clean.slice(0, 5)); // "Hello"
console.log(clean.slice(-5)); // "World"
console.log(clean.split(", ")); // [ 'Hello', 'Node World' ]
console.log(clean.split(" ").map(w => w.toLowerCase())); // chain them