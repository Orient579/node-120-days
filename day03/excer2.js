const getProduct = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 1) resolve({ id: 1, name: "Laptop", price: 500 });
      else reject(new Error("Product not found"));
    }, 500);
  });


  async function main() {
    const product = await getProduct(1);
    console.log(product.name, product.price);
    try {
        await getProduct(2);
    } catch (err) {
        console.log(err.message)
    }
}

main();


