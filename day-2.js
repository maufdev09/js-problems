// Problem 6

function reverseString(validString) {
  return validString.split("").reverse().join("");
}

let validString = "hello";
let reversedString = reverseString(validString);

console.log(reversedString);

// problem 7

function countVowel(validString) {
  let stringArray = validString.split("");
  let vowelCount = 0;

  for (let index = 0; index < stringArray.length; index++) {
    const element = stringArray[index];
    if (
      element == "a" ||
      element == "e" ||
      element == "i" ||
      element == "o" ||
      element == "u"
    ) {
      vowelCount += 1;
    }
  }

  return vowelCount;
}

let validString = "javascript";
let totalVowel = countVowel(validString);

console.log(totalVowel);

problem8;

function PalindromeCheck(validString) {
  let reverseFunction = validString.split("").reverse().join("");

  console.log(reverseFunction);

  if (reverseFunction == validString) {
    return true;
  }

  return false;
}

let validString = "hello";
let isPalindrome = PalindromeCheck(validString);

console.log(isPalindrome);

// problem 9

function CapitalizeFirstLetter(validString) {
  return validString
    .split("")
    .map((i) => i.toUpperCase())
    .join("");
}

let validString = "hello";
let CapitalizedFirstLetter = CapitalizeFirstLetter(validString);

console.log(CapitalizedFirstLetter);

// problem 10

function CountOccurrences(validString, char) {
  return validString.split(char).length - 1;
}

let validString = "banana";
let CountOccurrencesCharacter = CountOccurrences(validString, "a");

console.log(CountOccurrencesCharacter);
