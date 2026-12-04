// 1) ორი Promise
// ერთი წარმატებით შესრულდება, მეორე უარყოფილი იქნება

const promise1 = Promise.resolve("Success!")
const promise2 = Promise.reject("Error!")

// ცალ-ცალკე დამუშავება

promise1
    .then((result) => console.log(result))
    .catch((error) => console.log(error))

promise2
    .then((result) => console.log(result))
    .catch((error) => console.log(error))


// ორივეს ჯგუფურად დამუშავება
// allSettled ყველა Promise-ს დაელოდება,
// მნიშვნელობა არ აქვს წარმატებული იქნება თუ წარუმატებელი

Promise.allSettled([promise1, promise2])
    .then((results) => {
        console.log(results)
    })


// 2) 4 Promise setTimeout-ით
// ყველაზე სწრაფი იქნება ის, რომელსაც ყველაზე პატარა დრო აქვს

const p1 = new Promise((resolve) => {
    setTimeout(() => resolve("Promise 1"), 2000)
})

const p2 = new Promise((resolve) => {
    setTimeout(() => resolve("Promise 2"), 500)
})

const p3 = new Promise((resolve) => {
    setTimeout(() => resolve("Promise 3"), 1000)
})

const p4 = new Promise((resolve) => {
    setTimeout(() => resolve("Promise 4"), 1500)
})

Promise.race([p1, p2, p3, p4])
    .then((result) => {
        console.log("ყველაზე სწრაფი:", result)
    })


// 3) 4 Promise
// reduce-ით ვითვლით რამდენია წარმატებული და რამდენი წარუმატებელი

const a = Promise.resolve("Success 1")
const b = Promise.reject("Error 1")
const c = Promise.resolve("Success 2")
const d = Promise.reject("Error 2")

Promise.allSettled([a, b, c, d])
    .then((results) => {

        const count = results.reduce((acc, promise) => {

            if (promise.status === "fulfilled") {
                acc.success++
            } else {
                acc.failed++
            }

            return acc

        }, { success: 0, failed: 0 })

        console.log("წარმატებული:", count.success)
        console.log("წარუმატებელი:", count.failed)
    })


// 4) 5 Promise
// ვიღებთ ყველა Promise-ის შედეგს და filter-ით
// ვტოვებთ მხოლოდ fulfilled Promise-ებს

const x1 = Promise.resolve("Success 1")
const x2 = Promise.reject("Error 1")
const x3 = Promise.resolve("Success 2")
const x4 = Promise.reject("Error 2")
const x5 = Promise.resolve("Success 3")

Promise.allSettled([x1, x2, x3, x4, x5])
    .then((results) => {

        const successful = results.filter(
            (promise) => promise.status === "fulfilled"
        )

        console.log("მხოლოდ წარმატებული Promise-ები:")
        console.log(successful)
    })