/*
. Create a class :
class className{
    // Define property
    name = "John Doe";
    age = 30;
    roll = 101;
}
let c1 = new className(); // Create an instance of the class
*/

/*
. Contructor:
class BottleMaker{
    constructor(public name: string, public year: number) {}
}
let b1 = new BottleMaker("Milton",2020);

class Music{
    constructor(public name:string, public artis:string, public thumbnail:string = "thumbnail.jpg", public length:number, public free:boolean) {}
}
let m1 = new Music("Song Name", "Artist Name", "thumbnail.jpg", 240, true);
*/

/*
. public, private and protected:

. public:
class BootleMaker1{
    constructor(public name:string){}
}
let b1 = new BootleMaker1("Milton");
b1.name = "Milton 2"; // Allowed, as name is public

. private:
class BootleMaker2{
    constructor(private name:string){
        this.name = "Milton 2"; // Allowed, as we are accessing the private property within the class
    }
}
let b2 = new BootleMaker2("Milton");
// b2.name = "Milton 2"; // not allowed, ye hamko error de rha hai ki bhai aap private property ko access nahi kar sakte, lekin phir bhi complie ho jayega and name will be "Milton 2".

. protected:
class BootleMaker3{
    constructor(protected name:string){
        this.name = "Milton 2"; // Allowed, as we are accessing the protected property within the class
    }
    changeName(){
        this.name = "Milton 2";
    }
}
let b3 = new BootleMaker3("Milton");
// b3.name = "Milton 2"; // not allowed, ye hamko error de rha hai ki bhai aap protected property ko access nahi kar sakte, lekin phir bhi complie ho jayega and name will be "Milton".
b3.changeName();


. Public -> kahi bhi access kar sakte hai
. Private -> sirf class ke andar access kar sakte hai
. Protected -> class ke andar aur uske child class ke andar access kar sakte hai
*/

/*
. Readonly properties: agr ham kisi property ka value nhi change nhi karna chhate hai, jo ak bar de diya wahi rahna chhaiye to us case me ham readonly property ka use karte hai.
class BootleMaker4{
    constructor(public readonly name:string){}
    changeName(){
        // this.name = "Milton 2"; // not allowed, ye hamko error de rha hai ki bhai aap readonly property ko change nahi kar sakte
    }
}
let b4 = new BootleMaker4("Milton");
b4.changeName()
*/

/*
. Getters and Setters:
class User{
    constructor(public name:string, public age:number){}
    // Getter for name
    getName(){
        return this.name;
    }
    // Setter for name
    setName(newname:string){
        this.name = newname;
    }
}
let u1 = new User("John Doe", 30);
console.log(u1.getName()); // John Doe
u1.setName("Jane Doe1");
console.log(u1.getName()); // Jane Doe1

. But typeScript bolta hai bhai aap bar bar getter() and setter() create and call mt karo, instead of that use get and set keywords.

class User{
    constructor(public name:string, public age:number){}
    // Getter for name
    get getName(){
        return this.name;
    }
    // Setter for name
    set setName(newname:string){
        this.name = newname;
    }
}
let u1 = new User("John Doe", 30);
console.log(u1.getName); // John Doe
u1.setName = "Jane Doe1";
console.log(u1.getName); // Jane Doe1
*/

