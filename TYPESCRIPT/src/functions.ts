                    // ON THE GO DECLARATION TYPE
// function makeChai(type: string, cups: number) {
//     console.log(`Making ${cups} cups of ${type} Chai`);
// }
// makeChai("masala", 2)

        // PRE DECLARE TYPES
// type Chai = {
//     type: string;
//     cups: number
// }

// const chai = (c: Chai) => {
//     console.log(c);
// }
// chai({type: "masala", cups: 2})

// function chai(): number {
//    return 25
// }
// const price = chai()
// console.log(price);

       //  Union in Function Return Types
// function getChaiPrice(size: "small" | "large"): number | string {
//   if (size === "small") {
//     return 20; // returns number
//   }
//   return "Out of stock"; // returns string
// }

// console.log(getChaiPrice("small")); // Output: 20
// console.log(getChaiPrice("large")); // Output: Out of stock


//     //Union with Object Types (in Narrowing)
// type HotChai = { type: string; temperature: number };
// type IcedChai = { type: string; iceCubes: number };

// function serveChai(chai: HotChai | IcedChai) {
//   if ("iceCubes" in chai) {
//     console.log(`Serving iced ${chai.type} with ${chai.iceCubes} ice cubes`);
//   } else {
//     console.log(`Serving hot ${chai.type} at ${chai.temperature}°C`);
//   }
// }

// serveChai({ type: "lemon", temperature: 40 });

   // Optional Parameters (?)
function greet(name:string, age?:number) {
    if(age){
        console.log(`Hello ${name}, Your age is ${age}`); 
    }else{
        console.log(`Hello ${name} how are you.`);
    }
} 
greet("om",22)
greet("RAM")

setTimeout(()=>{
    
})