import { sum, table, prime, sumOfDigit, factor, armstrong } from './utility.js'

let number = 153;
let n = 10;

//to find sum of first n terms
console.log("sum of first " + n + " number= " + sum(n));


//To create table of number
console.log(table(number));


//TO find the sum of number
console.log("The sum of its digits :- " + sumOfDigit(number));


//To check whether the number is prime or not
console.log("it is a prime number? " + prime(number));


//To generate factors of number
console.log("The factors of number " + number + " is " + factor(number));


//To chech whether the number is armstrong or not
console.log("The number is armstrong? " + armstrong(number));

