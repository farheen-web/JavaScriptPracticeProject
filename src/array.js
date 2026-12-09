//collection of silimar or diff data in JS
//Array : []
//ifall values in aray are same like either string or number then it is called homogeneous array
//if all values are difefrent then it is called hetrogeneous array

let num = [10, 20, 30, 40]; //0-3; length = 4

console.log(num);

console.log(num[0]);
console.log(num[3]);
console.log(num[4]);//undefined
console.log(num[-1]);//undefined

//LI = 0;
//HI = len-1;
//len = HI+1;

console.log(num.length);
console.log("li = " + 0);
console.log("Hi = " + (num.length-1));

num[4] = 50;
console.log(num);
console.log(num.length);

num[10] = 100;
console.log(num);
console.log(num[8]);
console.log(num[9]);
console.log(num[10]);

num[8] = 900;
num[10] = 400;
console.log(num);
console.log(num[8]);
console.log(num[9]);
console.log(num[10]);

console.log('-------------------------------------');

let name = ['tom', 'ravi'];

console.log(name);

name[0] = 'naveen';
console.log(name);
name[5] = 'rohit';
console.log(name);

console.log('-------------------------------------');
let empData = ['pratik', 30, 'SDET1', 'IBM', 12.33, true];
console.log(name);

console.log(typeof empData);//object

console.log('-------------------------------------');
const p =[10,20,30];//3
p[0] = 500;
console.log(p);
console.log('-------------------------------------');

//string array
let product = ['macbook', 'imac', 'samsumg'];
console.log(typeof product);

console.log('-------------------------------------');

let nm = Array.of(1,2,3);
console.log(nm);

console.log('-------------------------------------');

let pro = Array.from('playwright');
console.log(pro);
console.log(pro[3]);

let pr = Array.from(12345);
console.log(pr);