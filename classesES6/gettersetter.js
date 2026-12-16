class BankAccount {
    #balance;

    constructor(name, initialBalance) {
        this.name=name;
        this.#balance=initialBalance;

    }

    // Create balance getter
    get getBalance()
    {
         return this.#balance;
    }

    set setBalance(addamount)
    {
        if( typeof addamount === "number")
        this.#balance+=addamount;
        else{
            console.log("please add a valid number");
         }
    }


    // Create balance setter


    // Create deposit() method

    deposite(addAmount)
    {

           this.#balance+=addAmount;
    }


    // Create withdraw() method

    withdraw(amount)
    {

         if(this.#balance>=amount)
          {
            this.#balance-=amount;
            console.log("amount withdrawn");
          }
          else
          {
            console.log("your amount is less than this");
          }

    }

}


// Create two bank accounts


// Perform transactions


// Display updated balances



let acc1= new BankAccount("Rajat", 100);
let acc2= new BankAccount("Akash", 1000);


console.log(acc2.getBalance);
acc1.deposite(200);
acc1.withdraw(400);

console.log();
