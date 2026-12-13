// let title: (string | number)[] = [1,"one",2,"two"]
// console.log(title);

// const user:{name:string, age:number, engineer: (boolean|string)[]} = {
//     name: "OM",
//     age: 22,
//     engineer: ["yes",true]
// }
// console.log(user);

// interface User {
//     name: string;
//     age: number;
//     engineer: (boolean | string)[]
// }
// let user1: User = {
//     name: "RAM",
//     age: 22,
//     engineer: [true, "yes"]
// }
// console.log(user1);




// const userName = "RAM"
// console.log(userName);


// function greet(name: string): string {
//     return `Hello ${name}`
// }
// console.log(greet('om-rana'));
// // console.log(greet(22));




// let uname : {name: string , age: number} = {
//     name: "om",
//     age: 22
// }

// console.log(uname);

// let test:(string | number)[] = ["om", 22]
// console.log(test);

// let om : {name: string}


// function printId(id:string | number | boolean){
//     console.log(id);
// }
// printId("om")
// printId(22)
// printId(true)

// const printId = (id : string | number) => {
//    console.log(id);
   
// }
// printId("om")
// printId(22) 

// let name : string | number = 22;
// // name = 'om'
// console.log(name);

// let value: unknown = "omrana"
// let len = (value as string).length
// console.log(len);

// let data : unknown = "om"
// if(typeof data === "string"){
// console.log(data.toUpperCase());
// }
// if(typeof data === "number"){
//     console.log(data.toFixed(2));  
// }

// let value: any;

// value = "Hello";
// console.log(value.toUpperCase());
// value = 100;
// console.log(value.toFixed(2));

// value = true;


// let value : unknown = 22
// if(typeof value === "string"){
//     console.log(value.length);
// } else {
//     console.log("INVALID INPUT!");
    
// }



// let om : unknown = "rana"
// let len = (om as string).length

// console.log(len);

// let greeting = (greet: unknown) =>{
//     if(typeof greet === "string"){
//         console.log(`hi your name is ${greet}`);
//     } else {
//         console.log("invalid input");
        
//     }
// }
// greeting("om")
// greeting(22)

// let greet : unknown;
// greet = "om"
// console.log(greet);

// function infiniteLoop(): never {
//   while (true) {
//     console.log("Running...");
//   }
// }
// infiniteLoop()

// type TeaType = "masala" | "ginger" | "lemon"
// const order = (t : TeaType) => {
//     console.log(t);
    
// }
//  order("lemon") 







