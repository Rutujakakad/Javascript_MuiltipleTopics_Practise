//Example1
class PersonBuilder{
    consrtuctor(){
        this.data ={};
    }

    setName(name){
        this.data.name = name;
        return this;
    }

    setAge(age){
        this.data.age = age;
        return this;
    }

    setJob(job){
        this.data.job = job;
        return this;
    }

    build()
    {
        return{...this.data};
    }
}
    const person = new PersonBuilder()
    .setName("Rutuja")
    .setAge(22)
    .setJob("Developer")
    .build();

    console.log(person);
     
//Array method chaining
const data = [1,2,3,4,5];

const result = data
  .filter(n => n % 2 === 0)  
  .map(n => n * 10);       

console.log(result); 
