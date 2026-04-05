// event bubbling: event always bubbles up by default
// event capturing: event trickles down to child from parent
// event delegation:
// grandparent:
document.querySelector("#product-list").addEventListener("click",(e)=>{
    e.preventDefault()
    console.log("Grandparent clicked")
    if (e.target.className.includes("product-item")) {
        window.location.href = `#${e.target.id}`
    }
})
// last arguement is usecapture ? default: false
document.querySelector("#parent").addEventListener("click",(e)=>{
    e.preventDefault()
    console.log("Parent Clicked")
    // e.stopPropagation() -> stops present event i.e. this cb fn from click event  
    // e.stopImmediatePropagation() -> stops all the event listeners froms same event 
})
document.querySelector("#child").addEventListener("click",(e)=>{
    e.preventDefault()
    console.log("Child Clicked")
},false)
// rules are governed the order of the flag
// true, true, true -> GP -> p -> C : c, c, c
// true, false, false -> GP->C->P : c, b, b
// false, false, true -> GP -> P -> child : b,b,c

// note we can stop propagation 