// Consider the following code:

// console.log(a);
// console.log(b);
// var a = 10;
// let b = 20;
// function test() {
//   console.log(c);
//   var c = 30;
// }
// test();

// #1  Output
// undefined 
// throws a Reference Error

// #2  Explaination
// var a is hoisted so it's initialize as var a=undefined
// let b is hoisted but not initialized throws a reference error because it stays in temporal dead zone until declaration line.
// var c is also hoisted so it's initialized as var c=undefined

// #3 Second line causes the error where it do console.log(b);

// Bonus
var a = 10;
let b = 20;

console.log(a); 
console.log(b); 

function test() {
  var c = 30;
  console.log(c); 
}

test();
