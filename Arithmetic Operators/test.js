function calculate(num1, op,num2){
    return eval(`${num1} ${op} ${num2}`)
}

const res = calculate(1 ,'-', 2);
console.log(res);
