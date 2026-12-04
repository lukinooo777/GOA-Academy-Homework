// 1) Promise არის JavaScript-ის ობიექტი,
// რომელიც გამოიყენება ისეთი ოპერაციების დროს,
// რომელთა შედეგიც მომავალში მივიღებთ.
//
// მაგალითად: API-დან მონაცემების წამოღება,
// ფაილის წაკითხვა ან სხვა ასინქრონული ოპერაცია.
//
// Promise-ს აქვს 3 მდგომარეობა:
//
// 1. pending - Promise ჯერ დასრულებული არ არის.
// 2. fulfilled - Promise წარმატებით შესრულდა.
// 3. rejected - Promise შეცდომით დასრულდა.
//
// Promise-ის შექმნისას ვიყენებთ new Promise-ს.
//
// resolve() ნიშნავს, რომ ოპერაცია წარმატებით დასრულდა.
// reject() ნიშნავს, რომ ოპერაცია შეცდომით დასრულდა.
//
// .then() გამოიყენება მაშინ, როდესაც Promise წარმატებით შესრულდება.
// მასში შეგვიძლია მივიღოთ resolve()-ით დაბრუნებული შედეგი.
//
// .catch() გამოიყენება მაშინ, როდესაც Promise rejected მდგომარეობაში გადავა.
// მასში შეგვიძლია დავამუშაოთ შეცდომა.
//
// .finally() სრულდება ნებისმიერ შემთხვევაში,
// Promise წარმატებით შესრულდება თუ შეცდომით დასრულდება.
//
// მაგალითი:

const promise = new Promise((resolve, reject) => {
    let success = true

    if (success) {
        resolve("ოპერაცია წარმატებით შესრულდა")
    } else {
        reject("რაღაც შეცდომაა")
    }
})

promise
    .then((result) => {
        console.log(result)
    })
    .catch((error) => {
        console.log(error)
    })
    .finally(() => {
        console.log("Promise დასრულდა")
    })


// 2) Promise.all გამოიყენება რამდენიმე Promise-ის
// ერთად დასამუშავებლად.
//
// Promise.all() ელოდება ყველა Promise-ის დასრულებას
// და შედეგებს აბრუნებს ერთ მასივში.
//
// თუ ყველა Promise წარმატებით შესრულდა,
// Promise.all გადავა fulfilled მდგომარეობაში.
//
// თუ თუნდაც ერთი Promise ჩავარდა,
// Promise.all გადავა rejected მდგომარეობაში.
//
// ამიტომ Promise.all სასარგებლოა მაშინ,
// როდესაც რამდენიმე Promise-ის შედეგი ერთად გვჭირდება.
//
// მაგალითად:

const promise1 = Promise.resolve("პირველი")
const promise2 = Promise.resolve("მეორე")
const promise3 = Promise.resolve("მესამე")

Promise.all([promise1, promise2, promise3])
    .then((results) => {
        console.log(results)
    })
    .catch((error) => {
        console.log(error)
    })


// 3) ვქმნით getProduct ფუნქციას.
// ფუნქციას გადაეცემა success არგუმენტი.
//
// ფუნქცია აბრუნებს Promise-ს.
//
// თუ success === true,
// resolve()-ით ვაბრუნებთ პროდუქტის ობიექტს.
//
// თუ success === true არ არის,
// reject()-ით ვაბრუნებთ error ობიექტს.

function getProduct(success) {
    return new Promise((resolve, reject) => {

        if (success === true) {
            resolve({
                title: "Laptop",
                description: "Powerful laptop",
                price: 1500,
                stock: 10
            })
        } else {
            reject({
                status: 404,
                message: "Product not found"
            })
        }

    })
}


// getProduct-ის წარმატებული შემთხვევა

getProduct(true)
    .then((product) => {
        console.log("Success:", product)
    })
    .catch((error) => {
        console.log("Error:", error)
    })


// getProduct-ის შეცდომის შემთხვევა

getProduct(false)
    .then((product) => {
        console.log("Success:", product)
    })
    .catch((error) => {
        console.log("Error:", error)
    })


// 4) ვქმნით მინიმუმ 5 Promise-ს.

const promiseA = Promise.resolve("Promise A")
const promiseB = Promise.resolve("Promise B")
const promiseC = Promise.resolve("Promise C")
const promiseD = Promise.resolve("Promise D")
const promiseE = Promise.resolve("Promise E")


// Promise.all იღებს ყველა Promise-ს მასივში
// და ელოდება მათ შედეგებს.
//
// ყველა Promise წარმატებით შესრულების შემდეგ
// შედეგები გადაეცემა .then()-ს.

Promise.all([
    promiseA,
    promiseB,
    promiseC,
    promiseD,
    promiseE
])
    .then((results) => {
        console.log("ყველა Promise-ის შედეგი:")
        console.log(results)
    })
    .catch((error) => {
        console.log("შეცდომა:", error)
    })