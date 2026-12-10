           //Using typeof
// function data(value: string | number){
//     if(typeof value === "string"){
//         console.log(value.toUpperCase())
//     } else {
//         console.log(value.toFixed(2));
//     }
// }
// data("om")
// data(22)

            //Using typeof with conditions
const dataCheck = (value: string | number | boolean) => {
    if (typeof value === "string"){
        console.log("Jai Shri Ram");
    } else if (typeof value === "number"){
        console.log(108);
    } else {
        console.log(true);
    }
}
dataCheck("sitaram")
dataCheck(22)
dataCheck(false)