// interface User {
//     name: string;
//     age: number;
// }

// const user:User =  {
//   name: "om",
//   age: 22
// };

// console.log(user);

// type User1 = {
//     name: number;
//     age: string
// }

// const user1:User =  {
//   name: "om",
//   age: 22
// };

// console.log(user);

// function chai(order: {type: string; sugar: number}) {
//   console.log(order);
// }
// chai({type: "ginger", sugar: 2})

// type Chai = {
//   type: string;
//   price: number
// }

// function chai(order : Chai) {
//   console.log(`Making ${order.type} chai`);
// }
// function bill(order : Chai) {
//   console.log(`bill of ${order.type} chai is: ${order.price}`);
// }

// const myOrder: Chai = {type: "ginger", price: 20}

// chai(myOrder)
// bill(myOrder)

// type TeaType = "ginger" | "lemon" | "masala"

// const tea = (t : TeaType[]) => {
//   console.log(t);
// }
// tea(["masala", "ginger"])

// interface User {
//   name: string;
//   age: number;
//   isUser: boolean
// }
// const user : User = {
//   name: "om",
//   age: 22,
//   isUser: true
// }
// console.log(user);

 // ########################################################################################
   // Yahan & ko intersection operator kehte hain.
  //   Iska matlab Admin mein User ki saari properties + permissions property hongi.
// type User = {
//   name: string;
//   email: string
// }
// type Admin = User & {
//   permission: string[]
// }

// const user = (u : User) => {
//   console.log(u);
// }
// user({name: "om", email: "om.gmail.com"})

// const admin = (a : Admin) => {
//   console.log(a);
// }
// admin({name: "om", email: "om.gmail.com", permission:["editing", "tempring"]})

// #######################################################################################
  // Yahan extends ka use karke Admin ne User ka structure inherit kar liya.
// interface User  {
//   name: string;
//   email: string
// }
// interface Admin extends User  {
//   permission: string[]
// }

// const user = (u : User) => {
//   console.log(u);
// }
// user({name: "om", email: "om.gmail.com"})

// const admin = (a : Admin) => {
//   console.log(a);
// }
// admin({name: "om", email: "om.gmail.com", permission:["editing", "tempring"]})

interface User {
  name: string;
  email: string
}

interface Admin extends User {
  permissions: string[]
}

const user = (u: User) => {
  console.log(u);
}
user({name: "om", email: "om.gmail.com"})

const admin = (a: Admin) => {
  console.log(a);
}
admin({name: "admin", email: "admin.gmail.com", permissions: ["edit", "checking", "remove"]})

