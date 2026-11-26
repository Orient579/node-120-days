const getUser = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 1 || id === 2) resolve({ id, name: `User ${id}` });
      else reject(new Error("User not found"));
    }, 1000);
  });

async function main() {
  console.time("sequential");
  const a = await getUser(1);
  const b = await getUser(2);
  console.timeEnd("sequential");
  console.log(a, b);

  console.time("parallel");
  const [c, d] = await Promise.allSettled([getUser(1), getUser(5)]);
  console.timeEnd("parallel");
  console.log(c, d);
}

main();


//---us promise.all whenyouneed everything to work and promise.allSettled when partial results are still useful.



