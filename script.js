const words = ["owen", "Tanjiro", "Zenitsu", "Inosuke"];

words.filter((word) =>{
    if(word.length > 4){
        console.log(word);
    }
});

const numbers = [1, 2, 3, 4, 5, 6];

let sum = numbers.reduce((currentValue, accumulator) =>{
    return currentValue + accumulator;
});

console.log(sum);

setTimeout(() =>{
    console.log("Hello")
}, 3000);

const NUMBERS = [1, 2, 3, 4, 5, 6];

const squared = NUMBERS.map((NUMBER) =>{
    console.log(Math.pow(NUMBER, 2));
});

const evenNumbers = NUMBERS.filter((NUMBER) =>{
    return NUMBER % 2 === 0;
});

console.log(evenNumbers);

const oddNumbers = NUMBERS.filter((NUMBER) =>{
    return NUMBER % 2 !== 0;
});
console.log(oddNumbers);

const summed = NUMBERS.reduce((num1, num2) =>{
    return num1 + num2;
});

console.log(summed);

const person = {
    name: "Owen",
    age: 20,
    sayHello : () => console.log("Hello"),
    // The code below showacases usage of the this keyword in JS.
    intro: function (){console.log(`Hi, am ${this.name}`)}
}

person.sayHello();
person.name;
person.intro();

// Working with Constructors
function Car(make, model, year, color){
    this.make = make,
    this.model = model,
    this.year = year,
    this.color = color
}

// We then create an object with the attributes of the constructor.

const car = new Car("Toyota", "GR86", 2020, "Black");
console.log(car.make);
console.log(car.model);
console.log(car.year);
console.log(car.color);