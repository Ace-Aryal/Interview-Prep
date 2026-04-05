const myPromise = new Promise((resolve,reject)=>{
    document.getElementById("promise-btn").addEventListener("click",()=>{
        resolve("Resolved")
    })
    document.getElementById("reject-btn").addEventListener("click",()=>{
        reject("Rejected")
    })
})
myPromise.then((value)=>console.log(value)).catch((reject)=>console.log(reject))
