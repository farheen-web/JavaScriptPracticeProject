
//1. simple function: no input and no return
// function name start with small letter
// if we have 2 words then first word small letter and then all other words will start with capoital letter

function test(){ // no input provided in between () // so 0 input// this function does not have a return keyword
    console.log('this is my test function');
    // no return keyword so no output
}
//call a function
// function can be called before function creation ie hoisted
test();

function printInfor(){
    console.log('hello automation');
}
printInfor();

console.log('----------------------------------------');

//2. No inout but some return

function getTrainerName(){
    console.log('get trainer name');
    let trainerName = 'Naveen';
    return trainerName;
}


let name = getTrainerName();
console.log(name);
console.log(getTrainerName());

// 3. Some input and some return
// a simple hack is to type /** once you type this the below block is auto populated */

/**
 * 
 * @param {number} a 
 * @param {number} b 
 * @returns 
 */
function add(a, b){   // these 2 a, b for example are called parameters that we give when we define a function
    console.log('adding 2 numbvers ');
    let c= a+b;
    return c;
}

let res = add(10, 20); // these 2 values are called values or arguments that we give when we call the function
console.log(res);

// AC : craete a function
// which wil calc student marks
// input parameter you have to supply student Name 
//return marks of that student (number)
// if student name is not found ----print studnet is not found and then return -1

/**
 * @param {string} studentName
 * @returns 
 */
function getSTudentMark(studentName){
    console.log('getting marks for student: ' + studentName);
    let marks=-1;

    if(studentName === 'ravi'){
        //return 90;
        marks = 90;
    }
    else if (studentName === 'uday'){
        //return 80;
        marks = 80;
    }
    else if (studentName === 'ankit'){
        //return 100;
        marks = 100;
    }
else{
    console.log(`${studentName} student name is not found`);
    //return -1;
}
return marks;

}
let m1 = getSTudentMark('ankit');
console.log(m1);// function can return only 1 entity, will return only one value


console.log('==================================');


/**
 * 
 * @param {string} studentName 
 */
function getMarks(studentName){
      console.log('getting marks for student: ' + studentName);
      switch(studentName.trim().toLowerCase()){
        case 'ravi':
            return 90;
        case 'pooja':
            return 80;
        case 'uday':
            return 100;
        default:
            console.log(`${studentName} is not found `);
            retuen -1;
      }
};
let m2 = getMarks('Ravi');
console.log(m2);


console.log('==================================');
/**
 * 
 * @param {number} productPrice 
 * @param {number} TextTrack 
 * @param {number} lateFee 
 * @return this will return the total billing amount
 */
function getTotalBilling(productPrice, tax, lateFee){
    console.log('calculating the final billing ........');
    return productPrice + tax + lateFee;
};
let amt = getTotalBilling(1000, 10, 20);
console.log(typeof getTotalBilling);
console.log(getTotalBilling.name);
console.log(getTotalBilling.length);

//functions are always non-primetive and will be stored in heap memory
// whenever we are calling a function we will need memory, so calling of function will have memory in stack memory.
// test functon will be called in stack memory : a stack is created in stack memory 
//LIFO means last in first out - function calling back to back each other then we follow LIFO as it will be stackked inside the stack memory
// f we call a function 100 times stack is created 100 times
// This is the way stack memory is allocated and deallocated.
// for heap memory we need a complex logic as we have to make sure 