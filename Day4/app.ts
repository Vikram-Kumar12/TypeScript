/*
. Interfaces: eska simple meaning hai object ka same sakal hona chhaiye.

. example1: 
function greet(a:number,b:string){
}
greet(10,"hello");
mene ak function banaya then define kiye ki bhai 'a ' number hoga aur 'b' string hoga.

. example2:
interface User{
    name:string,
    email:string,
    password:string,
    gender?:string, // ye optional hai, man hai to pass kar sakte hai, nahi to nahi bhi kar sakte hai. 
}
function createUser(obj:User){ // jo mera 'object' hoga wo 'User'ke jesa hi hoga, jisko mene 'interface' me define kiya hai.
    obj.name; // ab mujhe 'obj' me 'name' property milegi, kyuki mene 'User' interface me define kiya hai.
}

. createUser({}); // throw an error, agar mujhe koi object pass karna hai to wo 'User' ke jesa hi hona chahiye.

. createUser({name:"John", email:"abcd@gmail.com", password:"12345"}); // abhi ye chalega kyuki ye 'User' ke jesa hi hai.

. createUser({name:"John", email:"abcd@gmail.com", password:"12345", age:35});// ye nhi chalega kyuki 'interface' me mene 'age' define nahi kiya hai, isliye extra properties not allowed hai.

. createUser({name:"John", email:"abcd@gmail.com", password:"12345"}); // chalega

. createUser({name:"John", email:"abcd@gmail.com", password:"12345", gender:"Male"}); // chalega
*/

/*
. Extending Interfaces: khud ka property and sath me parent ka bhi property. Example:
interface User {
    name: string;
    email: string;
    password: string;
}
interface Admin extends User { // 'Admin' interface 'User' interface ko extend kar raha hai.
    role: string; // 'Admin' me extra property 'role' hai.
}
function createAdmin(obj: Admin) {
    console.log(obj.name); // 'obj' me 'name' property milegi kyuki 'Admin' interface 'User' ko extend kar raha hai.
    console.log(obj.role); // 'obj' me 'role' property milegi kyuki 'Admin' interface me define kiya hai.
}
*/

/*
type aliases: ye bhi interface ki tarah hi hota hai, lekin thoda different hota hai. Type aliases se hum kisi bhi type ko ek naam de sakte hain. 

Example1:
let num:number = 10; // ham bolnge ge bhaiye maja nhi aa rh ahai ham eska type hero rakhna chahte hai tab
type hero = number; // ab hamne 'hero' naam ka type alias banaya hai jo 'number' type ko represent karega.
let num: hero = 20; // ab ham 'num' ko 'hero' type ke roop me use kar sakte hain.

. ye ejayda usefull tab aate hai jab ham complex types banate hain.
Example2:
type value = string | number | boolean;
let x : string | number | boolean; // ye jayda lamba hai likhne me, isliye ham type alias ka use karte hain.
let x : value;
*/


