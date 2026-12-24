**WHat are different memories in js ?**
Heap and stack memory.
 
Heap : Storing objects . [NON - STATIC DATA] ,  Function storage
Stack : Reference variable , primitives  [STATIC DATA] , Function calling / execution 

What stack stores ?
Stack also handles the function excecution . A stack frame is assigned to a function when it starts to execute.
How it get frees?
Once the function completes his execution it will be removed from the call stack and memory will be freed. But the function still exist in heap memory just the execution contexts are deleted and later if 
STACK OVERFLOW ERROR -> Range Error as stack mem is small and limited . Deep and infinite loops or recusion leads to overflow.


Heap free algo ?
Automatic garbage collection.
Algo used **Mark and sweep** algo.
The objects that are no longer refernced inside the call stack will be deleted .
This process happens periodicaly.


