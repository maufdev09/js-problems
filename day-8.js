// Problem 36:
function safeJsonParse(str) {
  try {
    return JSON.parse(str);
  } catch (error) {
    return null;
  }
}

console.log(safeJsonParse('{"a":1}'));

console.log(safeJsonParse("bad json"));
// Problem 37:
async function retry(fn, times) {
  for (let i = 0; i < times; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === times - 1) {
        throw error;
      }
    }
  }
}

let attempts = 0;

async function unstableFetch() {
  attempts++;

  if (attempts < 3) {
    throw new Error("Failed");
  }

  return "Success!";
}

retry(unstableFetch, 3)
  .then((result) => console.log(result))
  .catch((error) => console.log(error.message));

// Problem 38:
function myPromiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let completed = 0;

    if (promises.length === 0) {
      resolve([]);
      return;
    }

    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((value) => {
          results[index] = value;
          completed++;

          if (completed === promises.length) {
            resolve(results);
          }
        })
        .catch((error) => {
          reject(error);
        });
    });
  });
}

const p1 = Promise.resolve(1);
const p2 = Promise.resolve(2);
const p3 = Promise.resolve(3);

myPromiseAll([p1, p2, p3])
  .then((results) => console.log(results))
  .catch((error) => console.log(error));

// Problem 39:
function flattenObject(obj, parentKey = "", result = {}) {
  for (let key in obj) {
    const newKey = parentKey ? `${parentKey}.${key}` : key;

    if (
      typeof obj[key] === "object" &&
      obj[key] !== null &&
      !Array.isArray(obj[key])
    ) {
      flattenObject(obj[key], newKey, result);
    } else {
      result[newKey] = obj[key];
    }
  }

  return result;
}

const obj = {
  a: {
    b: {
      c: 1,
    },
  },
};

console.log(flattenObject(obj));

// Problem 40:
function groupBy(arr, key) {
  return arr.reduce((acc, item) => {
    const groupKey = item[key];

    if (!acc[groupKey]) {
      acc[groupKey] = [];
    }

    acc[groupKey].push(item);

    return acc;
  }, {});
}

const data = [
  { type: "fruit", name: "apple" },
  { type: "veg", name: "carrot" },
  { type: "fruit", name: "mango" },
];

console.log(groupBy(data, "type"));
