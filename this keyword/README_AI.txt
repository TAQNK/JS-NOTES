# JavaScript `this` Keyword Notes

## Definition
`this` points to the **current object** (or the execution context that is currently calling the function).
- Its value is determined at **runtime** (how a function is called), not where it is written (except for arrow functions).

---

## Method
When a function is created inside an object, it is called a **method**.

### Defining the function in an object
There are 2 ways:

```js
// 1. Function Expression
let obj = {
    name: "tanishq",
    greet: function () {
        console.log(this.name);
    }
};

// 2. Method Shorthand (Recommended)
let obj = {
    name: "tanishq",
    greet() {
        console.log(this.name);
    }
};
```

### Notes
1. For arrow functions, `this` is not defined, so any call to `this` inside a method defined using an arrow function will not work.
2. For a function declaration, function expression, or when a function name and key name match, use the **method shorthand** directly (Recommended).

---

## Arrow Function vs Normal Function?

1. **Implicit Return:** Available in arrow functions (when no curly braces `{}` are used), but not in normal functions.
2. **`this` Binding:** `this` for an arrow function is not defined and points to the outer/lexical scope (e.g., `window` object if top-level). For a normal function, `this` points to the current object calling it (or `window`/`undefined` if standalone).
3. **`arguments` Object:** Arrow functions do not have an `arguments` object (use rest parameters `...args` instead), whereas normal functions have an `arguments` object.
4. **Hoisting:** Function declarations are hoisted completely, whereas arrow functions depend on the variable keyword (`var` is `undefined`, `let`/`const` stay in the Temporal Dead Zone).
5. **`new` Keyword:** Can be used with normal functions (as constructors), but cannot be used with arrow functions (throws `TypeError`).
6. **`prototype` Property:** Arrow functions don't have a `prototype` property, whereas normal functions have their own `prototype` property.
7. **Strict Mode:** In strict mode, `this` points to the outer scope (`window` if global) in arrow functions, whereas in standalone normal functions it starts pointing to `undefined`.

---

## Working of `this` in Arrow Functions?
- Arrow functions don't support their own `this` keyword.
- It depends on the **outer scope (lexical scope)** or closure of the parent.
- When it starts looking for `this`, it checks the current scope (which is not there), then travels to the parent closure, then their parent, and moves up to the `window` object at last.

---

## Working of `this` in Normal Functions?
- If a normal function is called standalone—or called inside a method without binding—that inner function will not have its own object `this` and will point to `window` directly (or `undefined` in strict mode).

```js
let user = {
    name: "tanishq",
    outer() {
        function inner() {
            console.log(this); // window (in non-strict mode)
        }
        inner();
    }
};
user.outer();
```

---

## How `this` Performs for Nested Functions?
> `this` inside an arrow function will look through the lexical environment.

- **Case 1: Normal function inside Normal function**
  - The inner normal function loses the object reference and points to `window` (or `undefined` in strict mode).
- **Case 2: Arrow function inside Normal function**
  - The inner arrow function borrows `this` from the outer normal function (which points to the object). This is the standard pattern for callbacks and timers inside methods.

```js
let team = {
    title: "Frontend",
    members: ["A", "B"],
    showMembers() {
        this.members.forEach((m) => {
            // Arrow inherits `this` from showMembers() -> team
            console.log(`${this.title} : ${m}`);
        });
    }
};
team.showMembers();
```

---

## What is Strict Mode? What Happens to `this` in Function and Arrow Function?

### What is Strict Mode?
- `"use strict";` is a literal expression introduced in ES5 that enforces stricter parsing and error handling in JavaScript.
- It prevents accidental global variables, throws errors on silent failures, and secures `this` binding.
- *Note:* ES6 Modules and `class` bodies automatically run in strict mode.
- Avoiding global naming pollution.
### Effect on Normal Function
- **Non-strict mode(Sloppy Mode):** Standalone function calls default `this` to the global object (`window` in browsers) via *"this substitution"*.
- **Strict mode:** *"this substitution"* is disabled, so standalone functions have `this === undefined`.

