 import { add, subtract, PI } from "./mathUtils.js";
import MyUser from "./User.js";
import { count, increment } from "./counter.js";

console.log(add(10, 5));
console.log(subtract(10, 5));
console.log(PI);

const user1 = new MyUser("Luka", 15);
user1.greet();

console.log(count);

increment();
console.log(count);

increment();
console.log(count);

increment();
console.log(count);