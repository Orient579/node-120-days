const getProduct = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 1) resolve({ id: 1, name: "Laptop", price: 500 });
      else if (id === 2) resolve({ id: 2, name: "Phone", price: 300 });
      else reject(new Error("Product not found"));
    }, 500);
  });

  async function main() {
    console.time("parallel");
    const [product1, product2] = await Promise.all([getProduct(1), getProduct(2)]);
    console.log(product1, product2);

     const product = JSON.stringify(product1)
     console.log(product1);                   
    
      try {                      
        await getProduct(3);
      } catch (err) {
        console.log(err.message);
      }

  }

main();


