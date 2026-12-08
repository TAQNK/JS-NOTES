<!-- ========================================== -->
<!-- Constructor Functions -->
<!-- =========================================== -->
--Create dyanamic objects.
-- Blueprint for objects.(name must start with capital letter)
-- Helps creating same looking objects and the objects all can behave in same way.
-- They are also functions but when they are called using new keyword they will return a new Refrence of object created in heap memory.
<!--this working in const. functions ?-->
-- when function is called using new this will point to current object.
<!-- What to enter in const function?And what to enter in prototype ? -->

<!-- this -->
-- targets the current calling object.


<!-- What problems does const function solves ? -->
--Repeating the same obj structure.
--Hard to change a prop in multiple objects.
--Objects have no common types.
--Need shared methods.

<!-- Why we dont use arrow function for const function? -->
-- Because this is not defined for arrow it automatically will poin to window object.



<!-- ==================================== -->
<!-- Prototype -->
<!-- ===================================== -->

<!-- Why we need protoypes ? -->
--MAIN REASON - save memory spaces taken by multiple duplicated data between objects.
-- Objects sharing / inherting properties from other objects.
-- To avoid writing / creation of multiple copies of same data for objects.
-- Properties added in prototype is static can't be changed.

<!-- What are Prototypes ? -->
-- IS a Shared object that are shared to all objects to access the data common to all.
-- Prevent the code duplication.
-- Promotes reusuability.
-- NOTE : Every single object by default have a prototype (object prototype) object as  a property .
And using const. function , created objects will have the prototype of const. function.

 "Created once , and can be shared to n no of objects."

<!-- How js engine look for objects keys? -->
1.Your space .
2.Shared space .(Prototype)
3.Global space .(Prototype's Protoype)
4.And chaining will happen. (Prototype chaining)
5.If not found "null" is returned.

<!-- For values that are not present in prototype it look in __proto__ ?-->

    <!-- But what is __proto__ ? -->
    -- it is a prototype for prototype defined for cnst function.
    -- which


<!-- Prototype Chaining? -->
-- Whenever a 





<!-- QUESTIONS -->

<!-- Can we change prototype properties from objects? -->
-- You can but know that new key created inside the object not in the prototype.
<!-- WHat is const function ? -->
<!-- How to call const.function? -->
<!--WHat is prototype  -->
<!-- Diff between __proto__ and prototype? -->