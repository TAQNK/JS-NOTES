<!-- WHY OOPS -->

-- To solve real world problems.
-- Any entity in real world that can be created as a object in js.
-- JAVA is both obect based and object orientied prog. lang.

<!-- Object based -->

-- Has already predefined objects and can be used when required.

<!-- Object Oriented -->

-- Can be able to create your objects and can perform and solve real world problems.

<!-- OOPS in js (terms) -->
1. class -> blueprint
2. object -> entity
3. properties -> value
4. methods -> actions

<!-- Static props and methods -->

-- for class values and actions
-- use "static" keyword.

<!-- Instance props and methods -->

-- for objects values and actions

<!-- Behaviours of OOPS -->

1. Encapsulation
2. Inheritance
3. Abstarction
4. Polymorphism

<!-- Rules for classes -->

-- Only one constructor.
-- Will have one by default if not defined.

<!-- Constructor in class syntax -->

-- Constructor is a special method in which this will be binded to the newly created object and is also responsible for intializing the values for objects.

<!-- Constructor syntax of creating classes -->

class Car{
<!-- optional to add variable names -->
constructor( name , color){
this.name = name ;
this.color = color;
}

}
class Car{
name; // oprtional as this space is used for intializing only the statics
color;
constructor( name , color){
this.name = name ;
this.color = color;
}

}

<!-- Defining variables inside -->

-- No need to use var , let and const.
-- And you can add variables name ,if wanted inside class .

<!-- Defining methods in class? -->

-- No need to use function keyword.
-- it Is possible to add functions inside the constructor as well.

<!-- In class construcotor and outside class  -->

-- In class -> use "method" term (constructor method)
-- Outside class -> function (constructor function)

<!-- Without new we cant call the constructor. -->
<!-- Constructor in class syntax have its own arguments object. -->
<!-- Arguments order must match with the params order. -->

<!-- How to create static props ? -->

-- just intialize the values inside class. And refrence will be shared with all the objects.

<!-- How to define prototyes for class syntax? -->

-- All methods ceated inside class will be stored in prototype.
-- Even the constructor is also stored in prototype.

<!-- Can we call constructors using objects ? -->

-- No we cant only new is able to call the constructor.

<!-- Comparision with java? -->

-- Method Overloading possible but not in js.
-- Constr. overloading possible but in js .

<!-- Static variable and methods -->

-- static props are only accessed by the class name not the objects.

<!-- When to use static variables? -->

-- When exporting to avoid object creation to access data from the class.

<!-- STRICT RULE -> ONLY CLASSES CAN USE STATIC VARS AND METHODS , AND ONLY OBJECTS HAVE ACCESS OVER NON_STATIC METHODS AND VARS.  -->

// Classes will execute in strict mode .
// So accessing this inside class in static methods it will be undefined .



<!-- Difference between normal mode vs strict mode? -->
1. Inside function this -> window (sloppy mode) , in strict mode this -> undefined
2. using var, let and const and without them we can create variables in sloppy but not in strict mode.


<!-- Protoypes -->
--Reusability in same class.

<!-- Inheritance? -->
--Resuability between different classes.

<!-- How inheritance works? -->
-- Using extends keyword we can have code shared and reused by the child classes.
-- the whole parent class becomes accessible and prototype linking will happens where child's prototype will be linked with parent's prototype.

<!-- Can we stop some methods being shared or accessed by child ? -->
-- Yes by using private methods and properties.

<!-- What is inherted in js child classes? -->

<!-- Inheritance vs protoype? -->
-- Inheritance -> code resuability between multiple classes.
-- Protype -> code reusability within same class.

<!-- Types of inheritance? -->
1. Single 
2. Multi-level
3. Hieachical
4. Multiple (not supported but can do use prototype)
5. Hybrid

<!-- Can we return explicitly form the constructor functions.? -->
-- yes but ony for non -primitive not for primitives.
<!-- Constructor keywod? -->
-- Parent's specific values and used to perform constructor chaining.
