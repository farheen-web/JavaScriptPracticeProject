

// dublicate function
function search(){ //0 parameter
    console.log('hello search 1');
}

function search(productName){//1 parameter
    console.log('hello search 2', productName);
}

function search(productName, price){//1 parameter
    console.log('hello search 2', productName, price);
}

//search(); // function overloading in javascript it is a concept of object oriented programming lang
// function overloading is kind of compile time polymorphisom, javascrpt doesnot use comple time everthing in JS is at run time
//duplicate functions can be written but the latest function will be called 
//function overloading is not possible in JS
//search('imac', 1000);//

search('imac', 1000, 300);