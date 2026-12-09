

function login(){
    console.log('login to app');
    search();
}
function search(){
    console.log('perform search');
    addToCart();
}
function addToCart(){
    console.log('add to cart');
    //login();// this is called function calling: in this case stack memory is getting allocated and get added: stack memory will not create 
    //stacks tll infinite but it will reach a point and reach the limit and give an error saying stack overflow: 
    // Stack overflow: Maximum capacity reached (this is the error we see)
    //maxmum call stack size exceeded
}

login();

console.log('===================================');

function billing(){
    console.log('billing function ');
    let x = 10;
    let y = x+10;
    console.log(y);
    billing();// function calling itself is called recursive function : recurssion 
}
billing(); // as its calling again and again and we see error : RangeError: Maximum call stack size exceeded

//avoid recursion to avoid this error
// function calling itself is called function chaning or recursive function

//factorial number: recursive
// fact(3) = 3*2*1 = 6
//fact(0) = 1
//fact(1) = 1
//fact(4) = 4*3*2*1 = 24