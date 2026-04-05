// note: whatever is resolved from Promise constructor is passed to then cb and whatever is rejected is passed to .catch 
// const result = await promise -> same resolved value will be returned as result and error is caught at catch (error){}
// .then().catch().then()chain
// promise.all -> all or none
// promise.allSettled() -> give booth rejected and fulfilled
// promise.race -> returns value of 1st settled promise (rejected or resolved)
// promise.any -> returns value of 1st resolved promise ( waits for first fulfilled promise) -> what if all fails ? Aggregate error of all errors [err1,err2,err3 ]
