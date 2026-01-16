///////////////////////////////////////////////////////////////////////

// let a=num(prompt("enter a number:"));
// if (a>1){
//     console.log("positive");
// }
// else if(a<1){
//     console.log("negative");
// }
// else {
//     console.log("zero");
// }

//////////////////////////////////////////////////////////////////////

// let a=num(prompt("enter a number:"));
// if (a%2==0){
//     console.log("even");
// }
// else {
//     console.log("odd");
// }
    
/////////////////////////////////////////////////////////////////////

// let age=(prompt("enter your age:"));
// if (age>=18){
//     console.log("you can vote");
// }
// else {
//     console.log("you cannot vote");
// }

/////////////////////////////////////////////////////////////////////

// let a=Number(prompt("enter a number:"));
// let b=Number(prompt("enter another number:"));
// if (a>b){
//     console.log(a+" is greater than ");
// }
// else if (b>a){
//     console.log(b+" is greater than ");
// }

//////////////////////////////////////////////////////////////////////

// let leapYear=Number(prompt("enter a year:"));
// if ((leapYear%4==0 && leapYear%100!=0) || (leapYear%400==0));
//     {
//     console.log(leapYear+" is a leap year");
// }

/////////////////////////////////////////////////////////////////////////

// let day=Number(prompt("enter a day number:"));
// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Invalid day number");
//         break;
// }

//////////////////////////////////////////////////////////////////

// let a=Number(prompt("enter a number:"));
// let b=Number(prompt("enter another number:"));
// let operator=prompt("enter an operator (+, -, *, /):");
// switch(operator){
//     case "+":
//         console.log(a+b);
//         break;
//     case "-":
//         console.log(a-b);
//         break;
//     case "*":
//         console.log(a*b);
//         break;
//     case "/":
//         console.log(a/b);
//         break;
//     default:
//         console.log("Invalid operator");
//         break;
// }

/////////////////////////////////////////////////////////////////////

// let marks=Number(prompt("enter your marks:"));
// switch(true){
//     case (marks>=90 && marks<=100):
//         console.log("A grade");
//         break;
//     case (marks>=80 && marks<90):
//         console.log("B grade");
//         break;
//     case (marks>=70 && marks<80):
//         console.log("C grade");
//         break;
//     case (marks>=60 && marks<70):
//         console.log("D grade");
//         break;
//     case (marks>=0 && marks<60):
//         console.log("F grade");
//         break;
//     default:
//         console.log("Invalid marks");
//         break;
// }

////////////////////////////////////////////////////////////////////////

// let month=Number(prompt("enter a month number:"));
// switch(month){
//     case 1:
//          console.log("January");
//          break;

//     case 2:
//          console.log("February");
//          break;
//     case 3:
//          console.log("March");
//          break;
//     case 4:
//          console.log("April");
//          break;
//     case 5:
//          console.log("May");
//          break;
//     case 6:
//          console.log("June");
//          break;
//     case 7:
//          console.log("July");
//     break;
//     case 8:
//          console.log("August");
//          break;
//     case 9:
//          console.log("September");
//          break;
//     case 10:
//          console.log("October");
//          break;
//     case 11:
//          console.log("November");
//          break;
//     case 12:
//          console.log("December");
//          break;
//     default: console.log("Invalid month number");break;
// }

//////////////////////////////////////////////////////////////////

// let choice=Number(prompt("1.tea\n2.coffee\n3.juice\n4.exit"));
// switch(choice){
//     case 1:
//         console.log("you selected tea");
//         break;
//     case 2:
//         console.log("you selected coffee");
//         break;
//     case 3:
//         console.log("you selected juice");
//         break;
//     case 4:
//         console.log("exiting...");
//         break;
//     default:
//         console.log("invalid choice");
//         break;
// }

///////////////////////////////////////////////////////////////////

// let num = 4567;
// let count = 0;

// while (num > 0) {
//   count++;
//   num = Math.floor(num / 10);
// }

// console.log(count); 

////////////////////////////////////////////////////////////////////

// let num = 123;
// let rev = 0;

// while (num > 0) {
//   let digit = num % 10;
//   rev = rev * 10 + digit;
//   num = Math.floor(num / 10);
// }

// console.log(rev); // 321

////////////////////////////////////////////////////////////////////

