let user = {
    name: 'Tom',
    age:30,
    city:'LA',
    isActive: true,
};

user = null;//if object is pointing to nullyou cannnotaccess anything

console.log(user.name);// null.name: type error

let u1 = {
    name: 'naveen',
    age: 30,
    city: 'pune'
};

user = u1;