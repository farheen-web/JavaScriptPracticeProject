console.log(10 == 10);
//if else block,logic
//if if if else
//if elseif else
//nested if
//switch case

let x=10;
if(x>=10){
    console.log("Satisfied");
}
else{
    console.log("bye");
}

let marks = 95;


let browser1 ='chrome'; //----parllel if if if else condition---
// 2 problem one if condition is satified
//why the code is going to next if. 2) clear bug if the last if is not satisfied why itsgoing to else part
//so writibg code like this is not correct way

if(browser1 === 'chrome'){
    console.log('launch chrome browser');
}
if(browser1 === 'firefox'){
    console.log('launch firefox browser');
}
if(browser1 === 'edge'){
    console.log('launch edge browser');
}
if(browser1 === 'safari'){
    console.log('launch safari browser');
}

else{
    console.log('Please pass right browser ' + browser);
}

console.log('if elseif else if----')

//switch case
let browser = 'opera';
switch(browser){
    case 'chrome':
        console.log("launch chrome: ");
        break;
    case 'firefox':
        console.log("launch FF: ");
        break;
    case 'edge':
        console.log("launch edge: ");
        break;
    case 'safari':
        console.log("launch safari: ");
        break;
    default:
        console.log("Invalid browser: ");
        break;
}