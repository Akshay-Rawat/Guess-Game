const prompt = require("prompt-sync")();

let randomNumber = Math.floor(Math.random() * 100) + 1;
let guess;

do {
    guess = parseInt(prompt("Guess a number between 1 and 100: "));
    if (guess > randomNumber) {
        console.log("Too high. Try again!");
    } else if (guess < randomNumber) {
        console.log("Too low. Try again!");
    } else {
        console.log("🎉 You got it right!");
    }
} while (guess !== randomNumber);
