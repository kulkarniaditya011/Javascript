class User{
    #name
    #email;
    constructor (name="",email=""){
        this.#name=name;
        this.#email=email;
    }

    getName(){
        return this.#name
    }
    setName(name){
        if(name && name.trim() !==""){
            this.#name=name
        } else{
            console.log( "Name cannot be null or empty");
            
            
        }
    }

    getEmail(){
        return this.#email;
    }

    setEmail(email){
        const pattern=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if(pattern.test(email)){
                this.#email=email
            } else{
                console.log("Invalid Email") 
                
            }
        
    }

 

}


const user1=new User();
user1.setName("")
user1.setEmail("wcugehnh")
console.log(user1.getName())
console.log(user1.getEmail())


