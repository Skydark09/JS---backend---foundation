// ===day 3===
// count characters excluding spaces
let str = "Hello, World!";
const countchr = (str)=>{
    let count = 0;
    for(let char of str){
        if(char !== " ") count+=1
    }
    return count;
};
console.log(countchr(str));

// fizzbuzz
let num = 9;
const fizzbuzz = (num)=>{
    if (num % 3 === 0 && num % 5 === 0) {       
        return "FizzBuzz";
    }
    else if (num % 3 === 0) {
        return "Fizz";
    }
    else if (num % 5 === 0) {
        return "Buzz";
    }
    else {
        return num;
    }
};
console.log(fizzbuzz(num));
