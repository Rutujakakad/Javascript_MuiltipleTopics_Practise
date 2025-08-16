//Example1
function greet(name) {
    return `Hello, ${name}!`;
  }
  
  // Higher-order function
  function processUserInput(callback) {
    const name = "Rutuja";
    console.log(callback(name));
  }
  
  processUserInput(greet);

  //Asynchronus example
  setTimeout(() => {
    console.log("This runs after 2 seconds");
  }, 2000);
  
  