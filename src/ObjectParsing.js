// object --> JSON
//JSON--> object
//Javascript object converted to JSON is called serialization (also called as marshelling)
//converting from JSON to JS object this is called de-serialiation or (unmarshelling)

//API automation
//POST call: onlyused JSON, url
//user object in JS--> JSON (Java script object notation)
//JSOn is a string
// designed and inspired by javascript mostly used in API
//once we get response, we get response as JSON : we convert this to the javascript object to validate the response
//


let user = {
    name: 'Tom',
    age:30,
    city:'LA',
    isActive: true,
};// this is object number 1
//Stringfy method converts JS object to JSON serialization
let userJson = JSON.stringify(user); 
// this method id very imp it converst the JSON to jSON string
console.log(userJson);

console.log(typeof userJson);

//just to beautify
let userJson1 = JSON.stringify(user, null, 2); 
console.log(userJson1);


//convert from JSON string to JS OBject - deserialization
let userObj = JSON.parse(userJson);//user number 2
console.log(userObj);
console.log(typeof userObj);

console.log(user.name === userObj.name);// assertion to see if values are matching

console.log('---------------------------------');

let u1 = {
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

// convert from JS object to JSON string - serialization
let custJSON = JSON.stringify(u1, null, 2);
console.log(custJSON);
console.log(typeof custJSON);

// convert from JSON to JS Object - de-serialization
let u1Obj = JSON.parse(custJSON);
console.log(u1Obj);
console.log(typeof u1Obj);

console.log(u1.devices.length === u1Obj.devices.length);
console.log(u1.address.flat === u1Obj.address.flat);
