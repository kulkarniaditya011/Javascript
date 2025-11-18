class User{
    constructor(name, age){
        this.name=name,
        this.age=age;
    }
    greet(){
        console.log(`Hello my name is '${this.name}'`)
    }
}

const user1= new User("Aditya", 23)
console.log(user1)