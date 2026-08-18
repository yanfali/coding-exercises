"use strict";
// example test functions
let fooga = true;

function looga(c) {
  console.log("looga");
  if (fooga) {
    c();
  }
}
function mooga(c) {
  fooga = false;
  setTimeout(() => {
    console.log("mooga");
    c();
  }, 1000);
}
function nooga(c) {
  console.log("nooga");
  c();
}

/**
 * forEachAsync function that only invokes the next function when the callback
 * is called. Derived from reading koajs compose.
 * This is similar to how middleware works when invoking next().
 *
 * This is not a robust implementation, just bare bones.
 * Relies on await throwing for error propagation.
 * @see https://github.com/koajs/compose/blob/master/index.js
 */
async function forEachAsync(...fnArgs) {
  // check that all arguments are functions
  for (const arg of fnArgs) {
    if (typeof arg !== "function") {
      throw new TypeError("Argument is not a function");
    }
  }

  // dispatcher calls each function sequentially
  const dispatch = async (i) => {
    const fn = i === fnArgs.length ? undefined : fnArgs[i];
    if (!fn) return;

    let cCalled = false;
    // wrap each function in a proxy to check it invoked callback
    // if so now we call the next promise
    let cProxy = async () => {
      cCalled = true;
      return await dispatch(i + 1);
    };
    await fn(cProxy);
    if (!cCalled) {
      // stop chaining calls
      return;
    }
  };
  // Call the first function in the chain.
  return dispatch(0);
}

const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

// Test Case IIFE pattern to get await
(async function () {
  // pass 1
  console.log(">>>> PASS 1: nooga is not invoked");
  await forEachAsync(looga, mooga, looga, nooga);

  // dispatched functions are racey because of global state - so sleep (not a
  // best practice just a reality of implementation)
  await sleep(2000);

  // pass 2
  console.log(">>>> PASS 2: nooga invoked before mooga");
  fooga = true;
  await forEachAsync(looga, nooga, mooga, looga);

  await sleep(2000);

  // pass 3 - safe to call with empty params
  console.log(">>>> PASS 3: no params");
  await forEachAsync();
})();
