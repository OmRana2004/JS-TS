// const user : {
//     name: string;
//     age: number;
//     isActive: boolean
// } = {
//     name: "om",
//     age: 22,
//     isActive: true
// }
// console.log(user.name);
// console.log(user.age);

              // OPTIONAL PROPERTY

// type User = {
//     name: string;
//     age?: number;
//     isActive: boolean
//     permission?: string[];
// };

//     const user1: User = {
//     name: "om",
//     isActive: true,
//     permission:["ram", "sita"]
//     }
//     const user2: User = {
//     name: "om",
//     age: 22,
//     isActive: true
//     }
    

// console.log(user1.name);
// console.log(user2.age);
// console.log(user1.permission);

       // Object with Array Properties
type User = {
    name: string;
    age?: number;
    isActive: boolean
    permission: string[];
};
const user: User = {
    name: "om",
    isActive: true,
    permission:["ram", "sita"]
    }
    console.log(user.name);
    console.log(user.permission);
    
