/**
 * Describes the general shape of the schema. Any field may be checked
 * repeatedly with different validators. Any custom logic you want to implement
 * is possible through this interface.
 *
 * @typedef Attribute Information about a field in an object
 * @type {object}
 * @property {string} attribute.key field name
 * @property {string} attribute.type stringly type name
 * @property {boolean} attribute.required if field is required
 * @property {Validator[]} attribute.validators validator functions - easily customizable
 * @property {string=} attribute.description function to validate the field - easily customizable
 */

/**
 * @typedef Schema Scehma to validate an object
 * @type {object}
 * @property {Attribute[]} validations one or more validations to check on the object
 * @property {boolean} strict ignore unknown fields if set false
 */

/**
 * @typedef ValidationResult
 * @type {object}
 * @property {boolean} success true if validation passed, false otherwise
 * @property {Error[]=} errors error object if validation failed
 */

/**
 * This callback is used to define custom validators
 * @callback Validator
 * @param {any} value to validate
 * @returns {ValidationResult} result of the validation
 */

/**
 * validate verifies that the input object matches the passed in schema.
 * @param {object} input object to validate
 * @param {Schema} schema schema used to validate it
 * @returns {ValidationResult} result of the validation
 */
function validate(input, schema) {
  //console.log("input", input);
  //console.log("schema", schema);

  let errors = [];

  // ignore unknown fields if not strict schema
  if (schema.strict) {
    // search for unexpected attributes in the input object
    const attrMap = {};
    for (let validation of schema.validations) {
      attrMap[validation.key] = true;
    }
    //console.log("map", attrMap);

    for (let attr in input) {
      if (!attrMap[attr]) {
        errors.push(new ValidationError(`unexpected attribute "${attr}"`));
      }
    }
    if (errors.length > 0) {
      // try to return many errors at once as it's less annoying
      return {
        success: false,
        errors: new ValidationError(errors.join(", "), errors),
      };
    }
  }

  // validate expected fields
  for (let validation of schema.validations) {
    const value = input[validation.key];
    if (value !== undefined) {
      // run validators against field
      for (const validator of validation.validators) {
        const result = validator(value);
        if (result.success === false) {
          // incase someone doesn't return errors for custom validators
          errors.push(
            result.errors ?? new ValidationError("validation failed"),
          );
        }
      }
    } else if (validation.required) {
      // report missing fields
      errors.push(
        new ValidationError(`attribute ${validation.key} - was missing`),
      );
    }
  }
  return {
    success: errors.length === 0,
    errors:
      errors.length > 0
        ? new ValidationError(errors.join(", "), errors)
        : undefined,
  };
}

export class ValidationError extends Error {
  /**
   * constructor.
   * @param {string} message
   * @param {Error[]=} errors
   * @returns {ValidationError}
   */
  constructor(message, errors = []) {
    super(message);
    this.name = "ValidationError";
    this.errors = errors;
  }
}

/**
 * Validation Functions to test fields against.
 * The pattern should be fairly intuitive. Each function returns ValidationResult.
 */

/**
 * isString validator
 * @param {any} value
 * @returns {ValidationResult}
 */
function isString(value) {
  let errors;
  if (typeof value !== "string") {
    errors = new ValidationError(
      `Expected a string, received a ${typeof value} (${value})`,
    );
  }
  return { success: errors === undefined, errors };
}

/**
 * notEmptyString validator
 * @param {any} value
 * @returns {ValidationResult}
 */
function notEmptyString(value) {
  let errors;
  if (value === "") {
    errors = new ValidationError(`String may not be empty`);
  }
  return { success: errors === undefined, errors };
}

/**
 * isNumber validator
 * @param {any} value
 * @returns {ValidationResult}
 */
function isNumber(value) {
  let errors;
  if (typeof value !== "number") {
    errors = new ValidationError(
      `Expected a number, received a ${typeof value} (${value})`,
    );
  }
  return { success: errors === undefined, errors };
}

/**
 * isEqual validator
 * @param {any} expected
 * @returns {Validator}
 */
function isEqual(expected) {
  return function (value) {
    let errors;
    if (value !== expected) {
      errors = new ValidationError(`Expected ${expected}, received ${value}`);
    }
    return { success: errors === undefined, errors };
  };
}

/**
 * isBoolean validator
 * @param {any} value
 * @returns {ValidationResult}
 */
function isBoolean(value) {
  let errors;
  if (typeof value !== "boolean") {
    errors = new ValidationError(
      `expected a boolean, received a ${typeof value} (${value})`,
    );
  }
  return { success: errors === undefined, errors };
}

/**
 * isTrue validator
 * @param {any} value
 * @returns {ValidationResult}
 */
function isTrue(value) {
  let errors;
  if (value !== true) {
    errors = new ValidationError(`expected true, received ${value}`);
  }
  return { success: errors === undefined, errors };
}

export {
  validate,
  isString,
  notEmptyString,
  isNumber,
  isEqual,
  isBoolean,
  isTrue,
};
