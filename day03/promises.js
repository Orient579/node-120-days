const wait = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

wait(1000)
  .then(() => console.log("waited 1 second"))
  .then(() => console.log("then this runs next"));


  const getUser = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 1) resolve({ id: 1, name: "Ada" });
      else reject(new Error("User not found"));
    }, id * 1000);
  });

getUser(1).then(console.log).catch((err) => console.log(err.message));
getUser(2).then(console.log).catch((err) => console.log(err.message));




