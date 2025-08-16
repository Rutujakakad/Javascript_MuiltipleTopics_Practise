//Example 1:Global Scope
var globalVar = "I am global";
function showGlobal(){
    console.log(globalVar);
}

showGlobal();
console.log(globalVar);

//Example 2: Function Scope
function scopeFunction(){
    let localVar = "I am local";
    console.log(localVar);
}
scopeFunction();
console.log(localVar);

//Example 3: Block Scope
{
    let blockVar = "Block scoped";
    var notBlockScoped = "Function/global scoped";
    console.log(blockVar); // Works
}

console.log(notBlockScoped); // Works
console.log(blockVar); // ❌ Error: blockVar is not defined


{
    let blockVar = "this is block scoped";
    var nonBlockScoped = "I am finction or glibal scoped";
    console.log(blockVar);  
}
console.log(blockVar);
console.log(nonBlockScoped);