### Effect on Arrow Function
- Strict mode has **no direct effect** on arrow functions because they do not have their own `this`.
- They still resolve `this` lexically from their outer scope.

```js
"use strict";

function normalFn() {
    console.log(this); // undefined
}

const arrowFn = () => {
    console.log(this); // window (lexical outer scope)
};

normalFn();
arrowFn();
```

---

## Nested Objects

```js
let obj = {
    name: "tanishq",
    time: {
        name: "frontend",
        Tcall() {
            console.log(this.name);
        }
    }
};

obj.time.Tcall(); // Output: frontend
```

### Is there a way of accessing the parent variables?
Yes, there are 3 ways:

```js
// 1. Direct object reference
console.log(obj.name); // "tanishq"

// 2. Using call / apply / bind to explicitly pass the parent object
obj.time.Tcall.call(obj); // "tanishq"

// 3. Using an outer method or arrow function inside a parent method
let obj2 = {
    name: "tanishq",
    parentMethod() {
        const innerArrow = () => console.log(this.name);
        innerArrow(); // "tanishq"
    }
};
```

---

## Where Will We Lose `this` Keyword?
1. **Function expression / Method extraction:** Assigning an object method to a standalone variable (`const fn = obj.show; fn();`).
2. **Passing a method as a callback:** e.g., `setTimeout(obj.show, 1000)` or `btn.addEventListener("click", obj.show)`.
3. **Nested normal functions** inside an object method.
4. **Array higher-order methods** (`forEach`, `map`, `filter`) when passing a regular function without the `thisArg` parameter.

---

## Why in Strict Mode `this` is `undefined`?
- JavaScript explicitly disabled **"this substitution"** in strict mode so `this` stays `undefined` instead of falling back to `window`.
- **Bug & Security Prevention:** If a developer forgets the `new` keyword when calling a constructor (`Person("tanishq")` instead of `new Person("tanishq")`), non-strict mode silently attaches properties to the global `window` object and pollutes global scope. Strict mode throws a `TypeError` immediately.

---

## `call`, `apply`, `bind`
Explicit binding methods available on all normal functions that change the `this` keyword value:

1. **`call(thisArg, arg1, arg2, ...)`**
   - Invokes the function immediately with a specified `this` value and arguments passed individually (comma-separated).
2. **`apply(thisArg, [argsArray])`**
   - Invokes the function immediately with a specified `this` value and arguments passed as an array.
3. **`bind(thisArg, arg1, arg2, ...)`**
   - Does **not** invoke immediately. Returns a new function with `this` permanently locked to `thisArg`.

```js
function intro(city, role) {
    console.log(`${this.name} from ${city} - ${role}`);
}

const dev = { name: "Tanishq" };

intro.call(dev, "Bengaluru", "Frontend");      // Invokes immediately
intro.apply(dev, ["Bengaluru", "Frontend"]);   // Invokes immediately

const boundIntro = intro.bind(dev, "Bengaluru");
boundIntro("Frontend");                        // Invokes later
```

---

## Can We Change `this` Inside Arrow Functions Using `call`, `apply`, `bind`?
**No**, even with `call`, `apply`, or `bind` we cannot change it—it is arrogant (permanently bound to its lexical parent scope).
- *Note:* `call`, `apply`, and `bind` can still pass arguments to an arrow function; they simply ignore the first `thisArg` parameter.

### Explanation with Example

```js
const person = {
    name: "abc",
    friend: {
        name: "jio",
        show() {
            const display = () => {
                console.log(this.name);
            };
            display();
        }
    }
};

person.friend.show(); // Output: jio
```

- **What happens:** When moving from parent to child execution context, `show()` is called on `person.friend`, so `this` inside `show()` points to the current object (`friend`). Inside `display()` (an arrow function), `this` is not defined, so it looks up into the parent lexical scope (`show`) and resolves `friend.name` -> `"jio"`.

---

## Notes
- Use **normal functions** for object methods when you need dynamic `this`.
- Use **arrow functions** for callbacks and situations where you want to inherit `this` from the surrounding scope.
- Arrow functions are not simply shorter syntax; their `this` behavior is fundamentally different.

