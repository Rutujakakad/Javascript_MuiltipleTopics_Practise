//Example1 : Global Execution Context
var x = 10;
function greet() {
  console.log("Hello, world!");
}

greet(); 
console.log(x);

//Eg:Function Execution Context
function add(a, b) {
    var sum = a + b;
    return sum;
  }
  
  console.log(add(5, 3));
  