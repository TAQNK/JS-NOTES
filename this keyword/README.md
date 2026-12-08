<!-- this keyword -->
    <!-- Definition -->
    this points to current object.

    <!-- Method -->
    When a function is created in an object.

    <!-- Defining the function in a object -->
    2 ways :
        1. let obj = {
            name : "tanishq",
            greet : function (){
                console.log(this.name);
            }
        }

        2. let obj = {
            name : "tanishq",
            greet(){
                console.log(this.name);
            }
        }

    <!-- Notes -->
    1. For arrow functions this is not defined so any call to this inside a method defined using arrow function will not work.
    And this -> window if clouser is not provided.

    2.But for function decaration , function expression , or if a function name and key name matches use only method direclty.(Recommeded)


<!-- arrow function vs normal function? -->
    1."Implicit return" in arrow but not in normal functions .

    2."this" for normal function is not defined.and point to  window object(depended on parent scope this keyword.)
    And for normal function this points to current object.

    3.Arguments object for arrow in not there but normal function have arguments object.

    4.Hoisting function declarations are hoisted but arrow depends on variable keyword.

    5."new" can use with normal function and for arrow function it can't be used . (const funtions)

    6."protype property" - arrow dont have prototype property but normal function has it own prototype property.

    7.in strict mode this points to window in arrow but in normal functions it starts to point to undefined.

<!-- Wokring of this in arrow functions? -->
    - Arrow function dont support this keyword.
    - Will be depended the outer scope [lexical scope] or closuer of parent .
    - When it starts looking for this keyword it look in current scope which is not there then tarvel to parent clouser if not there then their parent and moves to window object at last.

<!-- Working of this in normal functions? -->
    If normal function called from a method inside object 
    that called child object will not have its own this and will point to window directly .
    

<!-- How this perform for nested functions? -->
    <!-- this inside a arrow function will look through lexical envrionment. -->

<!-- What is strict mode? What happens to this in function and arrow function? -->



<!-- Nested objects -->
    let obj = {
        name : "tanishq",
        time :{
            name : "frontend"
            Tcall(){
                console.log(this.name);
            }
        }
    }

    output : frontend

    <!-- But is there a way of accessing the parent variables. -->
    - yes look in examples


<!-- Where will we loss this keyword ? -->
-Function expression is happened .

<!-- WHy in strict mode this is undefined? -->
- They explictily binded this with undefined for normal functions.

<!-- call , apply , bind -->
- will change the this keyword value

<!-- can we change this inside arrow using ? -->
No even with call apply bind we cant change this inside arrow functions. .
He is arrogant.


<!-- ------------------- -->
const person = {
    name : "abc",
    friend : {
        name : "jio",
        show() {
            const display = ()=>{
                console.log(this.name);
            }
            display();
        }
    }
}
person.friend.show();
-> jio

- what happens when moving from parent to child exe.context while executing the closure is created and this is also pointing to current object -> friend and in arrow function  this is not defined so it starts to look in parent scope this and will call friend.name -> jio
<!-- output : jio -->
<!-- explainnation with example and diragrma-->


<!-- Notes: -->
Use normal functions for object methods when you need dynamic this.

Use arrow functions for callbacks and situations where you want to inherit this from the surrounding scope.

Arrow functions are not simply shorter syntax; their behavior is different.

<!-- Implicit behaviour -->

this -> arrow function 
    
        1.No clousre (this -> window)
        2.if clouser (this -> parent scope this or lexical this)

this -> normal function

        1.Normal mode/SLoppy mode (this -> window)
        2.Strict Mode (this ->undefined)
        3.Inside objects (this -> current object)

Special Cases :

1. nested objects 

    obj1.obj2.play() -> this inside play will point to obj2
    - i.e nearest object

2. function expression 

    const fn = obj.show;
    fn() ; -> in fn this is pointing to window



