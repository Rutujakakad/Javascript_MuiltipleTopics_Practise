//Example
console.log("Start");

setTimeout(() => console.log("Timeout"), 0);

Promise.resolve().then(() => console.log("Promise"));

console.log("End");

//Example2
async function f() {
    console.log("inside a");
    await null;            
    console.log("inside b");
  }
  f();
  console.log("after f");
  
