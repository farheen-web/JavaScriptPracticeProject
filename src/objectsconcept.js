//object - non-primetive, no fixed memory
//reference typ
//every object has property and reference name

//saved as key-value pair format

let user = {
    name: 'Tom',
    age:30,
    city:'LA',
    isActive: true,

    address: {
        flat: 101,
        zip: 5454545,
        lat: 10.34,
        long: 11.22
    }
};

console.log(user);

//obj is createdin heap memory and the reference nameis stored in stack memory
//this looks like Json but this is not a json



console.log(user.name);
console.log(user.age);
console.log(user.number);
console.log(user.city);
console.log(user['isActive']);

console.log(user.address.flat);
console.log(user.address.zip);
console.log(user.address['flat']);

user.email = 'tom@gmail.com';

console.log(user);

delete user.age;
console.log(user);

user.namw= 'TOM Automation';
console.log(user);