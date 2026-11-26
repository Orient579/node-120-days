const user = { name: "Ada", age: 30, skills: ["JS", "Node"] };

const text = JSON.stringify(user);
console.log(text);
console.log(typeof text);

const back = JSON.parse(text);
console.log(back.name);
console.log(typeof back);

//---strigify turns anobject to a string and parse turns a string to an object.




