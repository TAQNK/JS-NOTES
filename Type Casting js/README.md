h g<!-- Why recursion inplace of loops -->

-->Developers use recursion instead of loops when a problem naturally breaks down into smaller, identical sub-problems—especially when working with nested or branching data structures where the depth isn't known ahead of time.

<!-- When Recursion Makes Sense (Especially in JS) -->

• Traversing nested data: Walking through DOM trees, nested JSON objects, file directories, or comment threads is much cleaner with recursion because you don't have to manually track your position at every level.
• Divide-and-conquer algorithms: Algorithms like QuickSort, MergeSort, or Binary Search naturally split a dataset in half and apply the exact same logic to each piece.
• Backtracking problems: Exploring mazes, solving Sudoku, or generating permutations relies on trying a path, going deeper, and stepping back if it fails—which the call stack handles automatically.
• Cleaner, declarative code: Recursion lets you express what the solution looks like (a base case plus a smaller step) without managing loop counters, index pointers, or a manual stack array.


<!-- Type Casting and Type Coercion -->

1. Explicit Type conversion

1. String -> String() | value.toString()
2. Number -> Number() | parseInt()
3. Boolean -> Boolean()
<!-- their default behaviours what they return by default -->
Boolean() -> false
Number() -> 0
String() -> 


<!-- Diffrence between Number() and parseInt()?  -->
    - Number will convert to number type only if all the numbers are there.And throw NAN if any chars are in string.
    - Parseint will convert only till the char and when first is char  it return NAN.

<!-- Why null >= 0 {true} and null > 0 {false} and null === 0 {false} ? -->
Because  >=  , >  do implicit type coercion to number and Number(null) = 0 

and  0 <= 0 -> true and  0 < 0 -> false 

and null === 0 ? -> false because object != Number 

null == 0 false -> because there is a explicit rule for null == null or undefined are only comparisions that return true .  All other comparisions with null return false .

<!-- Why 0 / 0 NAN and null / null (NAN)? -->

Because js follow IEEE 754 floating point standard in which the 0 / 0 is not defined and those indeterminate expressions treated as NAN.
