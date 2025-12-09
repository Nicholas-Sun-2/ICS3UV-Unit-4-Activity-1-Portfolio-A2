/**
 * @author Nicholas Sun
 * @version 1.0.0
 * @date 2025-12-08
 * @fileoverview Prints all even numbers between 2 odd numbers.
 */

const start: number = parseInt(
  prompt("Choose a starting value. It must be an odd number.") || "1",
);
const end: number = parseInt(
  prompt("Choose an ending value. It must be an odd number.") || "1",
);

// This variable keeps track of the current string to print.
let output: string = "";

for (
  // Initialize the counter.
  let counter: number = start + 1;
  // Check if the counter is less than the ending value.
  counter <= end;
  // Increase the counter.
  counter += 2
) {
  if (counter == end - 1) {
    // Edge case if the counter reaches the ending value. This is the last even number before the end.
    output = output + `${counter}`;
  } else {
    output = output + `${counter} `;
  }
}

// Print the output
console.log(output);
