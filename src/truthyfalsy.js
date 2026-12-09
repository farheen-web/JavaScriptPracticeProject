//8 dff types of false values called falsy

if (false)
{
    console.log("hi");
}
else{
    console.log("hello");
}

if (0) {
    console.log("hi");
}
else{
    console.log("hello");
}  //falsy so giving hello

if (-0) {
    console.log("hi");
}
else{
    console.log("hello");
}  //falsy so giving hello

if (0n)
{
    console.log("hi");
}
else{
    console.log("hello");
} //falsy

if ("") {
    console.log("hi");
}
else{
    console.log("hello");
}  //falsy so giving hello

if (null) {
    console.log("hi");
}
else{
    console.log("hello");
}  //falsy so giving hello

if (undefined) {
    console.log("hi");
}
else{
    console.log("hello");
}  //falsy so giving hello

if (NaN) {
    console.log("hi");
}
else{
    console.log("hello");
}  //falsy so giving hello


console.log("-----------------------------------------------------");

if (true) {
    console.log("hi");
}
else{
    console.log("hello");
}  //truthy so giving hi
//everything else is truthy except the above 8 things

