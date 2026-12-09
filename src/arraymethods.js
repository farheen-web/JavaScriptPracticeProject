
let  num = [10, 20, 30, 40];

//push (last), unshift, pop, shift

console.log(num.length);//4
console.log(num);
num.push(50); //will be added after the last index, at the end
console.log(num);
num.unshift(5);// will be added at the lower ndex it 0th index in the begining
console.log(num);

let i = num.pop();//remove the last element
console.log(num);
console.log(i);

num.shift()// remove the first value
console.log(num);

//splice - ver important for interview
let fruits = ['apple', 'grapes', 'banana', 'cherry'];
console.log(fruits);

//fruits.splice(0,1,'melon'); //slice will take 3 parameters ie it it will shows from where to strat then until where 1 and then in place of 1st what we want to add

fruits.splice(fruits.length, 0, 'berries');
console.log(fruits);



console.log('-----------------------------');

let marks = [1,2,3,4,1,5,6,1];

//console.log(marks.indexOf(5));//5
//console.log(marks.indexOf(4));//3
//console.log(marks.indexOf(50));//-1

console.log(marks.indexOf(1));//0 ist occurrence of 1

console.log(marks.indexOf(1,marks.indexOf(1)+1));//4 - 2nd occurene of 1
let p = marks.indexOf(1,marks.indexOf(1) +1);
console.log(marks.indexOf(1, p+1));

let myfruits = ['apple', 'grapes', 'banana', 'apple', 'cherry', 'apple'];

console.log(myfruits.indexOf('apple'));//0

console.log(myfruits.indexOf('apple',myfruits.indexOf('apple')+1));//3

let f= myfruits.indexOf('apple',myfruits.indexOf('apple')+1);
console.log(myfruits.indexOf('apple', f+1));//5
