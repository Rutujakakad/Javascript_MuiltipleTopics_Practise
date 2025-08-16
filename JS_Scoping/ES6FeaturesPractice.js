//Example 1 Basic Practice
function greet(name) {
    return `Hello, ${name}!`;
  }
  
  console.log(greet("Rutuja")); // Hello, Rutuja!

  //Example 2: 
  function greet(name) {
    return `Hello, ${name}!`;
  }
  
  console.log(greet("Rutuja")); // Hello, Rutuja!

  //Example 3:  Function Declaration (Named Function)
  function add(a, b) {
    return a + b;
  }
  console.log(add(3, 4)); // 7

  //Example 4: Function Expression
  const multiply = function(a, b) {
    return a * b;
  };
  console.log(multiply(3, 4)); // 12

  //Example 5:Arrow Functions (ES6)
  const subtract = (a, b) => a - b;
console.log(subtract(10, 4)); // 6

//Example 6: Annonymus Function
setTimeout(function() {
    console.log("Hello after 1 second");
  }, 1000);

  //Example 7:Immediately Invoked Function Expression
  (function() {
    console.log("I run immediately!");
  })();

  // Example 8: Generator Function 
  function* generateNumbers() {
    yield 1;
    yield 2;
    yield 3;
  }
  
  const gen = generateNumbers();
  console.log(gen.next().value); // 1
  console.log(gen.next().value); // 2

  //Example 9: Constructor finction
  function Person(name) {
    this.name = name;
  }
  const p1 = new Person("Rutuja");
  console.log(p1.name); // Rutuja

  //Example 9: Higher order function
  function higherOrder(fn) {
    fn();
  }
  higherOrder(() => console.log("This is a callback"));
  