// let arr = [1, 2, 3, 4, 6];
// let sum = 0;

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] % 2 === 0) {
//     sum += arr[i];
//   }
// }

// console.log(sum); // 12

////////////////////////////////////////////////////////////////////

// let arr = [5, 2, 8, 1, 4];
// let smallest = arr[0];

// for (let i = 1; i < arr.length; i++) {
//   if (arr[i] < smallest) {
//     smallest = arr[i];
//   }
// }

// console.log(smallest); // 1

////////////////////////////////////////////////////////////////////

// let num = 121;
// let temp = num;
// let rev = 0;

// while (temp > 0) {
//   let digit = temp % 10;
//   rev = rev * 10 + digit;
//   temp = Math.floor(temp / 10);
// }

// if (num === rev) {
//   console.log("Palindrome");
// } else {
//   console.log("Not Palindrome");
// }

//////////////////////////////////////////////////////////////////////

// let str = "education";
// let count = 0;

// for (let i = 0; i < str.length; i++) {
//   let ch = str[i];
//   if (
//     ch == 'a' || ch == 'e' || ch == 'i' ||
//     ch == 'o' || ch == 'u'
//   ) {
//     count++;
//   }
// }

// console.log(count); // 5

///////////////////////////////////////////////////////////////////////

// let arr = [1, 2, 2, 3, 4, 3];
// let unique = [];
// let uIndex = 0;

// for (let i = 0; i < arr.length; i++) {
//   let found = false;

//   for (let j = 0; j < uIndex; j++) {
//     if (arr[i] === unique[j]) {
//       found = true;
//       break;
//     }
//   }

//   if (!found) {
//     unique[uIndex] = arr[i];
//     uIndex++;
//   }
// }

// console.log(unique); // [1, 2, 3, 4]

////////////////////////////////////////////////////////////////////////

// let arr = [1, 2, 2, 3, 1];
// let visited = [];

// for (let i = 0; i < arr.length; i++) {
//   let alreadyCounted = false;

///////////////////////////////////////////////////////////////////////

//   for (let v = 0; v < visited.length; v++) {
//     if (arr[i] === visited[v]) {
//       alreadyCounted = true;
//       break;
//     }
//   }

/////////////////////////////////////////////////////////////////////

//   if (!alreadyCounted) {
//     let count = 0;
//     for (let j = 0; j < arr.length; j++) {
//       if (arr[i] === arr[j]) {
//         count++;
//       }
//     }
//     visited[visited.length] = arr[i];
//     console.log(arr[i] + " → " + count);
//   }
// }

////////////////////////////////////////////////////////////////////////

// let n = 4;

// for (let i = 1; i <= n; i++) {
//   let line = "";
//   for (let j = 1; j <= i; j++) {
//     line += j;
//   }
//   console.log(line);
// }

/////////////////////////////////////////////////////////////////////////

// let arr = [10, 5, 20, 8];
// let largest = -Infinity;
// let second = -Infinity;

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] > largest) {
//     second = largest;
//     largest = arr[i];
//   } else if (arr[i] > second && arr[i] !== largest) {
//     second = arr[i];
//   }
// }

// console.log(second); 

/////////////////////////////////////////////////////////////////////////////////


////////////////////NEW//////////////////////////

// function checkEvenOdd(num) {
//     if (num % 2 === 0)
//         console.log("Even");
//     else
//         console.log("Odd");
// }


//////////////////////////////////////////////////////

// function findSquare(num) {
//     return num * num;
// }

////////////////////////////////////////////////////

// function addNumbers(a, b) {
//     return a + b;
// }

///////////////////////////////////////////

// function findLargest(a, b) {
//     if (a > b)
//         console.log(a + " is greater");
//     else if (b > a)
//         console.log(b + " is greater");
//     else
//         console.log("Both are equal");
// }

/////////////////////////////////////////////

// function checkVote(age) {
//     if (age >= 18)
//         console.log("Eligible to vote");
//     else
//         console.log("Not eligible to vote");
// }

/////////////////////////////////////////////////

// function celsiusToFahrenheit(c) {
//     return (c * 9/5) + 32;
// }

////////////////////////////////////

// function findFactorial(n) {
//     let fact = 1;
//     for (let i = 1; i <= n; i++) {
//         fact *= i;
//     }
//     return fact;
// }

/////////////////////////////////////////

// function checkNumberType(num) {
//     if (num > 0)
//         console.log("Positive");
//     else if (num < 0)
//         console.log("Negative");
//     else
//         console.log("Zero");
// }

////////////////////////////////////////


// function printNumbers(n) {
//     for (let i = 1; i <= n; i++) {
//         console.log(i);
//     }
// }

//////////////////////////////////////////////////

// function checkPalindrome(num) {
//     let original = num;
//     let rev = 0;

//     while (num > 0) {
//         let digit = num % 10;
//         rev = rev * 10 + digit;
//         num = Math.floor(num / 10);
//     }

//     if (rev === original)
//         console.log("Palindrome");
//     else
//         console.log("Not Palindrome");
// }

/////////////////////////////////////

// function findArea(length, breadth) {
//     return length * breadth;
// }

///////////////////////////

// function checkLeapYear(year) {
//     if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0)
//         console.log("Leap Year");
//     else
//         console.log("Not a Leap Year");
// }

//////////////////////////////

// function reverseNumber(num) {
//     let rev = 0;
//     while (num > 0) {
//         let digit = num % 10;
//         rev = rev * 10 + digit;
//         num = Math.floor(num / 10);
//     }
//     return rev;
// }

//////////////////////


// function sumOfDigits(num) {
//     let sum = 0;
//     while (num > 0) {
//         sum += num % 10;
//         num = Math.floor(num / 10);
//     }
//     return sum;
// }

//////////////////////////

// function checkPrime(num) {
//     if (num <= 1) {
//         console.log("Not Prime");
//         return;
//     }

//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             console.log("Not Prime");
//             return;
//         }
//     }
//     console.log("Prime");
// }

///////////////////////////////////////////

// function minutesToSeconds(minutes) {
//     return minutes * 60;
// }

///////////////////////////////////

// function calculateSI(P, R, T) {
//     return (P * R * T) / 100;
// }

///////////////////////////////////////

// function countDigits(num) {
//     let count = 0;
//     if (num === 0) return 1;

//     while (num > 0) {
//         count++;
//         num = Math.floor(num / 10);
//     }
//     return count;
// }

////////////////////////

// function findPower(base, exponent) {
//     let result = 1;
//     for (let i = 1; i <= exponent; i++) {
//         result *= base;
//     }
//     return result;
// }

////////////////////////////

// function checkArmstrong(num) {
//     let original = num;
//     let sum = 0;

//     while (num > 0) {
//         let digit = num % 10;
//         sum += digit * digit * digit;
//         num = Math.floor(num / 10);
//     }

//     if (sum === original)
//         console.log("Armstrong Number");
//     else
//         console.log("Not an Armstrong Number");
// }

///////////////////////////////////////