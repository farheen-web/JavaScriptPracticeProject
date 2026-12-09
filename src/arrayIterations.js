
let num = [10, 20, 30, 40]; //0-3, l=4

// tpo proint all the values of array: use for loop
//index based loop

for (let i = 0; i<= num.length-1; i++)
{
    console.log(num[i]);
}


console.log('----------------------------');
//for ... of loop:

for(let e of num)
{
    console.log(e);
}


//mostly used for of loop: iterate the values
//drawback as this just goes in forward direction

let p = [100,200,300,400,500];

//for(let f of p)
{
    //console.log(f);
 //   console.log(p[4]);
}

console.log('-------------------------------');

//for in loop: iterate the index 
// for in can be used in objects

for (let  k in p)
{
    console.log(k, p[k]);
}

console.log('-------------------------------');
let empData=['pratik', 30, 'SDET1', 'IBM', 12.33, true];//0-5; len = 6

for(let e of empData)
{
    console.log(e);
    if(e==='SDET1')
    {
        console.log('10% hike');
        break;
    }
}

let empData1=['pratik', 30, 'SDET1', 'IBM', 12.33, true];//0-5; len =
//for (let i = empData1.length-1; i>=0; i-- )
//{
  //  console.log(empData1[i]);
//}

