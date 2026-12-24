**Encapsulation**
Binding the data value and the methods inside a single unit.
And defining getters and setter to modify or access the data .

**Why** 
Because of making data protected from external misconduct and any unautorized access.

ex :

class Bank{
    #balance;

    getBalance(){
    return this.#balance;
    }

    deposite(amount){
        this.#balance += amount ;
        console.log("Amount is added successfully");
    }

}

Some Features for private members :
1. Private members are not allowed to be intialized inside of constructor only allwed inside a class / But for normal data member they can be present inside constructor as well as inside a class .


**IMPORTANT QUESTIONS**
Q.How would you achieve encapsulation in JavaScript? Explain the difference between using a closure and using private class fields (#) for encapsulation.