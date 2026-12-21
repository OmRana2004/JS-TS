const chai : (string | number)[] = ["om",22]
console.log(chai);

  // Array of Object
type User = {
    name: string;
    age: number;
    isLogin?: boolean;
}

const user: User[] = [
    {name: "om", age: 22},
    {name: "ram", age: 108}
]
console.log(user.map((x)=>x.age));

  // 2D Array
const arr: number[][] = [
    [1,2,3],
    [4,5,6]
]
console.log(arr);
