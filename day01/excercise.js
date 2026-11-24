
const people = [
  { name: "Ada", age: 30 },
  { name: "Tunde", age: 22 },
  { name: "Chioma", age: 28 },
];
people 
.filter(person => person.age > 25)
.forEach(person => console.log(person.name.toUpperCase()));


