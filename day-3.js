// problem11

function SumofanArray(arr) {
  return arr.reduce((acc, current) => acc + current, 0);
}

const arr = [1, 2, 3, 4, 5];

console.log(SumofanArray(arr));

Problem12;

function MaximumValue(arr) {
  let max = arr[0];

  for (let index = 0; index < arr.length; index++) {
    if (arr[index] > max) {
      max = arr[index];
    }
  }
  return max;
}

const arr = [3, 1, 7, 2, 9];

console.log(MaximumValue(arr));

// problem 13

function RemoveDuplicatesfromArray(arr) {
  return arr.filter((item, i) => {
    return arr.indexOf(item) === i;
  });
}

const arr = [1, 2, 2, 3, 3, 4];
console.log(arr.indexOf(2));

console.log(RemoveDuplicatesfromArray(arr));

// problem 14

function FlattenaNestedArray(arr) {
  return arr.flat();
}

const arr = [1, [2, 3], [4, 5]];

console.log(FlattenaNestedArray(arr));

// problem 15

function chunkArray(arr, size) {
  const chunked = [];

  let index = 0;

  while (index < arr.length) {
    const chunk = arr.slice(index, index + size);

    chunked.push(chunk);

    index += size;
  }

  return chunked;
}

const arr = [1, 2, 3, 4, 5];

console.log(chunkArray(arr, 2));
