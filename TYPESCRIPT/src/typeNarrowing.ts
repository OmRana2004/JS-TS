function data(value: string | number){
    if(typeof value === "string"){
        console.log(value.toUpperCase())
    } else {
        console.log(value.toFixed(2));
    }
}
data("om")
data(22)