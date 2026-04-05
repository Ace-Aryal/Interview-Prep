// async fn always returns a promise: even if we return non promise values they will be wrapped into promise, but if we return promise it will be not wrapped in 
// another promise

// program suspends not thta it is in call stack , the fn will walk out of call stack in suspended state and once resolved start from same line where left 