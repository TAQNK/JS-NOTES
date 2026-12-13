<!-- Method Chaining is taking one output from one method and passing to other as input -->
<!-- Optional Chaining  -->
-- Just the chaining based on weather the object conatin that property or not.

<!-- map is introduced to prmote method chaining over foreach -->
--> map() vs foreach()

The core difference is that map() transforms array elements and returns a new array, whereas forEach() executes a function for each element and returns undefined. ⁠

map() is designed for data transformation and immutability. ⁠ It creates a new array containing the results of calling a provided function on every element in the calling array, leaving the original array unchanged. Because it returns an array, map() is chainable with other methods like filter(), sort(), or reduce(). ⁠ It is the preferred choice when you need to manipulate data into a new format or when using frameworks like React for rendering lists. ⁠

forEach() is designed for performing side effects, such as logging to the console, updating external variables, or making API calls. ⁠ It iterates over the array but does not create a new one, making it more memory-efficient for large datasets when the return value is not needed. Since it returns undefined, forEach() cannot be chained. ⁠ It is the appropriate choice when you simply need to execute an action for each item without altering the collection itself. ⁠





--> map vs forach vs filter

In JavaScript, map() transforms every element into a new array, filter() selects matching elements into a new array, and forEach() runs a function on each element without returning anything.

Quick Comparison


Feature	map()	filter()	forEach()
Primary Purpose	Transform every item	Keep items matching a condition	Execute side effects (e.g., logging)
Return Value	New array (same length)	New array (same or shorter length)	undefined
Original Array	Unchanged	Unchanged	Unchanged (unless mutated inside callback)
Method Chaining	Supported (e.g., .map().filter())	Supported (e.g., .filter().map())	Not supported


Examples & When to Use Each

• Use map() to transform data. It applies a callback function to every item and returns a brand-new array with the updated values.javascript
const numbers = [1, 2, 3];
const doubled = numbers.map(num => num * 2); 
// doubled is [2, 4, 6]
Use code with caution.
• Use filter() to narrow down a list. It tests each element against a condition and returns a new array containing only the items that return true (or truthy).javascript
const numbers = [1, 2, 3, 4];
const evens = numbers.filter(num => num % 2 === 0); 
// evens is [2, 4]
Use code with caution.
• Use forEach() for side effects. Developers on Reddit r/learnjavascript agree that forEach() is best when you just need to perform an action—like logging to the console, saving to a database, or updating the DOM—without creating a new array.javascript
const numbers = [1, 2, 3];
numbers.forEach(num => console.log(num)); 
// Logs 1, 2, 3; returns undefined


--> every vs some

--> reduce vs reduceRight() - direction for travesal for is from right to left in reduce and reduceRight start from right and move left.

--> find vs findLast vs findLastIndex 


<!-- interview asked to know the working  -->
--> sort  (will affect the original array)
    a. Ascending case - > arr.sort((a, b) => {a-b} );  // for postive diffrence swap happens between a and b 
    b. Descending case - > arr.sort((a ,b ) => {b - a}); // for negative difference swap happens 


--> reverse() - reverse the original array

<!-- Why they are used ? -->
--> sort() vs toSorted() | reverse() vs toReversed() | split() vs toSplited() 
(Main diffrence who affect the original array to* will return the new array and not affecting the original array)

--> at() find the value from the passed index
    negative indexes are allowed


--> join() - used for making the array's element into string with     delimiters in between can be passed .

    Can also use toString() | String()

--> flat(no of subarrays you want to merge) - working with nested arrays 
    All the subarrays merged with parent 
    
    But when the no of subarrays are not know pass -> Infinity (value that comes when divided with zero)



Assigments :
--> palindorme string 
--> palindrome number 
--> reverse the sentences and then the words   
--> 312324141 -> sort them 

<!-- In js any value strting with zero is considered as octal. -->
<!-- --------------------------------------------------------------------------- -->
<!-- Type casting -->
<!-- Es6 features -->
<!-- DOM + Project -->
<!-- Project next week -->


intro : 

by bradion eich 1995
mocha -> livescript ->javascript -> ecmascript
ecma -> eurpean computer manifracture assiciation


features :
1. lightweight
2. interpreted
3. dynamic typed
4. loosly typed 
5. single threaded 
6. multi paradign lang
7. synchronous (completes tasks in order)
8. prototypal inheritance model
9. oops
10. cient and server side

tokens: 
smallest unit in prog.
 keywords . indetifiers , operators 

->rules of kewords and indetifiers

->operator : airthemetic , comparision , logical . special

data types
 prmitive and no primitives

 string , number , boolean , undefined , null 
 
 arrays , object , function  , reg exp etc
all properties and methods 

 array limitation -> can't store keys values 

->conditional st

if , if else , if else if , switch ,ternary
all explain
in switch default can be write anywhere

when to use ternary?  single line conditional st


->control flow statements
return break , continue 

->loops 
for , while, do while , for of , for in 

entry control loops and exit control loops 



<!-- why 0.1 + 0.2 != 0.3 and 0.1 + 0.4 == 0.5 -->

->

