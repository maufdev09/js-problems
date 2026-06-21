// problem 41

// function TwoSum(Input, target) {
//   const hashMap = new Map();

//   for (let i = 0; i < Input.length; i++) {
//     const current = Input[i];
//     let needValue = target - current;

//     if (hashMap.has(needValue)) {
//       return [hashMap.get(needValue), i];
//     }
//     hashMap.set(current, i);
//   }

//   return [];
// }

// const Input = [2, 7, 11, 15];
// const target = 9;
// console.log(TwoSum(Input, target));

// problem 42

function isAnagram(str1, str2) {
  const soerted1 = str1.split("").sort().join();
  const soerted2 = str2.split("").sort().join();

  return soerted1 === soerted2;
}

console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));
