// // Problem 26: Destructure and Rename  [Easy]

// const user = { firstName: "Sara", lastName: "Khan", age: 25 };
// const { firstName: name, lastName, age } = user;

// console.log(name, lastName, age);

// Problem 27: Merge Arrays with Spread  [Easy]

// function MergeArrays(array1, array2, array3) {
//   const mergedArray = [...array1, ...array2, ...array3];
//   return mergedArray;
// }

// const array1 = [1, 2];
// const array2 = [3, 4];
// const array3 = [5];

// console.log(MergeArrays(array1, array2, array3));

// Problem 28: Promise Chain  [Medium]

// function delay(ms) {
//   return new Promise((resolve) => {
//     setTimeout(resolve, ms);
//   });
// }

// delay(1000)
//   .then(() => {
//     console.log("1 sec");
//     return delay(2000);
//   })
//   .then(() => {
//     console.log("3,sec");
//   });

//   Problem 29: Async/Await Fetch Simulation

async function getUserData(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: id,
        name: "Test User",
      });
    }, 500);
  });
}

async function main() {
  const user = await getUserData(1);
  console.log(user);
}

main();

//   Problem 30:

const user = {
  profile: null,
};

const city = user?.profile?.address?.city ?? "Unkwon";

console.log(city);
