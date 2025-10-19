import assert from 'assert';
import {
  isCodeFormatted,
  validateGenerateNumbers,
  validateJsonToCsv,
} from '../src/lib/escapeTasks.js';

// Test the formatting validator
assert.strictEqual(isCodeFormatted('function foo() {\n  return 1;\n}'), true, 'Formatted code should be recognised');
assert.strictEqual(isCodeFormatted('function foo(){ return 1;}'), false, 'Single line code should not be recognised');

// Test the generateNumbers validator
const correctGenerate = `function generateNumbers() {\n  const arr = [];\n  for (let i = 0; i <= 1000; i++) arr.push(i);\n  return arr;\n}`;
const incorrectGenerate = `function generateNumbers() { return [0,1,2]; }`;
assert.strictEqual(validateGenerateNumbers(correctGenerate), true, 'Correct generateNumbers should pass');
assert.strictEqual(validateGenerateNumbers(incorrectGenerate), false, 'Incorrect generateNumbers should fail');

// Test the JSON to CSV validator
const correctConvert = `function convertToCsv(data) {\n  const keys = Object.keys(data[0]);\n  const lines = [keys.join(',')];\n  data.forEach(obj => {\n    lines.push(keys.map(k => obj[k]).join(','));\n  });\n  return lines.join('\n');\n}`;
const incorrectConvert = `function convertToCsv(data) { return 'bad'; }`;
assert.strictEqual(
  validateJsonToCsv(correctConvert, [ { name: 'X', age: 1 }, { name: 'Y', age: 2 } ]),
  true,
  'Correct CSV conversion should pass'
);
assert.strictEqual(
  validateJsonToCsv(incorrectConvert, [ { name: 'X', age: 1 }, { name: 'Y', age: 2 } ]),
  false,
  'Incorrect CSV conversion should fail'
);

console.log('All tests passed');