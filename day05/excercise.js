function makeAdder(x) {
  return function (y) {
    return x + y;
  };
}

const addFive = makeAdder(5);
console.log(addFive(3));
console.log(addFive(10));





class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    describe() {
        return `${this.name} costs $${this.price}`;
    }
}

const p = new Product("Laptop", 500);
console.log(p.describe()); // Laptop costs $500

