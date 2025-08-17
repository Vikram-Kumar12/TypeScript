"use strict";
/*
. Create function in TypeScript:
function abcd(): string{
    return "abcd";
}
function xyz(): void{
}
*/
Object.defineProperty(exports, "__esModule", { value: true });
/*
. Function types:
function abcd1(name:string, age:number, cb: (value:string)=> void){
    cb("Vikram Kumar")
}
abcd1("Hey",30,(value)=>{
    console.log(value);
})
*/
/*
. Rest and spread operator

. Rest operator:
function abcd(...elem : number[]) : void{
    console.log(elem);
}
abcd(1,2,3,4,5,6,7,8,9,10);

. Spread operator
let array:number[] = [1,2,3,4,5,6,7,8,9,10];
console.log(array);

let array2:number[] = [...array]
console.log(array2);

array2.push(11);
console.log(array2);
*/
/*
. Function overloading:

. In JavaScript, we can only have one function with the same name, but with different arguments. Its okay in JavaScript.
function abcd(name){}
function abcd(){}

. In TypeScript, we basically used function signatures, means function return types.

function abcd(name:string):void;
function abcd(name:string, age:number):number;
function abcd(name:any, age?:any){
    if(typeof name === 'string' && typeof age === 'undefined'){
        console.log("Function with one argument called: " + name);
    }
   if(typeof name === 'string' && typeof age === 'number'){
        console.log("Function with two arguments called: " + name + ", " + age);
        return 10;
    }
    else throw new Error("Invalid arguments");
}
abcd("Vikram");
abcd("Vikram", 30);
console.log("Return value: " + abcd("Vikram", 30)); // This will log the return value of the second call
*/
//# sourceMappingURL=app.js.map