function debounce(fn, delay) {
    // this closure maintains state
    let timer;

    return function (...args) {
        // this and apply are here to maintain correct context nothing more
        const context = this
        // this clears previous state
        clearTimeout(timer);

        timer = setTimeout(() => {
            fn.apply(context, args);
        }, delay);
    };
}
const deboucedFn = debounce((search)=>{
    console.log(search)
},300)
document.querySelector("#search").addEventListener("input",(e)=>{
    deboucedFn.call(this,e.target.value)
})

function throttle(fn,delay){
    let isThrottleActive = false
    return function (...args){
        const context = this
        if (!isThrottleActive) {
            isThrottleActive = true
           fn.apply(context,args) 
           setTimeout(()=>{
            isThrottleActive = false
           },delay)
        }

    }
}
// note throttled search like this is bad for inputs as newest value may not be present
const throttledFn = throttle((search)=>{
    console.log(search)
},300)
document.querySelector("#search").addEventListener("input",(e)=>{
    // passed this is registered as context
    throttledFn.call(this,e.target.value)
})
// why ?
// performance optimization


// -------------------------- diffrence -----------------
// 1. debouncing
// - limiting search api calls on each keystroke

// 2. throttling
// -- resizing events -> user may resize faster or slower deosnt make any difference
// -- scroll events -> same 
// button press -> e.g. shooting game , gun cooldown