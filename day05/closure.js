//-----A closure is a function that remembers the variables around it, even after the outer function has finished.

function makeCounter() {
  let count = 0;

  return function () {
    count = count + 1;
    return count;
  };
}

const counterA = makeCounter();
console.log(counterA());
console.log(counterA());
console.log(counterA());

const counterB = makeCounter();
console.log(counterB());