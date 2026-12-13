<!-- Pillars of js -->
-- Abstraction
    - Sharing info from one class to another
    - Avoid code duplications and less memory consumptions.
    - Making sure code is getting reused .
    
    - extends -> strict rules which allows the other classes to gain access over shared data from parent.
                - only classes which use extend will have access.
                - only data will flow from parent to child.(not the other way around)

    - child can override the parent methods.




-- Polymorphism
    - A method having multi forms sharing same name.
    - We can avoid writing different methods for the objects for showing different behaviours.
    - One method can have multiple behaviours.
    
    - Two type  : 
        1.Run time (overriding)
        2.Compile time (overloading) -> in js overloading not supported because of arguments object.
            - To make overloading possible use : -> use MIXINS process.
                1. Default parameters
                2. Rest parameters
                3. Looping over arguments object and changing the behaviour
            
-- Encapsulation
    - Wrapping the data members and methods inside a single unit, called classes. 
    - By using setters and getters accesssing the privated info will be done.
    - Data hiding -> making the data members privated.

-- Abstraction
    - Hiding the implementation showing the essential info.
    -
    



<!-- What methods can we override? -->
<!-- Advantages of inheritence , abstraction , polymophism and encapsulation? -->

