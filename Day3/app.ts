/*
Type Inference: Jab aap variable ka type na bataye, or usme koi value assign kar de or wo variable us value ke according apna type define karta hai usko hi ham Type Inference kehte hain. Example:
let a = 10; // TypeScript ko pata hai ki a ka type number hai
let b = "Hello"; // TypeScript ko pata hai ki b ka type string hai
let c = true; // TypeScript ko pata hai ki c ka type boolean hai
*/

/*
Type annotation: Jab aap variable ka type explicitly define karte hain with the help of colon (:), to usko Type Annotation kehte hain. Example:
let a: number = 10; // TypeScript ko pata hai ki a ka type number hai
let b: string = "Hello"; // TypeScript ko pata hai ki b ka type string
let c: boolean = true; // TypeScript ko pata hai ki c ka type boolean hai
let d: number | string | boolean ; // TypeScript ko pata hai ki d ka type number, string ya boolean ho sakta hai
d = 10; // ab d ka type number hai
d = "Hello"; // ab d ka type string hai
d = true, // ab d ka type boolean hai
d = []; // ab d ka type array hai, lekin ye error dega kyunki d ka type sirf number, string ya boolean ho sakta hai
*/