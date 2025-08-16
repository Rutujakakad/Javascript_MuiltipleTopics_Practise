//1)Adding Removinf Elements: Push()
let fruits = ["apple, banana"];
fruits.push("mango");
console.log(fruits);

//Pop()
fruits.pop();
console.log(fruits);

//unshift()
fruits.unshift("papaya");
console.log(fruits);

//shifts()
fruits.shifts();
console.log(fruits);


//2)Finding Elements
//indexOf()
let numbers = [1, 2, 3, 2];
console.log(numbers.indexOf(2));

//lastIndexOf()
console.log(numbers.lastIndexOf(2));

//includes
console.log(numbers.includes(3));

//3)Transforming Arrays: map()
let double = numbers.map(n => n * 2);
console.log(double);

//filter
let evens = numbers.filter(n => n % 2 === 0);
console.log(evens); 

//foreach()
numbers.forEach(n => console.log(n));


//4)Combining/Extracting
//concat()
let num = [4, 5];
let merge = numbers.concat(num);
console.log(merge);
 
let sliced = numbers.slice(1,3); //slice()
console.log(sliced);

//splice()
numbers.splice(1, 2, 10, 20); 
console.log(numbers); 

//5)Sorting and reversing
let letters = ["b", "a", "c"];//sort()
letters.sort();
console.log(letters); 

letters.reverse();// reverse()
console.log(letters);


//6)Others  join()
console.log(fruits.join("-"));
//flat()
let nested = [1,[2,[3]]];
console.log(nested.flat(2));

console.log(numbers.find(n => n > 2));//find()
console.log(numbers.findIndex(n => n > 2)); // findIndex()




