let guess;
do {
  guess = parseInt(prompt("Guess the number between 1 and 10:"));
  if (guess < secretNumber) {
    console.log("Too low!");
  } else if (guess > secretNumber) {
    console.log("Too high!");
  } else {
    console.log("Congratulations! You guessed it right.");
  }
} while (guess !== secretNumber);
