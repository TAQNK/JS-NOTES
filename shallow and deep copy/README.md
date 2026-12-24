**SHALLOW AND DEEP COPY**



**CALL BY VALUE**
Ex : let a = 10;
    let b = a ;
    b += a ;
    console.log(b + " , " + a); //20 , 10

    <!-- Both will have different values why ?  because a and b are stored in stack mem and if we try to copy/ pass the refrences 
    the value if prmitive it will just copy the value not the refrence address. -->

Ex : let c = [1,2,3]
    let d = c;
    d.push(10);
    console.log(d);
    console.log(c);

    <!-- Both c and d are non prmitive their refernce holder i.e c and d are stored in stack but the object is present in the heap
    And when one reference get copy/pass to other if the value is non - prmitive the object doesnt get created sepratly then copied but the adderess is passed so they both share the same object.  -->
    <!-- draw the memory diagram for reference -->


**SHALLOW COPY**
What?
Copying the older objects values and creating a new object using the older object.At the top level . (What is top level? Related to nested objects.That gets ignored when copying value only the top level keys are copied.)
How ?
1. Spread Operator 
    let obj1 = {
        name : "tanishq",
        id : 101
    }
    let obj2 = { ... obj1}
    obj1.name = "new name"
    console.log(obj1); // will have new name
    console.log(obj2); // will have tanishq 

    But ,
    let obj3 = { ... obj1 , nestedObj : {add : "2312 adas" , addID : 122}};
    let obj4 = {...obj3}

    obj3.nestedObj.add =  "123132"
    console.log(obj3); // will have add : "123132"
    console.log(obj4); // will have add : "123232"
    
    As only the top level elements are copied not the nested ones. The nested will still point to the original object nested value .
    To have nested objects to also get copied use deep object (cloning).

2. Object.assign({}, originalObj);

3. Array Methods : 
    slice() , concat() , Array.form()
When?




**DEEP COPY**
When we want the nested objects to also get copied not just the top level ones.
In this nested object will not point to original nested objects but get their own seprated object created.
How?
1.JSON.Stringify() and parse()
2.structuredClone()
    This works in modern , native and node.js built in method. It handles the nested objects.
    Also the circular refernces .
    let user1 = {
        name : "tanishq",
        age : 22 ,
        add : {
            place : "delhi",
            flat : 121
        }
    }

    let user2 = structuredClone(user1)
    user2.add.place = "bangl."

    console.log(user1); // place : delhi
    console.log(user2); // place : bangl.

3.
