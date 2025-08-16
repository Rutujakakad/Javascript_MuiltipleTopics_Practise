//Example1
const add = a => b => c => a + b + c;
console.log(add(1)(2)(3)); 

//example2
function add3(a, b, c) { return a + b + c; }

const curriedAdd = a => b => c => a + b + c;

console.log(curriedAdd(1)(2)(3));  

curriedAdd(1, 2)(3) 

//Example3 functional pipelines
const map = fun => arr => arr.map(fun);
const filter = fun => arr => arr.filter(fun);

const double = x => x * 2;
const isEven = x => x % 2 === 0;

const pipeline = arr => map(double)(filter(isEven)(arr));
console.log(pipeline([1,2,3,4])); 

//example4
function multiply(a, b, c) { return a * b * c; }
const curriedMultiply = curry(multiply);

console.log(curriedMultiply(2)(3)(4));
console.log(curriedMultiply(2,3)(4));  
console.log(curriedMultiply(2)(3,4));  

const sum3 = (a,b,c) =>a+b+c;
const csum = curry(sum3);

csum(1)(2)(3);
csum(1,2)(3);
csum(1)(2,3);


