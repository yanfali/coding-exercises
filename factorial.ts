/**
 * A Non Recursive Factorial method.
 * Returns NaN for negative values or non-integer values.
 * Returns NaN for input values greater than 18
 * @param {number} value
 * @returns {number}
 */
function factorial(value: number): number {
  if (value < 0 || !Number.isInteger(value)) {
    // handle invalid inputs
    return NaN;
  }
  let result = 1;
  for (let i = value; i >= 2; i--) {
    // handles edge cases of 0 and 1 naturally
    result *= i;
  }

  if (Number.isSafeInteger(result)) {
    return result;
  } else {
    return NaN;
  }
}

// basic assert for testing
function assert(description: string, expected: number, actual: number) {
  console.log(`Running: ${description}`);
  if (expected !== actual) {
    if (Number.isNaN(expected) && Number.isNaN(actual)) {
      // do nothing
    } else {
      console.log(`XX ERROR XX: expected ${expected}, got ${actual}`);
      return;
    }
  }
  console.log(`PASSED: expected ${expected}, got ${actual}`);
}

assert("case 2", 2, factorial(2));
assert("case 3", 6, factorial(3));
assert("case 5", 120, factorial(5));
assert("largest safe integer input, case 18", 6402373705728000, factorial(18));
assert("edge case 0", 1, factorial(0));
assert("edge case 1", 1, factorial(1));
assert("negative case -1", NaN, factorial(-1));
assert("float case 1.1", NaN, factorial(1.1));
assert("overflow case 19", NaN, factorial(19));
