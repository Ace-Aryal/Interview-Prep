// closure is a function that has access to the parent scope, even after the parent function has closed. It allows a function to access variables from an enclosing scope or environment, even after it leaves the scope in which it was declared.
// fn with its lexical environment is called closure.
// The thing that is crazy in js is that we can pass fn as arguement and also return fn from another fn which generally other programming language doesn't allow. This is the reason why closure is possible in js.
function outer(){
    const a = 10
    function inner(){
        console.log(a)
    }
    return inner
}
const innterFn = outer() // here we are calling the outer function and storing the returned inner function in a variable called innerFn. The inner function has access to the variable 'a' even after the outer function has finished executing, because of closure.
innterFn() // this will log 10 to the console, because the inner function has access to the variable 'a' from the outer function's scope.

// closure is used in many scenarios like data privacy, currying, memoization, etc. It is a powerful concept in JavaScript that allows us to create functions with private variables and methods, and also to create functions that can be reused with different arguments.
// main usages: private variables updated via setter fns and accessed via getter fns, currying, memoization, event listeners etc.

// ---------- interesting ------------
function x(){
    let a = 10
    function y(){
        console.log(a)
    }
    a = 100 
    return y
}
const z = x()
z()
// 100 : this is because when we call the function z, it has access to the variable 'a' which is now 100, because of closure. The inner function y has access to the variable 'a' from the outer function x's scope, and it will log the current value of 'a' which is 100, it doesnt track 'a' value for the fn defination there it just prints the latest value, because it is accessing clouse a value not recreating it.

// set timeouts also remember the closure, so if we have a setTimeout inside a function, it will also have access to the variables in the outer function's scope, even after the outer function has finished executing.
function a(){
    let count = 0
    setTimeout(()=>{
        console.log(count)
    },1000)
    count++
}
a() // this will log 1 to the console, because the setTimeout function has access to the variable 'count' from the outer function's scope, and it will log the current value of 'count' which is 1, because of closure.
// note: but let is block scoped so pay attention to that too , that confuses in loop and conditionals
function b(){
    for(let i=1;i<=5;i++){
        setTimeout(()=>{
            console.log(i)
        },i*1000)
    }
}
b()
// This will print the time we expected but instead of 1,2,3,4,5,6, etc. it will print 6 each time becuase var is functionally scoped and not block scoped, so the variable 'i' is shared across all iterations of the loop, and by the time the setTimeout functions execute, the value of 'i' has already been incremented to 6. To fix this issue, we can use let instead of var, which is block scoped and will create a new variable for each iteration of the loop. and the let is blocked scoped to each iteration of the loop, so each setTimeout function will have access to the correct value of 'i' when it executes.
// altier solution:
function c(){

    for(var i=1;i<=5;i++){
        function closure(count){
// copy of i is recorded in closure paramater variable on each iteration
            setTimeout(()=>{
                console.log(count)
            },i*1000)
        }
        closure(i)
    }
}
c()