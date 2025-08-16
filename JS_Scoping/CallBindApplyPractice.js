// call():
// Example 1
function greet(greeting, punctuation) {
    console.log(`${greeting}, ${this.name}${punctuation}`);
  }
  
  const person = { name: "Rutuja" };
  
  greet.call(person, "Hello", "!"); 

  //Example2 
  function list() {  
    const arr = Array.prototype.slice.call(arguments);
    console.log(arr.join(", "));
  }
  
  list(1, 2, 3); 

//example3 
function toArrayLike() {
    return Array.prototype.map.call(arguments, x => x * 2);
  }
  console.log(toArrayLike(1, 2, 3)); 
  
//example 4  
function doubled() {
  const arr = Array.prototype.slice.call(arguments);
  return arr.map(x => x * 2); // [2,4,6] for doubled(1,2,3)
}

//Apply():example1:
greet.apply(person, ["Hi", "!!"]); // Hi, Rutuja!!

//example2
const nums = [10,2,7,21];
const max = Math.max.apply(null, nums);
console.log(max);

//example3
const nodes = { 0: "a", 1: "b", length: 2 }; 
const realArray = Array.prototype.slice.apply(nodes);
console.log(realArray); 

//Bind() Example1
const user = {
    name: "Rutuja",
    say(greeting, punc) {
      console.log(`${greeting}, ${this.name}${punc}`);
    }
  };
  
  const sayFromRutuja = user.say.bind(user, "Hello");
  sayFromRutuja("!"); 

  //example 2
function add(a, b, c) { return a + b + c; }
const add5 = add.bind(null, 5);  
console.log(add5(10, 20));         
