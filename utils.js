// ====arrayUtil====
// 1.maxNumber
let arr1 = [3, 5, 9, 2, 8];
const maxNumber = (array) => {
  return Math.max(...array);
};
console.log(maxNumber(arr1));

// 2.remove duplicates
let arr2 = [2, 5, 3, 4, 4, 3, 5, 2, 1];
const removeDuplicates = (array) => {
  return [...new Set(array)];
};
console.log(removeDuplicates(arr2));
// 3.sum of array
let arr3 = [2, 4, 6, 8, 10];
const sumOfArray = (array) => {
  return array.reduce((acc, curr) => acc + curr, 0);
};
console.log(sumOfArray(arr3));

// ===string Util====

// 1.reverse string
let str1 = "JavaScript";
const reverseString = (str) => {
  return [...str].reverse().join("");
};
console.log(reverseString(str1));

// 2.character frequency
let str2 = "programming";
const characterFrequency = (string) => {
  const frequency = {};
  for (let char of string) {
    frequency[char] = (frequency[char] || 0) + 1;
  }
  return frequency;
};
console.log(characterFrequency(str2));

// 3.palindrome check
let str3 = "aluu";
const isPalindrome = (string) => {
  const reversed = [...string].reverse().join("");
  return string === reversed;
};
console.log(isPalindrome(str3));
