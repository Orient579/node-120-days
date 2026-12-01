const user = { name: "Ada", age: 30, city: "Lagos" };

console.log(Object.keys(user));
console.log(Object.values(user));
console.log(Object.entries(user));

for (const [key, value] of Object.entries(user)) {
  console.log(`${key}: ${value}`);
}