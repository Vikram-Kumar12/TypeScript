"use strict";
/*
. Generics
. Generics function
. Generics interfaces
. Generic classes
*/
Object.defineProperty(exports, "__esModule", { value: true });
/*
. create a simple function
function abcd(a:string){}
abcd("hello");
// now I want string, then number, then boolean
abcd(1)
abcd(true) // they show error ki bhai aap string accept kar rhe ho tab aap shirf string hi bhej sakte ho

. es problem se bachne ke liye ham yesa kuchh kar sakte hai
function abcd(a:any){}
abcd("hello");
abcd(1);
abcd(true); // ab koi error nahi aayega, but this is not a good practice, beacuse agr ham (a.) karenge function ke andr tab hame koi bhi method ka suggestion nhi aayega related to 'string', 'number', 'boolean' etc.

. to ham yesa kuchh kar sakte hai
function abcd(a:string | number | boolean){}
abcd("hello");
abcd(1);
abcd(true); // ab koi error nahi aayega, but this is not a good practice,
*/
/*
. Generic function:
. To solve this type of problem, we used generics : hum ak function ko use karte waqt bata sakte hai ki function argument ko kis type se treat kare

function abcd<T>(a:T){
    console.log(a);
    // T -> kuchh bhi ho sakte hai 'chaha', 'nana'
}
abcd<string>("Vikram");
abcd<number>(1);
abcd<boolean>(true); // ab koi error nahi aayega, and we can use methods

// essa bhi chalega bhai:
abcd("Vikram");
abcd(1);
abcd(true); // ab koi error nahi aayega, and we can use methods

*/
/*
. Generic interfaces:
. Basic interface:
interface User{
    name:string,
    age: number,
    rollNumber: number,
    marks: number,
    email: string,
    key: string | number
}
function createUser(obj:User){
    console.log(obj);
}
createUser({
    name: "Vikram",
    age: 22,
    rollNumber: 123,
    marks: 100,
    email: "abcd@gmail.com",
    key: "key1"
});


interface User <T>{
    name:string,
    age: number,
    rollNumber: number,
    marks: number,
    email: string,
    // key: string | number // but ham nhi chhate hai ki hamko bar bar sochna pade ki key mera string hai aa number hai aa or kuchh tab:
    key:T,
}
function createUser(obj:User<string>){
    console.log(obj);
}
createUser({
    name: "Vikram",
    age: 22,
    rollNumber: 123,
    marks: 100,
    email: "abcd@gmail.com",
    key: "key1"
});
*/
/*
. Generic classes:
class BottleMaker{
    constructor(public name:string, public price:number, public color:string){}
}
const b1 = new BottleMaker("Bottle1", 100, "red");


class BottleMaker<T>{
    constructor(public name:string, public price:T, public color:string){}
}
const b1 = new BottleMaker<number>("Bottle1", 100, "red");
*/
//# sourceMappingURL=app.js.map