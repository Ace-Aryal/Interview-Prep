/* call bind apply */
const obj1 = {
    name: "Dipesh",
     display : function(){
        console.log(this.name)
     }
}

const obj2 = {
    name:"Krishu"
}
obj1.display.call(obj2)

/* Implement infinite currying */
// function sum(num){
//     return function(b){
//         if(b) return sum(a+b)
//             return num
//     }
// }

// console.log(sum(2))

// const calc ={
//      total :0,
//      add : function(num){
//         this.total += num
//         return this
//      },
//      subtract : function(num){
//         this.total -= num
//         return this
//      },
//      multiply : function(num){
//         this.total *= num
//         return this
//      }
// }

// const result = calc.add(2).multiply(10).subtract(2)
// console.log(result.total)

// document.querySelector("#product-list").addEventListener("click",(e)=>{
//     e.preventDefault()
//     if (e.target.className.includes("product-item")) {
//         // window.location.href = `#${e.target.id}`
//     }
// })
const myArr = [1,2,5,3,9,4]
const max = myArr.reduce((acc, curr)=>{
    if (curr > acc) {
        return curr
    }
    return acc
},myArr[0])
console.log(max,"max")


const users = [{
    name:"Dipesh",age:19
},
{name:"Dipesh",age:19},
{name:"Dipesh",age:10},
{ name:"Dipesh",age:45}
]

result = users.reduce((acc,curr)=>{
    if (acc[curr.age] && acc[curr.age] > 0) {
        acc[curr.age] += 1
        return acc
    }
    acc[curr.age] = 1
    return acc

},{})

ageLessThan30 = users.reduce((acc,curr)=>{
    if (curr.age < 30) {
        acc.push(curr.name)
        return acc
    }
    return acc
},[])
console.log(result,"restult")
console.log(ageLessThan30,"lt 30")


const startTime = new Date().getTime()
console.log("start",new Date())
setTimeout(()=>{
    console.log("Hello 5 seconds", new Date())
},5000)
while(new Date().getTime() < startTime + (10 * 1000)){
    // do nothing
}
console.log("end", new Date())
