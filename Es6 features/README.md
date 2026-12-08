<!-- Es6 features -->
1. Rest parameter
2. Spread operator
3. Destructuring objects and arrays
4. + type conversion 




<!-- rest parameter -->
- Packing values in single array.
- Rules : 1. Will always be the last paramter if not other a parameters will throw an syntax error.(as the other paramtere dies)
          2. Always use only one rest paramter.

<!-- Difference between rest and arguments object. -->
- main difference is that the rest array is an actual array and arguments object is like an array but only length work not the array methods.

<!-- Spread Operator -->
-Unpacking values of array.

<!-- Spreading an array in an object and vice versa -->
- Array index -> key and array[index] -> value

<!-- Spreading an object in an array  -->
- Its not possible to spread an object in an array as the internal operation of spread for object uses a for in loop which work for arrays to get spreaded but for array the spread op uses a for of loop and for of loop wont work for a non - iterable .

<!-- How to spread a string in a array? -->
- Using spread op and split().
- Using both method chaining is allowed .


<!-- Destructuring -->
Two types : 1.Arrays 2 .Object

- Spread op spread all the values but the destrucuting gets all specific values that are required without using indexs. 


- 1. Array Destructure : 
    - Can define your own names and keys.
    - Order matters .
    - use comma to skip the values .
    let arr = ["wife" , "ex" , friend];
    let [var1 , var2  , var3] = arr ; 

    - Skiiping the elements
        let [var1, , var3] = arr;
        output : var1 -> wife , var3 -> friend

- 2. Object Destructure :
    - Can't define your own names variable should have same name as key name.
    - Order dont matter .
    - dont have to use comma to skip the values .

    let obj = {
        name : "tanishq", 
        address : 443
    }
    let {name} = obj;

<!-- Why destructure? -->
- To unpacking the complex datastructure.

<!-- Task [Destructuring] -->
let arrTask = ["abc" ,{userNameTask : "efg" , addressTask :{ cityTask : "BLR" , pin : 56566}}] 


