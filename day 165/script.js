// 1) Random number 1-50

function randomNumber() {
    const timer = setInterval(function() {
        const random = Math.floor(Math.random() * 50) + 1;

        console.log(random);

        if (random === 25) {
            console.log("Target found!");
            clearInterval(timer);
        }
    }, 1000);
}

randomNumber();


// 2) Typewriter effect

function typeWriter(text) {
    let index = 0;

    const timer = setInterval(function() {
        console.log(text[index]);

        index++;

        if (index === text.length) {
            clearInterval(timer);
        }
    }, 500);
}

typeWriter("JavaScript is cool!");


// 3) Countdown

function countdown() {
    let number = 10;

    const timer = setInterval(function() {
        console.log(number);

        number--;

        if (number < 0) {
            console.log("Time's up!");
            clearInterval(timer);
        }
    }, 1000);
}

countdown();


// 4) Names

function printNames() {
    const names = ["Luka", "Nika", "Giorgi", "Saba", "Ana"];

    let index = 0;

    const timer = setInterval(function() {
        console.log(names[index]);

        index++;

        if (index === names.length) {
            clearInterval(timer);
        }
    }, 2000);
}

printNames();
```
