//Example1
let person = {
    name: "Rutuja",
    age: 25,
    city: "Pune"
  };
  
  console.log(person.name);   // Access 
  console.log(person["age"]); // Access

  //adding and updating
person.country = "India";  
person.age = 26;            
console.log(person);

//delete
delete person.city;
console.log(person);

//Iterating over objects
for (let key in person) {
    console.log(key + " : " + person[key]);
}

  