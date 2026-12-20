**Polymorphism**
In js , polymorphism means `many forms.`
It allow different objects to share same method name , while each objects perform its own specific implementation.


**Compile-time polymorphism / Methos Overloading**
Inside a class , multiple methods are defined having same name but different no. of parameters.

It is because of js is dynamic typed and functions are stored as objects and implementing them again will just overwrite the last implementation.

**Run-time polymorphism / Method Overriding**
Hiding the parent method implmentation to js Engine. (Method shadowing)
Done so , the child class will define a method which is already present inside the parent class but with different implementation.
At the time of code execution the js Engine will look for method defined inside of child class not for parent. Due to prototype chaining the js look first inside the child object scope and try to find the properties but if not able to it just go in parent's linked prototype.


**super**
super.methodName() lets a child class call the parent's original method directly, bypassing the child's own shadowed version.