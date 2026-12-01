const products = [
  { id: 1, name: "Laptop", price: 500, inStock: true },
  { id: 2, name: "Phone", price: 300, inStock: false },
  { id: 3, name: "Tablet", price: 200, inStock: true },
  { id: 4, name: "Watch", price: 150, inStock: true },
];

// map: transform every item into something new
const names = products.map((p) => p.name);

// filter: keep only items that pass a test
const available = products.filter((p) => p.inStock);

// find (new): the FIRST item that passes, or undefined
const phone = products.find((p) => p.name === "Phone");

// some / every (new): true or false answers
const anyCheap = products.some((p) => p.price < 160);
const allInStock = products.every((p) => p.inStock);

// reduce (new): combine everything into one value
const total = products.reduce((sum, p) => sum + p.price, 0);

// sort (new): order items
const byPrice = [...products].sort((a,b) => a.price - b.price);



const cheapNames = products
  .filter((p) => p.inStock)
  .map((p) => p.name.toUpperCase());
console.log(cheapNames); // [ 'LAPTOP', 'TABLET', 'WATCH' ]