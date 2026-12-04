```js
// 1) Person

class Person {
    constructor(name, age, country) {
        this.name = name;
        this.age = age;
        this.country = country;
    }

    introduce() {
        console.log(`Hello my name is ${this.name}, i am ${this.age} years old and I am from ${this.country}`);
    }
}

const person1 = new Person("Luka", 15, "Georgia");
const person2 = new Person("Nika", 16, "Georgia");
const person3 = new Person("Giorgi", 17, "Georgia");
const person4 = new Person("Ana", 15, "Georgia");
const person5 = new Person("Saba", 16, "Georgia");

person1.introduce();
person2.introduce();
person3.introduce();
person4.introduce();
person5.introduce();


// 2) Rectangle

class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }

    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}

const rectangle1 = new Rectangle(10, 5);
const rectangle2 = new Rectangle(7, 4);
const rectangle3 = new Rectangle(8, 6);

console.log(rectangle1.getArea());
console.log(rectangle1.getPerimeter());

console.log(rectangle2.getArea());
console.log(rectangle2.getPerimeter());

console.log(rectangle3.getArea());
console.log(rectangle3.getPerimeter());


// 3) Book

class Book {
    constructor(title, pages, year) {
        this.title = title;
        this.pages = pages;
        this.year = year;
    }

    getBookInfo() {
        if (this.pages > 300) {
            return `This book is called ${this.title}, it has ${this.pages} pages and was released in ${this.year}.`;
        }
    }
}

const book1 = new Book("Harry Potter", 400, 1997);
const book2 = new Book("The Hobbit", 310, 1937);
const book3 = new Book("The Little Prince", 120, 1943);

console.log(book1.getBookInfo());
console.log(book2.getBookInfo());
console.log(book3.getBookInfo());


// 4) Student

class Student {
    constructor(name, score) {
        this.name = name;
        this.score = score;
    }

    checkResult() {
        if (this.score >= 75) {
            return `Student ${this.name} successfully passed the exam with a score of ${this.score}`;
        } else {
            return `Student ${this.name} failed the exam with a score of ${this.score}`;
        }
    }
}

const student1 = new Student("Luka", 90);
const student2 = new Student("Nika", 70);
const student3 = new Student("Giorgi", 80);

console.log(student1.checkResult());
console.log(student2.checkResult());
console.log(student3.checkResult());
```
