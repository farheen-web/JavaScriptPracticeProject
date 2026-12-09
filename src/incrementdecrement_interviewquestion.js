// interview question

let i= 11;
let j = i++ + ++i;
        // 11 + 13

console.log(i);//13
console.log(j);//24


let a=11, b = 22, c;
c= a + b + a++ + b++ + ++a + ++b;

console.log(a);
console.log(b);
console.log(c);

let m=0;
let n = m++ - --m + ++m - m--;
console.log(m);
console.log(n);

let q = 19, s = 29, t=9;
let w = q-- - s-- - t--;
console.log(q);
console.log(s);
console.log(t);
console.log(w);

let i1 = 11;
let j1 = --(i++); // this will give error as -- cannot come with ()