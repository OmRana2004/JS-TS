interface User {
    name: string;
    age: number;
}

const user:User =  {
  name: "om",
  age: 22
};

console.log(user);

type User1 = {
    name: number;
    age: string
}

const user1:User =  {
  name: "om",
  age: 22
};

console.log(user);