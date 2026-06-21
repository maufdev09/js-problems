// 1

function FactorialRecursive(n) {
  if (n <= 1) {
    return 1;
  }

  return n * FactorialRecursive(n - 1);
}

const n = 5;
console.log(FactorialRecursive(n));

// 2

function fibonacci(n) {
  if (n <= 1) return n;

  let prev = 0;
  let curr = 1;

  for (let i = 2; i <= n; i++) {
    let next = prev + curr;
    prev = curr;
    curr = next;
  }

  return curr;
}

console.log(fibonacci(6));

// 3
function makeCounter() {
  let count = 0;

  return {
    increment() {
      count++;
    },
    decrement() {
      count--;
    },
    getCount() {
      return count;
    },
  };
}

const c = makeCounter();

c.increment();
c.increment();

console.log(c.getCount());
c.decrement();
console.log(c.getCount());

// 4

function curry(fn) {
  return function (a) {
    return function (b) {
      return fn(a, b);
    };
  };
}

const add = curry((a, b) => a + b);

console.log(add(2)(3));

// 5

function memorize(fn) {
  const cache = {};

  return function (arg) {
    if (cache[arg] !== undefined) {
      console.log("Form Cache");
      return cache[arg];
    }

    console.log("Compute");

    const result = fn(arg);
    cache[arg] = result;
    return result;
  };
}

const memoADD = memorize((n) => n + 10);

console.log(memoADD(5));
console.log(memoADD(5));
