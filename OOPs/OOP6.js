class Bank{
    #username;
    #account_id;
    #balance;
    constructor(username,accountId, balance){
        this.#username=username;
        this.#account_id=accountId
        this.#balance=balance;
    }
    deposit(amount){
        this.#balance+=amount
    }
    getBalance(){
        return this.#balance
    }
    getAllDetails(){
        const allDetails={
            username: this.#username,
            accountId: this.#account_id,
            balance: this.#balance
        }
        return allDetails;
    }
}

const user=new Bank("Aditya", 1233456789,1000);
user.deposit(1000)
//console.log(user.getBalance());
console.log(user.getAllDetails());

