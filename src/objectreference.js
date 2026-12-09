let user1 = {
    name: 'Tom',
    age:30,
    city:'LA',
};
let user2 = {
    name: 'Ankita',
    age:20,
    city:'Pune',
};

let user3 = {
    name: 'Pravin',
    age:40,
    city:'Delhi',
};
console.log(user1);
console.log(user2);
console.log(user3);

console.log('-------------------');

user1=user2;
console.log(user1);
console.log(user2);
console.log(user3);

console.log('-------------------');

user2=user3;
console.log(user1);
console.log(user2);
console.log(user3);

console.log('-------------------');

user3 = user1;
console.log(user1);
console.log(user2);
console.log(user3);

console.log('-------------------');


