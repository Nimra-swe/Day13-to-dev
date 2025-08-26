// 1 Print numbers 1 to 10.
for(let i=1; i<=10; i++){
    console.log(i);
}


// 2: Print even numbers from 2 to 20.
for(let i=2; i<=20; i++){
    if(i%2===0){
        console.log(i)  
    }
}

// 3: Print the table of 5 up to 5 × 10.
for(let i=1; i<=10; i++){
   console.log(`5 x ${i} = ${5 * i}`); 
}

//  4:Find the sum of numbers 1 to 50.
//   let sum = 0;
//   for(let i=1; i<=50; i++){
//      sum +=i;
//  }
//  console.log("Sum of numbers from 1 to 50 is:", sum);

  let subtract = 0;
  for(let i=1; i<=50; i++){
     subtract -=i;
 }
 console.log("Subtract of numbers from 1 to 50 is:", subtract);

//  5:const arr = ["a","b","c","d","e"];
// Print the items in reverse order using indexes.
const arr = ["a","b","c","d","e"];
for (let i =arr.length-1; i>=0; i--){
    console.log(arr[i]);
}

//////////////For of loop/////////////
// 1:const fruits = ["apple","banana","mango","orange","grapes"];
const fruits = ["apple","banana","mango","orange","grapes"];
for (const fruit of fruits){
    console.log(fruit);
}

//2: const nums = [3, 5, 7, 2, 8];
// Print the sum of all numbers using for...of.
const nums = [3, 5, 7, 2, 8];
let sum = 0;
for (const num of nums) {
  sum +=num;
}
console.log("Sum of numbers:", sum);

// 3:const word = "hello";
// Print each character on a new line using for...of.
const word = "hello";
for (const char of word) {
  console.log(char);
}

// 4:const prices = [100, 250, 80, 60];
// Using for...of, print each price with 10% tax added (just print, don’t create a new array).
prices = [100, 250, 80, 60];
for(price of prices ){
  let TenpercentTax =price*10/100
      price+=TenpercentTax;
      console.log("updated price with 10% tax added",price)
}


// const scores = [12, 5, 18, 30, 7, 15];
//  Using for...of, count how many scores are ≥ 10 and print the count.
const scores = [12, 5, 18, 30, 7, 15];
let count = 0;

for (const score of scores) {
  if (score >= 10) {
    count++;
  }
}
console.log("Count of scores ≥ 10:", count);
            ////////////////map()/////////////////
// const nums = [1, 2, 3, 4, 5];
// Return a new array with each number doubled.


// const names = ["nimra","saad","ali","zoya"]; Return a new array with each name capitalized (e.g., "Nimra").
const names = ["nimra", "saad", "ali", "zoya"];
const capitalized = names.map(name => 
  name.charAt(0).toUpperCase() + name.slice(1)
);
console.log(capitalized);

// const celsius = [0, 10, 20, 30]; 
// Return a new array converted to Fahrenheit (C * 9/5 + 32).
const celsius = [0, 10, 20, 30];
const fahrenheit = celsius.map(temp => (temp * 9/5) + 32);
console.log(fahrenheit);

            /////////////////filter()//////////////
// / const words = ["sun","planet","sky","universe","star"];
//  Return a new array with words of length ≤ 3.
 const words = ["sun", "planet", "sky", "universe", "star"];
 const shortWords = words.filter(word => word.length <= 3);
 console.log(shortWords);

// // const temps = [12, 28, 35, 40, 18, 31];
// //  Return a new array with temperatures > 30.
 const temps = [12, 28, 35, 40, 18, 31];
 const hotTemps = temps.filter(temp => temp > 30);
 console.log(hotTemps);

//  const numbers = [3, 6, 9, 10, 12, 14, 15]; 
//  Return a new array with numbers that are multiples of 3.
 const numbers = [3, 6, 9, 10, 12, 14, 15];
 const multiplesOf3 = numbers.filter(num => num % 3 === 0);
 console.log(multiplesOf3);

////////////Arrays Practise////////////
// Create an array of 5 fruits. Print the first and last fruit.
const fruite = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
console.log("First fruite:", fruite[0]);
console.log("Last fruite:",fruite[4]);

// Given const numbers = [2, 4, 6, 8, 10]; 
// Print the length of the array.
const num = [2, 4, 6, 8, 10]; 
console.log(num.length);

// Add "Mango" to the end of the array:
// const fruits = ["Apple", "Banana"];
const fruit = ["Apple", "Banana"];
fruit.push("Mango");
console.log(fruit);

// Remove the first element from const colors = ["Red", "Green", "Blue"];
const colors = ["Red", "Green", "Blue"];
colors.shift();
console.log(colors);

// Reverse the array ["a", "b", "c", "d"].
const letter = ["a", "b", "c", "d"];
letter.reverse();
console.log(letter);

// const nums = [1, 2, 3, 4, 5];
// Create a new array with each number squared.
const nume = [1, 2, 3, 4, 5];
const squared = nume.map(nume => nume * nume);
console.log(squared);

// Merge two arrays: ["Ali", "Sara"] and ["Ahmed", "Zara"].
const arr1 = ["Ali", "Sara"];
const arr2 = ["Ahmed", "Zara"];
const merged = arr1.concat(arr2);
console.log(merged);

// Find the maximum number in [12, 45, 7, 23, 89, 34].
const number = [12, 45, 7, 23, 89, 34];
const maxNum = Math.max(...number);
console.log("Maximum number:", maxNum);

// Check if "Banana" exists in ["Apple", "Orange", "Banana"].
const fruitss = ["Apple", "Orange", "Banana"];
const hasBanana = fruitss.includes("Banana");
console.log(hasBanana);