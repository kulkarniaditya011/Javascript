function add(a,b) {
    return a+b;
}

function mathOperation(a,b,operation){
    return operation(a,b)
}

console.log(mathOperation(5,5, add));