//TO find sum of n digits
export function sum(n) {
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum = sum + i;
    }
    return sum;
}


//To print multiplication table
export function table(number) {
    let table = [];
    console.log("the table of " + number);
    for (let i = 1; i <= 10; i++) {
        console.log(number + "*" + i + "=" + number * i);
    }
    return table;
}

//To find sum of its digit
export function sumOfDigit(number) {
    let sum = 0;
    let reminder;

    while (number > 0) {
        reminder = number % 10;
        sum = sum + reminder;
        number = Math.floor(number / 10);
    }
    return sum;
}


//TO chgeck whether the number is prime or not
export function prime(number) {

    if (number <= 1) {
        return false;
    }

    for (let i = 2; i < number; i++) {
        if (number % i == 0) {
            return false;
        }
    }
    return true;
}


//TO find the factor of number
export function factor(number) {
    let factor = [];
    let index = 0;

    for (let i = 1; i <= number; i++) {
        if (number % i == 0) {
            factor[index] = i;
            index++;
        }
    }
    return factor;
}


//To find the number is armstrong or not
export function armstrong(number) {
    let originalNumber = number;
    let temp = number;
    let sum = 0;
    let digits = String(number).length;
    while (temp > 0) {
        let digit = temp % 10;

        sum = sum + digit ** digits;

        temp = Math.floor(temp / 10);
    }
    return sum == originalNumber;
}