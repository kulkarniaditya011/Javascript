function delayedMessage(message, delay, callback){
    setTimeout(()=> {
        console.log("message");
        callback();
    }, delay);
}

delayedMessage("message sent",2000, ()=> console.log("Callback executed"));