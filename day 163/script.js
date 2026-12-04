
// 1) Countdown

function countdown(sec) {
    const timer = setInterval(function() {
        console.log(sec);

        sec--;

        if (sec < 0) {
            clearInterval(timer);
        }
    }, 1000);
}

countdown(10);


// 2) Random number until it matches

function findNumber(number) {
    const timer = setInterval(function() {
        const random = Math.floor(Math.random() * 10) + 1;

        console.log(random);

        if (random === number) {
            clearInterval(timer);
        }
    }, 500);
}

findNumber(7);


// 3) ON / OFF

function light() {
    let isOn = false;

    const timer = setInterval(function() {
        if (isOn === false) {
            console.log("[ON]");
            isOn = true;
        } else {
            console.log("[OFF]");
            isOn = false;
        }
    }, 500);
}

light();


// 4) Random number every 3 seconds

const randomTimer = setInterval(function() {
    const random = Math.floor(Math.random() * 100) + 1;

    console.log(random);

    if (random > 90) {
        console.log("The number has been found.");
        clearInterval(randomTimer);
    }
}, 3000);


// 5) Loading

let progress = 0;

const loadingTimer = setInterval(function() {
    progress += 5;

    console.log(`Loading: ${progress}%`);

    if (progress >= 100) {
        console.log("Done!");
        clearInterval(loadingTimer);
    }
}, 200);


// 6) Messages

const messages = [
    "Hello!",
    "How are you?",
    "Have a nice day!"
];

let messageIndex = 0;
let cycle = 0;

const messageTimer = setInterval(function() {
    console.log(messages[messageIndex]);

    messageIndex++;

    if (messageIndex === messages.length) {
        messageIndex = 0;
        cycle++;
    }

    if (cycle === 4) {
        clearInterval(messageTimer);
    }
}, 2000);


// 7) Timer + prompt

let seconds = 0;

const timer = setInterval(function() {
    seconds++;

    console.log(`Seconds: ${seconds}`);

    if (seconds % 5 === 0) {
        const answer = prompt("გსურთ ტაიმერის გაგრძელება?");

        if (answer === "არა") {
            clearInterval(timer);
            console.log("Timer stopped.");
        }
    }
}, 1000);


// 8) Price

let price = 100;

const priceTimer = setInterval(function() {
    const change = Math.floor(Math.random() * 5) + 1;

    const increase = Math.random() < 0.5;

    if (increase) {
        price += change;
    } else {
        price -= change;
    }

    console.log(`Price: $${price}`);

    if (price < 80 || price > 120) {
        clearInterval(priceTimer);
        console.log(`Final price: $${price}`);
    }
}, 1000);
```
