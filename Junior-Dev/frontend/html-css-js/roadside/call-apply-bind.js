let profile = {    
    firstname :"Krishu",
    lastname : 'Aryal',
    fns :{
        printName : ()=>{
            // this wont work too 
            console.log(this.firstname,"from inner arrow fn")
        }
    },
    printFullName : function(message){
        console.log(`${this.firstname} ${this.lastname} ${message}`)
         printName = ()=>{
            console.log(this.firstname,"from inner arrow fn")

        }
        printName() // this will print first name because the arrow fn takes this environment of its parent fn
        return printName

    }
}

function printFirstName (){
        console.log(this.firstname)
}

let anotherName = {
    firstname : 'Dipesh',
    lastname : 'Aryal'
}
// ------ arrow fn this ------------
profile.fns.printName()
profile.printFullName()
profile.printFullName()() // this will also make this for arrow fn work

// ------------ call ------------ > call any fn by passing the object as 'this' and args starts from second position
// now this inside that fn will point to the passed object
printFirstName.call(anotherName)
profile.printFullName.call(anotherName,"Namaste Maharani Jii")

// -------------apply--------------- > same as call but args are passed as an array 
profile.printFullName.call(anotherName,["Namaste Maharani Jii"])
// interesting  
const a = [1,2,3]
const b = ['a','b']
a.push.apply(a,b)
console.log(a,"Array")
const nums = [1,4,3]
console.log("Max",Math.max.apply(null,nums))
// ----------- bind -----------------> instead of calling function it returns us another fn which we can call anytime
// const printAnotherUserFullName = profile.printFullName.bind(anotherName) 
// printAnotherUserFullName('Bonjiour')
const printAnotherUserFullName = profile.printFullName.bind(anotherName,"Bonjiour") // 
printAnotherUserFullName() // both works but you cant overwrite from here if already declared above

// note: Bind chaining doesnt exist

// note: this object also depends where the fn is called () 
//  if an object method with this is called in another fn which was passed via args it will take the this of the function and not  object, in such cases we need to pass the return function 
// from bind with correct this

// important: call , bind , apply do not modify 'this' for arrwo object it will always take scope of its parent for this