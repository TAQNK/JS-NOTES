--> charCodeAt(index)  vs codePointAt(index)
Feature	                          charCodeAt(index)	          codePointAt(index)
What it returns ->       	A 16-bit UTF-16 code unit.	    A full Unicode code point.
Value range -> 	            0 to 65535 (0xFFFF).            	0 to 1114111 (0x10FFFF).
Emojis & 4-byte characters-> Splits them into two separate "surrogate" halves, returning only the first half. 	                                Combines the surrogate pair and returns the single, complete code point.
Out-of-bounds index	- >         Returns NaN.	                Returns undefined.
Inverse method ->	String.fromCharCode()	                    String.fromCodePoint()

--> charAt(index) vs at(index)

The main difference is that at() supports negative indexing to count backward from the end of a string, while charAt() only accepts positive indices and treats negative numbers as out-of-bounds.


--> charAt() vs []
If no character is found, [ ] returns undefined, while charAt() returns an empty string.



NOTE -> All string methods return a new string. They don't modify the original string.

Formally said:

Strings are immutable: Strings cannot be changed, only replaced.




-->slice() and substring()
substring() is similar to slice().

The difference is that start and end values less than 0 are treated as 0 in substring().

--> slice() and substr()
substr() is similar to slice().
The difference is that the second parameter specifies the length of the extracted part.

Note-> You are strongly advised to use substring() or slice() instead.
As substr() is deprecated.