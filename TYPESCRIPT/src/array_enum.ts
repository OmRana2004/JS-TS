// const chai : (string | number)[] = ["om",22]
// console.log(chai);

  // Array of Object
// type User = {
//     name: string;
//     age: number;
//     isLogin?: boolean;
// }
// const user: User[] = [
//     {name: "om", age: 22},
//     {name: "ram", age: 108}
// ]
// console.log(user.map((x)=>x.age));

  // 2D Array
// const arr: number[][] = [
//     [1,2,3],
//     [4,5,6]
// ]
// console.log(arr);


   // TUPLE
// const chai: [string , number] = ["masala", 20]
// console.log(chai);

// const user: [name: string, age: number] = ["om", 22]
// console.log(user);

    // ENUM
enum Chai {
    MASALA,
    GIGNGER,
    NORMAL
}
function chai(c: Chai) {
    console.log(c);
}
chai(Chai.NORMAL)

  ////////////////
enum ChaiType {
    MASALA = "masala",
    GINGER = "ginger",
    NORMAL = "normal"
}
function chaitype(ct: ChaiType) {
    console.log(`Making ${ct}`);
}
chaitype(ChaiType.GINGER)

/////////////////////////
enum Sugars {
    LOW = "1TPS",
    MEDIUM = "2 TPS",
    HIGIH = "3TPS"
}
const s = Sugars.MEDIUM
console.log(s);


