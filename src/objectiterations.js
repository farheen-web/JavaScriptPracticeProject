/*let user = {
    name: 'Tom',
    age:30,
    city:'LA',
    isActive: true,
};

// for in loop will be used
for (let key in user)
{
   // console.log(key); // name age city isActive
    //console.log(user[key]); // TOM 30 LA true
    console.log(key, ':', user[key]); // name:TOM age:30 city:LA isActive:true
}*/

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
    },
    devices:['iPhone', 'mouse', 'keyboard']
};
for (let key in user)
{
   // console.log(key); // name age city isActive
    //console.log(user[key]); // TOM 30 LA true
    console.log(key, ':', user[key]); // name:TOM age:30 city:LA isActive:true
}
console.log(user.devices.length);