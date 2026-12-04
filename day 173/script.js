function averageEven(arr) {
    let even = arr.filter(num => num % 2 === 0);
    let sum = even.reduce((total, num) => total + num, 0);
    return sum / even.length;
}

console.log(averageEven([1, 2, 3, 4, 5, 6]));


function countWords(text) {
    return text.trim().split(/\s+/).length;
}

console.log(countWords("I love JavaScript"));


function isPrime(num) {
    if (num < 2) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(isPrime(7));
console.log(isPrime(10));


let words = ["dog", "elephant", "cat", "hippopotamus"];

function longestWord(arr) {
    return arr.reduce((longest, word) => {
        return word.length > longest.length ? word : longest;
    });
}

console.log(longestWord(words));


let arr = [3, 5, 3, 2, 5, 5, 3, 5];

function mostFrequent(arr) {
    let counts = {};
    let maxCount = 0;
    let result = arr[0];

    for (let num of arr) {
        counts[num] = (counts[num] || 0) + 1;

        if (counts[num] > maxCount) {
            maxCount = counts[num];
            result = num;
        }
    }

    return result;
}

console.log(mostFrequent(arr));


let nums = [1, 2, 3, 4, 5, 6, 7, 8];

function countEvenOdd(arr) {
    let even = 0;
    let odd = 0;

    for (let num of arr) {
        if (num % 2 === 0) {
            even++;
        } else {
            odd++;
        }
    }

    return { even, odd };
}

console.log(countEvenOdd(nums));