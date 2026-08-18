/** @import {Schema} from "./validate.mjs" */
import {
  validate,
  isString,
  notEmptyString,
  isNumber,
  isEqual,
  isBoolean,
  isTrue,
} from "./validate.mjs";

import assert from "node:assert/strict";

/**
 * @type {Schema}
 * @const
 */
const schemaOne = {
  strict: true,
  validations: [
    {
      key: "fooga",
      required: true,
      validators: [isString, notEmptyString],
      description: "must be a string and not empty",
    },
    {
      key: "looga",
      required: true,
      validators: [isNumber, isEqual(4)],
      description: "must be a number and equal to 4",
    },
    {
      key: "zooga",
      required: true,
      validators: [isBoolean, isTrue],
      description: "must be a boolean and true",
    },
    {
      key: "rooga",
      required: false,
      validators: [isNumber],
      description: "optional field, but if present must be a number",
    },
  ],
};

/**
 * Test Cases.
 * This is an example of table drive testing.
 * simple pass fail, in prod you'd want to check the actual objects and errors.
 */

const testCases = [
  {
    input: { fooga: "mooga", looga: 4, zooga: true },
    schema: schemaOne,
    description: "valid object",
    expected: true,
  },
  {
    input: { fooga: "mooga" },
    schema: schemaOne,
    description: "invalid - missing required fields",
    expected: false,
  },
  {
    input: { fooga: "mooga", looga: "4", zooga: true },
    schema: schemaOne,
    description: "invalid - looga is now a string",
    expected: false,
  },
  {
    input: { fooga: "mooga", looga: 5, zooga: true },
    schema: schemaOne,
    description: "invalid - looga is 5",
    expected: false,
  },
  {
    input: { fooga: "mooga", looga: 4, zooga: "true" },
    schema: schemaOne,
    description: "invalid - zooga is a string",
    expected: false,
  },
  {
    input: { fooga: "mooga", looga: 4, zooga: false },
    schema: schemaOne,
    description: "invalid - zooga is false",
    expected: false,
  },
  {
    input: { fooga: "mooga", looga: 4, zooga: true, rooga: "string" },
    schema: schemaOne,
    description: "invalid - test optional rooga should be number",
    expected: false,
  },
];

for (const testCase of testCases) {
  console.log(`>>>>> test case: ${testCase.description} <<<<`);
  let result = validate(testCase.input, testCase.schema);
  assert.equal(result.success, testCase.expected, "should be expected value");
}
