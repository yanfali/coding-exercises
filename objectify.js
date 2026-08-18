"use strict";

/**
 * objectify converts a string path separated by full-stops into an empty
 * object of the same shape.
 * @param {string} path
 * @returns object of same shape or throws an error if the path is invalid
 */
function objectify(path) {
  const elements = path.split(".");
  for (const el of elements) {
    if (el === "") {
      throw new Error(`Unable to parse path "${path}"`);
    }
  }
  const obj = {};
  let current = obj;
  for (let i = 0; i < elements.length; i++) {
    current[elements[i]] = {};
    current = current[elements[i]];
  }
  return obj;
}

/**
 * objectGet attempts to walk an object given the specified path and print the
 * element.
 * @param {object} obj
 * @param {string} path
 */
function objectGet(obj, path) {
  const elements = path.split(".");
  for (const el of elements) {
    if (el === "") {
      throw new Error(`Unable to parse path "${path}"`);
    }
  }

  let current = obj[elements[0]];
  for (let i = 1; i < elements.length; i++) {
    current = current[elements[i]];
    if (current === undefined) {
      throw new Error(`invalid path ${path} at @ .${elements[i]}`);
    }
  }
  return current;
}

console.log("\nTest Case 1: objectify");
console.log(JSON.stringify(objectify("fooga.wooga.booga"), null, 2));

console.log("\nTest Case 2: objectGet");
console.log(
  JSON.stringify(
    objectGet(
      { fooga: { wooga: { booga: { value: "a" } } } },
      "fooga.wooga.booga",
    ),
    null,
    2,
  ),
);

console.log("\nTest Case 3: invalid path objectify");
try {
  // throws an error
  objectify("fooga..wooga.booga");
} catch (error) {
  console.log(error);
}

console.log("\nTest Case 4: invalid path objectGet");
try {
  objectGet(
    { fooga: { wooga: { booga: { value: "a" } } } },
    "fooga.wooga.booa",
  );
} catch (error) {
  console.log(error);
}
