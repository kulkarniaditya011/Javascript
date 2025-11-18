let numbers= [4, 1, -20, -7, 5, 9, -6];

function removeNegative(arr, callback){
    const positiveAr=[];
    for(const x of arr){
        if(callback(x)){
            positiveAr.push(x);
        }
    }
    return positiveAr;
}

let positiveNumbers=removeNegative(numbers, (num)=> num>=0);
console.log(positiveNumbers);
    