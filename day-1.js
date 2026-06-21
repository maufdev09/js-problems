const swap = (a, b) => {
  return [b, a];
};

let a = 10;
let b = 20;

[a, b] = swap(a, b);

console.log(a, b);

function rt(n) {
  if (n % 2 == 0) {
    return true;
  }
  return false;
}

console.log(rt(10));

function getLargest(a, b, c) {
  if (a >= b && a >= c) {
    return a;
  } else if (b >= a && b >= c) {
    return b;
  }
  return c;
}

console.log(getLargest(10, 20, 30));

function Farhenheit(a) {
  return (a * 9) / 5 + 32;
}

console.log(Farhenheit(100));

function isNegetive(n) {
  if (n < 0) {
    return "Negative";
  } else if (n > 0) {
    return "Positive";
  } else {
    return "Zero";
  }
}

console.log(isNegetive(-10));
