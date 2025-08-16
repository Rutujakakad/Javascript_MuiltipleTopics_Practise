//Promise.all()
let p1 = Promise.resolve(10);
let p2 = Promise.resolve(20);
let p3 = Promise.resolve(30);

Promise.all([p1, p2, p3])
     .then(values => console.log(values))
     .catch(err => console.error(err));

 //Promise.allSettled()
 let p4 = Promise.resolve(10);
let p5 = Promise.reject("Error occurred");
let p6 = Promise.resolve(30);

Promise.allSettled([p1, p2, p3])
    .then(results => console.log(results));

    