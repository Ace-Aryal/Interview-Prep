// curring with bind
function multiply(x,y){
    return x * y
}
const multiplyByTwo = multiply.bind(null,2)
// set is set as 2 
console.log(multiplyByTwo(4))

// function currying : it always involve two or more than two functions 

function fMultiply(x){
   return  function inner(y){
        return x * y
    }
}

const fMultiplyByTwo = fMultiply(2)
console.log(fMultiplyByTwo(5))

/* Implement infinite currying */
function sum(num){
    return function(b){
        if(b) return sum(a+b)
            return num
    }
}

console.log(sum(2))