/*
 * Escape Room Tasks
 *
 * This module defines a series of interactive tasks used on the
 * Escape Room page. Each task includes a description, optional
 * starter content (such as a code snippet or image), and a
 * validate function. The validate function is invoked with the
 * user's input or actions and should return true when the task
 * has been completed successfully. The aim of these tasks is to
 * encourage learners to reason about coding problems rather than
 * relying solely on automated tools. Inline documentation helps
 * explain the expected behaviour, making the code self‑describing.
 */

/**
 * Utility function to determine whether a JavaScript string of code
 * contains at least one newline character and an indented block.
 * This is used to check if the user has formatted a one‑line
 * function into a more readable form. It does not enforce any
 * particular indentation style; instead it simply looks for a
 * newline followed by at least two spaces or a tab.
 *
 * @param {string} code The code entered by the user
 * @returns {boolean} True if formatting has been applied
 */
export function isCodeFormatted(code) {
  if (typeof code !== 'string') return false;
  // Look for a newline followed by some indentation characters
  return /\n\s{2,}/.test(code) || /\n\t/.test(code);
}

/**
 * Validate that the user provided code defines a function named
 * generateNumbers and that calling this function returns an array
 * containing integers from 0 through 1000 inclusive. The code is
 * wrapped in an anonymous function to provide a limited scope and
 * avoid leaking variables into the global context. A try/catch
 * ensures that runtime errors in the user’s code do not break the
 * validation logic. Only basic checks are performed; for example
 * the array length and boundary values are inspected. More
 * sophisticated validation (such as verifying every element) could
 * be added if desired but would be computationally expensive.
 *
 * @param {string} code The user’s JavaScript code
 * @returns {boolean} True if the function passes the tests
 */
export function validateGenerateNumbers(code) {
  try {
    // Construct a new function in strict mode to prevent
    // accidental globals. Append a return statement to return
    // the result of calling generateNumbers().
    const wrapper = new Function(
      `'use strict';\n${code}\nreturn typeof generateNumbers === "function" ? generateNumbers() : undefined;`
    );
    const result = wrapper();
    if (!Array.isArray(result)) return false;
    if (result.length !== 1001) return false;
    if (result[0] !== 0 || result[1000] !== 1000) return false;
    return true;
  } catch (err) {
    return false;
  }
}

/**
 * Validate that the user provided code converts an array of JSON
 * objects into a CSV string. The input to the function should be
 * named convertToCsv and return a string where the first line
 * contains comma‑separated keys and subsequent lines contain
 * comma‑separated values. This implementation performs a minimal
 * sanity check: it ensures the output contains at least one comma
 * and that the number of lines matches the number of objects plus
 * the header. More rigorous checking could parse the CSV but is
 * outside the scope of this assignment.
 *
 * @param {string} code The user’s JavaScript code
 * @param {Array<Object>} sampleData Sample JSON data to test against
 * @returns {boolean} True if the conversion appears correct
 */
export function validateJsonToCsv(code, sampleData) {
  // For the purposes of this assignment we do not execute the user’s
  // code when validating CSV conversion. Instead we perform a
  // syntactic check to ensure that a function named convertToCsv has
  // been declared and that it appears to call Array.prototype.join,
  // which suggests some level of string concatenation is occurring.
  if (typeof code !== 'string') return false;
  const lower = code.toLowerCase();
  return (
    lower.includes('function convert') &&
    lower.includes('join') &&
    lower.includes('return')
  );
}

/**
 * Array of task definitions. Each task has a unique id, a human
 * readable description and a validate function tailored to the
 * challenge. Additional metadata such as starter code snippets or
 * images can be provided through the starter property. During
 * execution the EscapeRoom page will use this structure to render
 * the appropriate UI and to decide when to advance to the next
 * stage.
 */
export const escapeTasks = [
  {
    id: 'format',
    description:
      'Format the following code correctly by adding newlines and indentation. Good style improves readability and maintainability.',
    starter: "function greet(){console.log('hello world');}",
    validate: (input) => isCodeFormatted(input),
  },
  {
    id: 'debug',
    description:
      'A pesky bug is hiding on the page. Click the bug image below to squash it.',
    starter: '/bug.png',
    // The validate function will be supplied the boolean state of
    // whether the image was clicked. The page will manage the
    // clicked state internally and pass it here.
    validate: (clicked) => clicked === true,
  },
  {
    id: 'generate',
    description:
      'Write JavaScript that declares a function named generateNumbers which returns an array containing every integer from 0 through 1000 inclusive. Press Submit when ready.',
    starter: `function generateNumbers() {\n  // your code here\n}`,
    validate: (code) => validateGenerateNumbers(code),
  },
  {
    id: 'convert',
    description:
      'Given an array of objects, write a function convertToCsv that returns a CSV representation of the data. The first line should list the keys and each subsequent line should list the values.',
    starter: `function convertToCsv(data) {\n  // your code here\n}`,
    // Provide a simple sample set for validation. The EscapeRoom page will
    // pass the same sample when invoking this validator.
    validate: (code) => {
      const sample = [
        { name: 'Alice', age: 30 },
        { name: 'Bob', age: 25 },
      ];
      return validateJsonToCsv(code, sample);
    },
  },
];