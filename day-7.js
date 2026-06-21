// Problem 31:

function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

function search(query) {
  console.log("searching", query);
}

const debouncedSearch = debounce(search, 300);

debouncedSearch("H");
debouncedSearch("He");
debouncedSearch("Hel");
debouncedSearch("Hell");
debouncedSearch("Hello");

// Problem 32:
function throttle(fn, limit) {
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastCall >= limit) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

function onScroll() {
  console.log("Scrolling...");
}

const throttledScroll = throttle(onScroll, 200);

window.addEventListener("scroll", throttledScroll);

// Problem 33:

function deepClone(obj) {
  // Primitive values
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  // Arrays
  if (Array.isArray(obj)) {
    return obj.map((item) => deepClone(item));
  }

  // Objects
  const clonedObj = {};

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      clonedObj[key] = deepClone(obj[key]);
    }
  }

  return clonedObj;
}

const a = {
  x: {
    y: 1,
  },
};

const b = deepClone(a);

b.x.y = 99;

console.log(a.x.y); // 1
console.log(b.x.y); // 99

// Problem 34:
class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) {
      this.events[event] = [];
    }

    this.events[event].push(listener);
  }

  emit(event, ...args) {
    if (!this.events[event]) return;

    this.events[event].forEach((listener) => {
      listener(...args);
    });
  }

  off(event, listener) {
    if (!this.events[event]) return;

    this.events[event] = this.events[event].filter((l) => l !== listener);
  }
}

const emitter = new EventEmitter();

function greet(name) {
  console.log("Hello " + name);
}

emitter.on("greet", greet);

emitter.emit("greet", "Sara");
// Hello Sara

emitter.off("greet", greet);

emitter.emit("greet", "Sara");
// Nothing happens\\\

// Problem 35:

const result = [1, 2, 3].map((x) => x * 2);

console.log(result);
// [2, 4, 6]

function myMap(arr, callback) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i], i, arr));
  }

  return result;
}
