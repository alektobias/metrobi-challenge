
export function areBracketsBalanced(input: string): boolean {
  const stack: string[] = [];
  const openingBrackets = new Set(['(', '[', '{']);
  const bracketPairs = new Map([
    [')', '('],
    [']', '['],
    ['}', '{']
  ]);
  
  for (const char of input) {
    if (openingBrackets.has(char)) {
      // Push opening brackets onto stack
      stack.push(char);
    } else if (bracketPairs.has(char)) {
      // Check if closing bracket matches the last opening bracket
      if (stack.length === 0 || stack.pop() !== bracketPairs.get(char)) {
        return false;
      }
    }
  }
  
  return stack.length === 0;
}

// Test cases
const testCases = [
  { input: "{[]}", expected: true },
  { input: "{(])}", expected: false },
  { input: "{([)]}", expected: false },
  { input: "((()))", expected: true },
  { input: "(()())", expected: true },
  { input: "()[]{}", expected: true },
  { input: "([{}])", expected: true },
  { input: "((", expected: false },
  { input: "))", expected: false },
  { input: "", expected: true },
  { input: "({[}])", expected: false }
];

testCases.forEach(({ input, expected }) => {
  const result = areBracketsBalanced(input);
  const status = result === expected ? "✓" : "✗";
  console.log(`${status} "${input}" => ${result} [expected: ${expected}]`);
});
