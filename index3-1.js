console.log("Hello from index.js!");

// Javascript Variables and Datatypes 
var a = 10;
a = 20;
var a = 30;
console.log(a);

let letex = "hii"
letex = "hiiio"
console.log(letex);

const PI = 3.14159;
console.log(PI)

//non-primitive (object) data types 
let person = {
    name: "Anu",
    age: 22,
}
let color = ["blue", "red"]

console.log(person)
console.log(color)

//<------------------------------------------------------------------------->

// Javascript String Methods

let str1 = "Hello";
let str2 = "World";
let combined = str1.concat(" ", str2); // "Hello World"
let alsoCombined = str1 + " " + str2; // "Hello World"

let sentence = "The Taj Mahal";
console.log(sentence.indexOf("Taj")); // 4

let greeting = "Welcome!";
console.log(greeting.includes("come")); // true

let fruit = "Apple, Banana, Kiwi";
let part = fruit.slice(7, 13); // "Banana"
let part1 = fruit.substring(0);
console.log(part, " ", part1)

const s1 = "2 + 2"; // creates a string primitive
const s2 = new String("2 + 2"); // creates a String object
console.log(eval(s1)); // returns the number 4
console.log(eval(s2)); // returns the string "2 + 2"

console.log(eval(s2.valueOf())); // returns the number 4

let l1 = '    Learn JavaScript       ';
let l2 = l1.trim();

console.log(l2);


let j1 = 'Learn HTML at GfG and HTML is useful';
let j2 = j1.replace(/HTML/g, 'JavaScript'); //here g replace all occurences

console.log(j2);

//<------------------------------------------------------------------------->

// Javascript functions

// JavaScript Function Syntax
function greet(name) {
    console.log(`Hii ${name}`)
    return "Hello, " + name + "!";
}

greet("anu")
console.log(greet("anushka"));

function mult(x, y) {
    return x * y;
}
console.log(mult(2, 20))

//Arrow Functions
// Before Arrow:
let func = function (a, b) {
    return "Apple"
}

// After Arrow:
let func1 = (a, b) => {
    return "Apple"
}
console.log(func());

// "name" and "age" are parameters:
function greet1(_name, age) {
    return `Hello ${_name}! You are ${age} years old.`;
}

// "John" and 21 are arguments:
console.log(greet1("any", 21));

document.getElementById("para").innerHTML = greet1("anu", 22);

//closure 

const human = function (name) {
    const getName = function () {
        return name;
    }
    return getName;
}

const humanid = human("john");
console.log(humanid());

//more complex closure 
const whichfruit = function(fname){
    let color;

    const fruits = {
        setfName(newfName){
            fname = newfName;
        },
        getfName(){
            return fname;
        },
        getfcolor(){
            return color;
        },

        setfcolor(newfcolor){
            if(typeof newfcolor == "string" && (newfcolor.toLowerCase() === "male") || (newfcolor.toLowerCase == "female")){
                color = newfcolor;
            }
        }   
    }
    return fruits;
}

const fruits = whichfruit("Mango");
console.log(fruits.getfName());

fruits.setfName("Banana");
fruits.setfcolor("Yellow");
console.log(fruits.getfcolor());
console.log(fruits.getfName());


// Name conflicts

function outside() {
  const x = 5;
  function inside(x) {
    return x * 2;
  }
  return inside;
}

console.log(outside()(10)); // 20 (instead of 10)

//<------------------------------------------------------------------------->

//Javascript Objects
const entry = {
    name: "Anushka",
    age: 20,
    greet: function(){
        console.log("Yayyy!!");
    }
}

const car = {
    name: "alto",
    model: "800",
    color: "black",
    AllDetails: function() {
        return this.name + " " + this.model;
    }
}
car.size = "medium"

console.log(car.color); //way 1
console.log(car["color"]); //way 2
console.log("all details:", car.AllDetails());
console.log(car);



// Constructor Function for Person objects
function Person1(first, last, age, eye) {
    this.firstName = first;
    this.lastName = last;
    this.age = age;
    this.eyeColor = eye;
}

// Create a Person object
const myFather = new Person1("John", "Doe", 50, "blue");
console.log(myFather)

//foreach function 
let sum = 0;
const numbers = [65, 44, 12, 4];
numbers.forEach(myFunction);

function myFunction(item) {
    sum += item;
}
console.log(sum)


//<------------------------------------------------------------------------->

// Iterator 

//filter method 

const myIterator1 = Iterator.from([32, 33, 16, 40]);
const filteredIterator = myIterator1.filter(x => x > 18);

// map method 

const myIterator2 = Iterator.from("123456789"); 
const mappedIterator = myIterator2.map(x => x * 2); 
let text = "";
for (const x of mappedIterator) {
    text += x + "<br>";
}

// flatmap method

const myIterator3 = Iterator.from([1, 2, 3, 4, 5, 6]);
const mappedIterator1 = myIterator3.flatMap(x => [x, x * 10]);

// take method 
const myIterator4 = Iterator.from([1, 2, 3, 4, 5, 6]);
const firstFive = myIterator4.take(5);

// drop method 
const myIterator5 = Iterator.from([1, 2, 3, 4, 5, 6]);
const firstFive1 = myIterator5.drop(5);

//<------------------------------------------------------------------------->

// promises 

//Promise Syntax
let myPromise = new Promise(function(myResolve, myReject) { 
  myResolve();  
  myReject();   
});
 
myPromise.then(
  function(value) { /* code if successful */ },
  function(error) { /* code if some error */ }
);

//example 
let myPromise1 = new Promise(function(myResolve, myReject) {
  setTimeout(function() { myResolve("I love You !!"); }, 3000);
});

myPromise1.then(function(value) {
  document.getElementById("demo").innerHTML = value;
});

// js async await  

async function myFunction() { //async syntax
  return "Hello";
}
let value = await promise; //await syntax

// Basic Syntax
async function myDisplay() {
  let myPromise = new Promise(function(resolve, reject) {
    resolve("I love You !!");
  });
  document.getElementById("demo").innerHTML = await myPromise;
}

myDisplay();