---

## Implicit Behaviour Summary

### `this` -> Arrow Function
1. **No closure:** `this` -> `window`
2. **If closure:** `this` -> parent scope `this` (lexical `this`)

### `this` -> Normal Function
1. **Normal mode / Sloppy mode:** `this` -> `window`
2. **Strict mode:** `this` -> `undefined`
3. **Inside objects:** `this` -> current object

### Special Cases
1. **Nested objects:**
   ```js
obj1.obj2.play(); // this inside play points to obj2 (nearest object)
    2. **Function expression:**   js
const fn = obj.show;
fn(); // this points to window (or undefined in strict mode)
   ```
3. DOM Event Listeners:
• Normal function: this points to the DOM element that triggered the event (e.currentTarget).
• Arrow function: this points to the outer lexical scope (window).






Interview Questions


Q1. What is the precedence order of this binding rules in JavaScript?

From highest priority to lowest priority:
1. new binding: new Foo() binds this to the newly created instance.
2. Explicit binding: call(), apply(), bind() (Note: bind cannot be overridden by call or apply).
3. Implicit binding: obj.foo() binds this to the object before the dot (obj).
4. Default binding: foo() binds this to window (or undefined in strict mode).
(Arrow functions bypass all 4 rules and strictly use lexical scope).


Q2. What will be the output of an arrow function defined directly as an object property?

```js
const user = {
name: "Tanishq",
sayHi: () => {
console.log(this.name);
}
};
user.sayHi();
```
• Output: undefined
• Reason: Object literals {} do not create a new lexical scope. The enclosing scope of sayHi is the global window object, and window.name is empty/undefined.




Q3. What happens when passing an object method to setTimeout and how do you fix it?

```js
const obj = {
name: "Frontend",
log() {
console.log(this.name);
}
};
setTimeout(obj.log, 1000); // Output: undefined
```
• Reason: setTimeout receives a reference to obj.log and executes it later as a standalone callback (fn()), losing the obj context.
• Fixes:
	1. Wrapper arrow function: setTimeout(() => obj.log(), 1000);
	2. Explicit binding: setTimeout(obj.log.bind(obj), 1000);




Q4. Can you re-bind a function that has already been bound with .bind()?

```js
function show() {
console.log(this.name);
}
const bound1 = show.bind({ name: "First" });
const bound2 = bound1.bind({ name: "Second" });
bound2();
```
• Output: "First"
• Reason: Once a function is bound using .bind(), its this context is permanently locked and cannot be overridden by subsequent .bind(), .call(), or .apply() calls (except when called with new).



Q5. Tricky arguments object + this output question

```js
var length = 10;
function callback() {
console.log(this.length);
}
const data = {
length: 5,
method(fn) {
fn();
arguments0;
}
};
data.method(callback, 1);
```
• Output:
  text 10 2   
• Reason:
	1. fn() is a standalone call, so this points to window, logging window.length (10).
	2. arguments[0]() invokes callback as a method on the arguments array-like object (arguments.0()). Therefore, this points to arguments, and arguments.length is 2 (the two arguments passed to method)




Q6. Normal method vs Arrow method inside an object

```js
const shape = {
radius: 10,
diameter() {
return this.radius * 2;
},
perimeter: () => 2 * Math.PI * this.radius
};
console.log(shape.diameter());
console.log(shape.perimeter());
```
• Output:
  text 20 NaN   
• Reason: diameter is a normal method so this refers to shape (10 * 2 = 20). perimeter is an arrow function so this refers to window, where this.radius is undefined, resulting in 2 * Math.PI * undefined = NaN.




Q7. How do you write a polyfill for call and bind?

```js
// Polyfill for call
Function.prototype.myCall = function (context = globalThis, ...args) {
context.fn = this;
const result = context.fn(...args);
delete context.fn;
return result;
};
// Polyfill for bind
Function.prototype.myBind = function (context = globalThis, ...args1) {
const fn = this;
return function (...args2) {
return fn.apply(context, [...args1, ...args2]);
};
};