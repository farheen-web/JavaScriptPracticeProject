// ++ and --
//increment and decrement

//1. post (later/later) increment:
let a = 1;
let b= a++; //post increment : increment the value of a later and first ASSIGN values to b so thats why first values is given to b and then values 
//of a is increased by 1 so its 2

console.log(a);//2
console.log(b);//1

let x=-99;
let y=x++;
console.log(x);//-98
console.log(y);//-99

let total = 10;
console.log(total++);
console.log(total);

//2. preincrement/first increment
let p = 1;
let q=++p;
console.log(p);//2
console.log(q);//2

let p1 = -999;
let q1=++p1;
console.log(p1);//-998
console.log(q1);//-998

let u = 0;
let v=++u;
console.log(u);//1
console.log(v);//1

//3. post/later/after decrement

let m=2;
let n=m--;
console.log(m);//1
console.log(n);//2

//4. pre/before decrement
let t=2;
let r=--t;
console.log(t);
console.log(r);

let bill=100;
console.log(--bill);//99
console.log(bill);//99

