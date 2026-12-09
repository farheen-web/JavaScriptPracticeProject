let num= [1,2,3,4,5];

/*for(let e of num){
   console.log(e);
}*/

//let count = num.length-1;
//reverse
/*for (let e of num)
{
    console.log(num[count]);
    count--;
}*/

for (let e of num)
{
    let count = num.length-num.indexOf(e)-1; //4
    console.log(num[count]);
}

console.log('-----------------------------');

let counter = num.length - 1; //1
for(let e in num)
{
    e= counter;//3
    console.log(num[e]);
    counter--;
}

