function sumALL(...args){
    let sum = 0
    for(let nums of args){
        sum+=nums
    }
    return sum
}
let res=sumALL(10,20);
console.log(res);
