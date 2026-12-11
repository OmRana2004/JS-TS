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
// const dataCheck = (value: string | number | boolean) => {
//     if (typeof value === "string"){
//         console.log("Jai Shri Ram");
//     } else if (typeof value === "number"){
//         console.log(108);
//     } else {
//         console.log(true);
//     }
// }
// dataCheck("sitaram")
// dataCheck(22)
// dataCheck(false)

                         // Using in oeprator

type User = {
    name: string;
    email: string;
};

type Admin = {
    name: string;
    permissions: string[];
};
function getDetails(person: User | Admin) {

    if ("permissions" in person) {

        console.log(person.permissions);

    } else {

        console.log(person);

    }
}
getDetails({name: "om", email: "om@gmail.com"})
getDetails({name: "om", permissions: ["read", "write"]})