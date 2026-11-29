 
 //..........A class is a blueprint for creating objects that have data and behavior.
 
 class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  greet() {
    return `Hi, I'm ${this.name}`;
  }
}

class Admin extends User {
  constructor(name, email) {
    super(name, email);
    this.role = "admin";
  }

  greet() {
    return `${super.greet()} and I'm an admin`;
  }
}

const u = new User("Ada", "ada@example.com");
const a = new Admin("Tunde", "tunde@example.com");

console.log(u.greet());
console.log(a.greet());
console.log(a.role);
console.log(u.role);

