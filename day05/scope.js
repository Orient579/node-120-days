const globalName = "Ada";
function greet() {
  const message = "Hello";
  console.log(message, globalName);
}

greet();
console.log(globalName);
console.log(message); 

if (true) {
  const inside = "only here";
  console.log(inside);
}

