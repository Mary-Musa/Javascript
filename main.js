


// let num = Number(prompt("Enter any number"));

// let isEven = num % 2 === 0? `${num} is even`:`${num} is odd`;

// console.log(isEven);

// for (let i = 1; i <= 30; i++) {
//     const output =
//         (i % 3 === 0 && i % 5 === 0) ? "FizzBuzz" :
//         i % 3 === 0 ? "Fizz" :
//         i % 5 === 0 ? "Buzz" :
//         i;

//     console.log(output);
// }


// let num = Number(prompt("Enter a number"));


// if(num % 2 === 0){

//     console.log(`${num} is an even number`);

// }else if(num % 2 === 1){

//     console.log(`${num} is an odd number`);

// }else{

//     console.log(`${num}is an invalid number`);
// }



// const score = 60;

// if (score >= 90 && score <= 100) {
//   console.log('Grade: A');
// } else if (score >= 80 && score <= 90) {
//   console.log('Grade: B');
// } else if (score >= 70 && score <= 80) {
//   console.log('Grade: C');
// } else if (score >=0 && score <=70 ){
//   console.log('Grade: D or below');
// }else{
//     console.log('invalid score')
// }


// const traficlight = 'yellow';


// switch(traficlight){

//     case 'red':
//         console.log('stop');
//         break;
//     case 'yellow':
//         console.log('caution');
//         break;

//     case 'green':

//         console.log('go');

//         break;

//     default:

//        console.log('unknown signal:Treat as a 4 way stop');
// }



//convert the score to use switch case instead of if else statement

// const marks = 60;

// switch (true) {

//     case marks >= 90 && marks <= 100:
//         console.log("Grade A");
//         break;

//     case marks >= 80:
//         console.log("Grade B");
//         break;

//     case marks >= 60:
//         console.log("Grade C");
//         break;

//     case marks >= 50:
//         console.log("Grade D");
//         break;

//     case marks >= 0:
//         console.log("Grade F");
//         break;
 
//     default:
//         console.log("Invalid Grade");
// }


//day 3 assignment on building a calculator



// let num1 = Number(prompt("Enter first number:"));
// let num2 = Number(prompt("Enter second number:"));

// let operator = prompt("Enter operator (+, -, *, /, %)");

// let result;

// if (operator === "+") {
//     result = num1 + num2;

// } else if (operator === "-") {
//     result = num1 - num2;

// } else if (operator === "*") {
//     result = num1 * num2;

// } else if (operator === "/") {

//     if (num2 === 0) {
//         result = "Cannot divide by zero";
//     } else {
//         result = num1 / num2;
//     }

// } else if (operator === "%") {
//     result = num1 % num2;

// } else {
//     result = "Invalid operator";
// }

// console.log(result);



// loops


for (let num = 0; num <= 100; num++) {

    if (num < 2) {
        console.log(num); 
        continue;
    }

    let isPrime = true;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) continue;

    console.log(num);
}


// for (let num = 0; num <= 100; num++) {

//     if (num < 2) continue; // skip 0 and 1 completely

//     let isPrime = true;

//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             isPrime = false;
//             break;
//         }
//     }

//     if (!isPrime) continue; // skip non-primes

//     console.log(num); // print only primes
// }









