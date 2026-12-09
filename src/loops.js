//print 1 to 10
//while loop

let i = 1;

while(i<=10){
    console.log(i);
    i++;
}


console.log("------------------------------");
//while loop

let j =1;

while (j<=50)
{
    console.log(j);
    if (j%5 ==0)
    {
         console.log("Hello");
         break;
    }
    j++; //5
}
 console.log(j); //5

 
console.log("------------------------------");
//for loop

//1 to 10

for(let p=1; p<=10; p++)
{
    console.log(p);
}

console.log("------------------------------");

for(let k=10; k>=1; k--)
{
    console.log(k);
}


console.log("------------------------------");

for(; ; )
{
    console.log("Welcome");//this will print infinte loop
  
}
console.log("------------------------------");

//do while loop:
//1 to 10
let k = 1;
do
{
    console.log(k);
    k++;
}
while(k <= 10);

//use cases of while loop:
//1. wait for element on the page: 0 2 5 10 15 20
//2. wait for page loading : 0 2 5 10
//3. calendar: march 2027
//4. webtable pagination:
//5. infinite scrolling: linkdin, insta, fb:

// use cases of for loop: when number of iterations are fixed
//1. drop-down: month : 1 to 12
//date: 1 - 31
//array: static array (fixed)

//use cases for do-while:
//1. element is already present on the page.....click on the element --- break it

//while loop to reverse 10 to 1
let w = 10;
while(w>=1  )
{
    console.log(w);
    w--;
}

//do while loop

let f=10;
do
{
    console.log(f);
    f--;
}
while(f>=1);
