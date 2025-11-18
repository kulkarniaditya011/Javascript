let welcome={
    greet(){
        return undefined;
    }
}
console.log(welcome.greet?.());

let welcomeAgain={
    greet(){
        return "Welcome Back!";
    }
}
console.log(welcomeAgain.greet?.());

let a = '1'
let b = 1

console.log(a == b);
console.log(a === b);



