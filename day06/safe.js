const user = { name: "Ada", address: { city: "Lagos" } };
const guest = { name: "Guest" };

console.log(guest.address?.city);          // undefined, no crash
console.log(guest.address?.city ?? "Unknown"); // Unknown


//?. (optional chaining): if what's before it is undefined or null, stop and return undefined instead of crashing.
//?? (nullish coalescing): use the right side only if the left is undefined or null.