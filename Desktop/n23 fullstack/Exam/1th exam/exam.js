//---- 01 ----//
// function intersection(arr1, arr2) {
//     const set1 = new Set(arr1);
//     const set2 = new Set(arr2);
//     const result = [];
//     for (const item of set1) {
//         if (set2.has(item)) {
//             result.push(item);
//         }
//     }
//     return result;
// }
// console.log(intersection([5, 7, 8, 10, 2], [7, 5, 9, 2, 56]));



//---- 02 ----//
// function findDuplicates(arr) {
//     const seen = new Set();
//     const duplicates = new Set();
//     for (const item of arr) {
//         if (seen.has(item)) {
//             duplicates.add(item);
//         } else {
//             seen.add(item);
//         }
//     }
//     return Array.from(duplicates);
// }
// console.log(findDuplicates([1, 2, 2, 3, 3, 4, 5])); 



//---- 03 ----//
// function formatPhoneNumber(arr) {
//     if (arr.length !== 10) {
//         throw new Error("Input array must contain exactly 10 digits.");
//     }
//     return `(${arr.slice(0, 3).join('')}) ${arr.slice(3, 6).join('')}-${arr.slice(6).join('')}`;
// }
// console.log(formatPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 1]));



//---- 04 ----//
// function sumOfDigits(num) {
//     if (typeof num !== 'number' || num < 0) {
//         throw new Error("Input must be a non-negative integer.");
//     }
//     const digits = String(num).split('').map(Number);
//     return digits.reduce((sum, digit) => sum + digit, 0);
// }
// console.log(sumOfDigits(123456789));



//---- 05 ----//
// function uniqueElements(arr) {
//     const elementCount = {};
//     const result = [];
//     for (const item of arr) {
//         elementCount[item] = (elementCount[item] || 0) + 1;
//     }
//     for (const item in elementCount) {
//         if (elementCount[item] === 1) {
//             result.push(Number(item));
//         }
//     }
//     return result;
// }
// console.log(uniqueElements([5, 4, 8, 7, 5, 8, 2, 4]));



//---- 06 ----//
// function findPalindromes(arr) {
//     return arr.filter(word => {
//         const lowerCaseWord = word.toLowerCase();
//         return lowerCaseWord === lowerCaseWord.split('').reverse().join('');
//     });
// }
// console.log(findPalindromes(['olma', 'non', 'kitob', 'alla', 'tut', 'qol'])); 



//---- 07 ----//
// function createAcronym(input) {
//     const words = input.split(' ');
//     const acronym = words.map(word => word.charAt(0).toUpperCase()).join('');
//     return acronym;
// }
// console.log(createAcronym("Birlashgan millatlar Tashkiloti"));



//---- 08 ----//
// function reverseWords(str) {
//     return str.split(' ').reverse().join(' ');
//   }
//   const input = "Men JavaScript organmoqdaman najot talimda";
//   console.log(reverseWords(input));



//---- 09 ----//
// function isNumericString(str) {
//     return /^\d+$/.test(str);
// }
// console.log(isNumericString("12345"));



//---- 10 ----//
// function sortByAge(arr) {
//     return arr.sort((a, b) => a.age - b.age);
// }
// console.log(sortByAge([{ name: "Ali", age: 22 }, { name: "Vali", age: 19 }, { name: "Sami", age: 25 }]));



//---- 11 ----//
// function toqmi(num) {
//     if (num <= 1) return false;
//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) return false;
//     }
//     return true;
// }
// console.log(toqmi(7));
// console.log(toqmi(10));



//---- 12 ----//
// function secondLargest(arr) {
//     if (!Array.isArray(arr) || arr.length < 2) {
//         throw new Error("Error: Invalid input");
//     }
//     let largest = -Infinity;
//     let secondLargest = -Infinity;
//     for (const num of arr) {
//         if (num > largest) {
//             secondLargest = largest;
//             largest = num;
//         } else if (num > secondLargest && num < largest) {
//             secondLargest = num;
//         }
//     }
//     return secondLargest === -Infinity ? null : secondLargest;
// }
// console.log(secondLargest([3, 5, 7, 2, 8, 9])); 



//---- 13 ----//
// function mostFrequentChar(str) {
//     const charCount = {};
//     let maxCount = 0;
//     let mostFrequent = '';
//     for (const char of str) {
//         charCount[char] = (charCount[char] || 0) + 1;

//         if (charCount[char] > maxCount) {
//             maxCount = charCount[char];
//             mostFrequent = char;
//         }
//     }
//     return mostFrequent;
// }
// console.log(mostFrequentChar("salom dunyo")); 



//---- 14 ----//
// function evenSum(arr) {
//     let sum = 0;
//     for (let num of arr) {
//       if (num % 2 === 0) {
//         sum += num;
//       }
//     }
//     return sum;
//   }
//   const input = [1, 2, 3, 4, 5, 6];
//   console.log(evenSum(input));



//---- 15 ----//
// function extractVowels(input) {
//     const vowels = 'aeiouAEIOU';
//     let result = '';
//     for (const char of input) {
//         if (vowels.includes(char)) {
//             result += char;
//         }
//     }
//     return result;
// }
// console.log(extractVowels("ogabek boymirzayev")); 



//---- 16 ----//
// function rotateArray(arr, k) {
//     if (!Array.isArray(arr) || arr.length === 0 || typeof k !== 'number' || k < 0) {
//         throw new Error("Error: Danggg: ");
//     }
//     const n = arr.length;
//     k = k % n; 
//     return arr.slice(n - k).concat(arr.slice(0, n - k));
// }
// console.log(rotateArray([2, 4, 5, 8, 9, 4], 2));