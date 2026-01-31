sayHello();
function sayHello() {
  console.log("Hello");
}
sayHi();
var sayHi = function () {
  console.log("Hi");
};
// it prints Hello in the first line because a function is hoisted along with it's body but it throws an typeError in next function call because we are calling a fuction but sayHi is initialized as
// var sayHi=undefined; which is not a function therefor it throws a type error