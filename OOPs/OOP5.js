function createDog(){
    const eater= {eat: ()=> console.log("Dog can eat")}
    const speaker= {speak: ()=> console.log("Woof!")}
    return Object.assign({}, eater, speaker)
}

const dog= createDog();
dog.eat();
dog.speak();