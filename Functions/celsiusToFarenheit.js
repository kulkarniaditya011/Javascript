function convertToFarenheit(...args){
    let farenheit;
    for(let celsius of args){
        farenheit=(celsius*1.8)+32;
        console.log(farenheit)
    }
}
let result=convertToFarenheit(0, 100, -40)



