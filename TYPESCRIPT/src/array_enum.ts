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
// const chaiTuple: [string, number] = ["masala", 20]
// console.log(chaiTuple);


                     // NAMED TUPLE
// const user: [name: string, age: number] = ["om", 22]
// console.log(user);

// const t : [string, number] = ["om",22]
// console.log(t);
// t.push("ram",108)
// console.log(t);


//     // ENUM
// enum Chai {
//     MASALA,
//     GIGNGER,
//     NORMAL
// }
// function chai(c: Chai) {
//     console.log(c);
// }
// chai(Chai.NORMAL)

//   ////////////////
// enum ChaiType {
//     MASALA = "masala",
//     GINGER = "ginger",
//     NORMAL = "normal"
// }
// function chaitype(ct: ChaiType) {
//     console.log(`Making ${ct} Chai`);
// }
// chaitype(ChaiType.GINGER)

// /////////////////////////
// enum Sugars {
//     LOW = "1TPS",
//     MEDIUM = "2 TPS",
//     HIGIH = "3TPS"
// }
// const s = Sugars.MEDIUM
// console.log(s);

// let chaiI : [name: string, price: number] = ["masala", 20]
// console.log(chaiI);

// type Lan = {
//     name: string;
//     rating: number;
//     know: boolean
// }

// const langs : Lan[] = [{
//     name: "JS",
//     rating: 5,
//     know: true
// },
// {
//   name: "TS",
//     rating: 5,
//     know: true  
// }
// ]

// console.log(langs);

// enum PaymentStatus {
//     Pending = "PENDING",
//     Paid = "PAID",
//     Failed = "FAILED"
// }

// function updatePayment(status: PaymentStatus){
//     console.log("Your Payment Status is: ", status);
// }
// updatePayment(PaymentStatus.Pending)
// updatePayment(PaymentStatus.Paid)

            // PRODUCTION WAY
// type PaymentStatus = "PENDING" | "PAID" | "FAILED"

// function updatePayment(status: PaymentStatus){
//     console.log("Your Payment Status is: ", status);
// }
// updatePayment("PENDING")
// updatePayment("PAID")

let user: [number, string] = [22,"om"];
console.log(user);
let newU = user.map((newU) => newU.toString().toUpperCase())
console.log(newU);

type UserRecord = [number, string, string];

const user1: UserRecord = [
    101,
    "Om",
    "om@gmail.com"
];

const user2: UserRecord = [
    102,
    "Rahul",
    "rahul@gmail.com"
];

console.log(user1,user2);









