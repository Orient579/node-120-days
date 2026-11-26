const getUser = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 1) resolve({ id: 1, name: "Ada" });
      else reject(new Error("User not found"));
    }, 500);
  });

async function main() {
  const user = await getUser(1);
  console.log(user.name);

  try {
    await getUser(2);
  } catch (err) {
    console.log(err.message);
  }
}

main();
