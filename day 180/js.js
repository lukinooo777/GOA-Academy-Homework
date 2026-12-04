export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}

export const PI = Math.PI;


export default class User {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log(`Hello, my name is ${this.name}`);
    }
}function uppercase(str) {
    return str.toUpperCase();
}

function reverse(str) {
    return str.split("").reverse().join("");
}

module.exports = {
    uppercase,
    reverse
};

import { add, subtract, PI } from "./mathUtils.js";
import MyUser from "./User.js";

console.log(add(10, 5));
console.log(subtract(10, 5));
console.log(PI);

const user1 = new MyUser("Luka", 15);
user1.greet();