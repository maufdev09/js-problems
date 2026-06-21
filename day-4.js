// problem 16 :  Count Object Properties

function CountObjecProperties(obj) {
  return Object.keys(obj).length;
}

const obj = { a: 1, b: 2, c: 3 };

console.log(CountObjecProperties(obj));

// Problem 17: Merge Two Objects

function MergeTwoObjects(obj1, obj2) {
  return { ...obj1, ...obj2 };
}

const obj1 = { a: 1 };
const obj2 = { b: 2 };

console.log(MergeTwoObjects(obj1, obj2));

// Problem 18: FizzBuzz  [Easy]

function FizzBuzz(n) {
  if (n % 3 == 0 && n % 5 == 0) {
    console.log("FizzBuzz");
  } else if (n % 3 == 0) {
    console.log("Buzz");
  } else if (n % 5 == 0) {
    console.log("Fizz");
  } else {
    console.log(" n is not multiplies of 3 and 5");
  }
}

FizzBuzz(5);

// Problem 19: Invert an Object  [Easy]

function InvertanObject(obj) {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    acc[value] = key;
    return acc;
  }, {});
}

const obj = { a: 1, b: 2, c: 3 };

console.log(InvertanObject(obj));

// Problem 20: Find Duplicate Values in Array of Objects  [Medium]

function findDuplicateNames(arr) {
  const counts = arr.reduce((acc, item) => {
    acc[item.name] = (acc[item.name] || 0) + 1;
    return acc;
  }, {});
  return Object.keys(counts).filter((name) => counts[name] > 1);
}

const arr = [{ name: "Ali" }, { name: "Sara" }, { name: "Ali" }];

console.log(findDuplicateNames(arr));
