// Task 1: Initialize the Array
let greetings = Array(7).fill("Hello");

console.log(greetings);

// Task 2: Update the Array
greetings.fill("Hi", 2, 5);  // start at index 2 AND stop before index 5

console.log(greetings);

// Task 3: Populate the Array with a for Loop
let numbers = Array(5);

for (let i = 0; i < numbers.length; i++) {
    numbers[i] = i * 10;
}

console.log(numbers);