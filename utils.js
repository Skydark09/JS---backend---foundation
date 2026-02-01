////=====Day 1 =====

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

// ===== Day 2 ===
// rotate array
let arr4 = [12, 45, 23, 67, 34, 89, 10, 5, 78, 56];
const arrayRotate = (arr4)=>{
  let lastel = arr4.pop()
  arr4.unshift(lastel)
  return arr4
};
console.log(arrayRotate(arr4));

// count vowels in string
let str4 = "Hello World";
const countVowels = (string)=>{
  let count = 0;
  for(let vowl of string){
    if('aeiouAEIOU'.includes(vowl)){
      count++;
    } 
  }
    return count;
};
console.log(countVowels(str4));

let str5 = "hello world";
let words = str5.split(" ");
const capitalizeWords = (words)=>{
  let capitalized = words.map(word => word.charAt(0).toUpperCase() + word.slice(1));
  return capitalized.join(" ");
};
console.log(capitalizeWords(words));