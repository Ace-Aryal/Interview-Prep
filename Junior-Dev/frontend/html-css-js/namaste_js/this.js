// 1. this in global scpace -> gloabal object ( window object)
// 2. inside a fn -> normally -> global object
                // strict mode -> undefined 
                //  if this is null or undefined , this will be replaced by global object : this substituion in non strict mode
                // the value of this in fn also depends on how it is called
                // x() -> undefined
                //  window.x() -> window object
                //  if x is implicitly called then it will reference the object passed
// method: if you make a fn a part of object then it is called method 

// 3. this inside object method in normal fn: -> references the object
// 4. this inside object method in arrow fn -> this references to the scope of the outer fn : it retains 'this' value of its enclosing lexical environment not own lexical env
//  encolsing lexical content
// 5. overwriting with bind and call , apply for 'this'
// 6. in dom element -> reference to the HTML element so like this.tagName, this.id , just liek what we get on querySelector or getElementById