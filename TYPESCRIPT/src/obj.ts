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

          // Readonly Properties
// type User = {
//     readonly id: number;
//     name: string;
// };

// const user: User = {
//     id: 101,
//     name: "Om"
// };
// console.log(user);

// user.name = "ram"
// // user.id = 102 // YEA COMPILE TIME PAR ERROR DEGA
// console.log(user);



       // Object with Array Properties
// type User = {
//     name: string;
//     age?: number;
//     isActive: boolean
//     permission: string[];
// };
// const user: User = {
//     name: "om",
//     isActive: true,
//     permission:["ram", "sita"]
//     }
//     console.log(user.name);
//     console.log(user.permission);


      // MIXED ARRAY
// type Users = {
//     name: string;
//     skills: (string | number)[];// Mixed Array ([] ke saath)
// };

// const users: Users = {
//     name: "Om",
//     skills: ["JavaScript", "TypeScript", "React", "Node.js",22,108]
// };

// console.log(users.skills);


                 	// Partial<User>
// type User = {
//     name: string;
//     age: number;
//     email: string
// }

// function updateUser (id: number, user: Partial <User>) {
//     console.log("ID -" ,id);
//     console.log(user);
    
// }
// updateUser(108,{
//     name: "RAM"
//     });
// updateUser(101,{
//     name: "OM",
//     age: 22
//     });

type User = {
    name: string;
    age: number;
    email: string;
};

const updateUser: Partial<User> = {
    name: "Om"
};
console.log(updateUser);

const uUser = (user: Partial <User>) => {
    console.log(user);
    
}
uUser({age: 22})

