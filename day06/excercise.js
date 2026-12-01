const products = [
    {id: 1, name: "Phone", price: 500, instock: true },
    {id: 2, name: "Laptop", price: 700, inStock: true},
    {id: 3, name: "Tablet", price: 450, inStock: false },
    {id: 4, name: "Watch", price: 300, inStock: true},
];

console.log(products.find((p) => p.name === "Laptop")?.name ?? "Not found");
console.log(products.find((p) => p.name === "TV")?.name ?? "Not found");


const affordable = products
    .filter((p) => p.inStock && p.price <= 500)
    .map((p) => p.name);
console.log(affordable);

const total = products
.filter((p) => p.inStock)
.reduce((sum, p) => sum + p.price, 0);
console.log(total);

const mostExpensive = [...products].sort((a,b) => b.price - a.price)[0].name;
console.log(mostExpensive)






