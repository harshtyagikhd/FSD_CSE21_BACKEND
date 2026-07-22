//Synchronous and Asynchronous programming
//synchronous programming: code is executed line by line

// console.log("java script");
// function hello(){
//     console.log("Hello, World!");
// }
// hello();
// console.log("This is synchronous programming");

//Asynchronous programming: code is executed line by line

const hello = () => {
    setTimeout(() => {
        console.log("Hello, World!");
    }, 2000);
}
hello();
console.log("This is asynchronous programming");

//callback,promises,async/await