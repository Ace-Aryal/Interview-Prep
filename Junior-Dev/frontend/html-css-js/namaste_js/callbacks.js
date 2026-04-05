//  callbacks makes it possible for async operations in js
// they are all callbacks that are passed to task queue and microtask queue or registered to web apis nothing more

// Good parts of callbacks
// - Async JS .then
// - event listeners

// Bad parts
// 1. Callback hell, unmaintainable , unreadable code
// 2. inverison of control, we gave control of our callbacks to the api
// example: e-commerce checkout
// add to cart -> checkout -> order placed -> payment -> order confirmed
// with callbacks:
const cart = ["item1","item2"]
api.createOrder(cart,function(createResponse){
    api.proceedPayment( createResponse,function(paymentResponse){
        api.confirmOrder(paymentResponse,function(confirmResponse){
            api.showOrderSummary(confirmResponse)
            // this goes on for wallet update and more thing
        })
    })
})
// create order calls proceedTopayment which calls confirm order in backend after payment confirmantion
// each api now has responsibility to call callback which will call another api