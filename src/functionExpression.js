
//functon expression

let cart = function addToCart(productname){
    console.log('add to cart', productname);
    return true;

};// here cart is called function expression and addToCart is called actual function name
//function expression name : Cart
//actual function name : addToCart

//call the function

let n1 = cart('macbook pro');
console.log(n1);

//addToCart();// gives an error as addToCart is not defined

//if the functon name is very long then we can use function expression to give small name

//long name
function waitForElementPresenceWithExplcitWaitonThePage(productname){
   console.log('add to cart', productname);
    return true;
};

let n2 = cart('macbook pro');
console.log(n2);