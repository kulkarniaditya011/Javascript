class Animal{
    speak(){
        return "Animal speak"
    }
}

class Dog extends Animal{
    speak(){
        return "Dog barks";
    }
}

const pet= new Dog();
console.log(pet.speak());
