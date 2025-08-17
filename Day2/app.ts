/*
. Primitive data types: number, string, boolean, null, undefined, symbol, charater
. Primitive ko directly copy kar sakte hai
. Example:
var x = 10;
var b = x;
*/

/*
. Reference data types: [], {}, ()
. Reference ko directly copy nhi  kar sakte hai
. Example:
var arr1 = [1, 2, 3];
var arr2 = arr1; // arr2 is a reference to the same array as arr1
*/

/*
. Tuples: It is a special type of array in which we diffine the size of array and the type of each element in the array. Example:
let tuple: [number,string] = [1,"Hello"];
let tuple2: [number,string] = ["Hello",1]; // This will give an error because the types do not match the defined tuple type
let tuple3: [number,string] = [1,"Hello",4]; // This will give an error because the size of the tuple is not matching the defined tuple type
*/

/*
. Enums: It is a special type of data type in which we can define a set of named constants. Example:
enum StatusCodes {
    OK = 200,
    NotFound = 404,
    InternalServerError = 500
}
Usage of Enums
StatusCodes.OK; // 200
StatusCodes.NotFound; // 404
StatusCodes.InternalServerError; // 500
*/

/*
. Any: Kisi bhi variable ka data types 'any' tab hota hai jab, ham basically usko define kar dete hai or ham koi value assign nhi karte aa phir ye nhi batate ki bhai ki future me ham tumne xyz data store karenge. Example:
let x; // Data type is any
x = 10; // Now x is a number
x = "Hello"; // Now x is a string, Lekin ham typescript used kar rhe hai to basically ham variable ka data type define karte hai, taki future me koi problem na ho.

. This is good practice:
let a:number = 10; // Data type is number
a = "Hello";  // This will give an error because the data type of a is number
*/

/*
. Unknown: Ye bhi kisi bhi variable ka data type hota hai, lekin isme hamko variable ki value ko use karne se pehle usko check karna padta hai. Example:
let y: unknown; // Data type is unknown
y = 10; // Now y is a number
y = "Hello"
if (typeof y === "number") {
    console.log(y + 10); // This is valid because we have checked the type of y
}
y = "Hello"; // This will give an error because we have not checked the type of y
*/

/*
. Void: Ye kisi bhi function ka return type hota hai, jo ki koi value return nahi karta. Example:
function greet1(): void {
    console.log("Hello");
}
greet1(); // This will print "Hello"
function greet2(): number {
    return 12; // This function returns a number
}
greet2(); // This will print "Hello"
function greet3(): string {
    return "Vikram"; // This function returns a string
}
greet3(); // This will print "Hello"
*/

/*
. Null: 
let z: null = null; // Data type is null

. Undefined: 
let w: undefined = undefined; // Data type is undefined

. Never: Ye kisi bhi function ka return type hota hai, jo ki kabhi bhi return nahi karta. Example:
function throwError(): never {
    throw new Error("This is an error");
}
*/