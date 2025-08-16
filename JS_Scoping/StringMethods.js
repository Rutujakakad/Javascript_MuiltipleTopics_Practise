//Checking & Searching in Strings: length
let str = "Hello World";
console.log(str.length); 

let str1 = "rutuja";
console.log(str.length);

//charAt(index)
console.log("Hello".charAt(1)); 
console.log("Rutuja".charAt(3));

//charCodeAt(index)
console.log("A".charCodeAt(0)); 
console.log("B".charCodeAt(1));

//includes(Substring)
console.log("Hello World".includes("World")); 
console.log("Hello World".includes("world")); 

//startsWith(substring) / endsWith(substring): true/false
console.log("JavaScript".startsWith("Java"));
console.log("JavaScript".endsWith("Script")); 

//indexOf(substring) / lastIndexOf(substring)
let str2 = "banana";
console.log(str2.indexOf("a")); 
console.log(str2.lastIndexOf("a")); 

//search(regex)
console.log("Hello123".search(/\d/)); 

//match(regex)
console.log("I have 2 apples and 3 mangoes".match(/\d+/g)); 

//================>Modifying / Creating Strings    
//concat()
let a = "Hello";
let b = "World";
console.log(a.concat("", b));

//repaet(n)
console.log("Hi ".repeat(3)); 

//replace(old, new)
console.log("I love JS".replace("JS", "JavaScript")); 

//replaceall(old, new)
console.log("a-b-c".replaceAll("_", "_"));

//slice(strat, end)
console.log("Hello".slice(1, 4));
console.log("World".slice(-3));

//substring(start, end)
console.log("Hello".substring(1, 4)); 

//toLowerCase() / toUpperCase()
console.log("Hello".toLowerCase()); 
console.log("Hello".toUpperCase()); 

//trim() / trimStart() / trimEnd()
console.log("   Hi   ".trim());      
console.log("   Hi".trimStart());   
console.log("Hi   ".trimEnd());   

//padStart(len, padStr) / padEnd(len, padStr)
console.log("5".padStart(3, "0")); 
console.log("5".padEnd(3, "0"));  

//============>Splitting and Joining
//split(separator)
console.log("a,b,c".split(",")); 

//=========>Comparing Strings
//localeCompare()
console.log("apple".localeCompare("banana")); 
console.log("banana".localeCompare("apple"));
console.log("apple".localeCompare("apple"));  
console.log("oramge".localeCompare("apple"));

//===========>Template Literals (ES6 Feature)
let name = "Rutuja";
let lang = "JavaScript";
console.log(`Hello ${name}, welcome to ${lang}!`);

let nme = "Kakad";
let language = "framework";
console.log(`Hello ${nme},welcome to ${language}`);


