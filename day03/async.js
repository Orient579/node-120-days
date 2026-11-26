const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  console.log("start");
  await wait(1000);
  console.log("1 second later");
}

main();

// Promise chain
wait(1000)
  .then(() => console.log("waited 1 second"))
  .then(() => console.log("then this runs next"));

// async/await
async function run() {
  await wait(1000);
  console.log("waited 1 second");
  console.log("then this runs next");
}
run();





