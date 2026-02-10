import {
  capitalize,
  reverseString,
  Calculator,
  caesarCipher,
  analyzeArray,
} from "./index.js";

test("Capitalize apple into Apple", () => {
  expect(capitalize("apple")).toBe("Apple");
});

test("Capitalize apple banana into Apple Banana", () => {
  expect(capitalize("apple banana")).toBe("Apple Banana");
});

test("Reverse apple into elppa", () => {
  expect(reverseString("apple")).toBe("elppa");
});

test("Add 1, 2 should be 3", () => {
  expect(Calculator.add(1, 2)).toBe(3);
});

test("Subtract 1, 2 should be -1", () => {
  expect(Calculator.subtract(1, 2)).toBe(-1);
});

test("Multiply 1, 2 should be 2", () => {
  expect(Calculator.multiply(1, 2)).toBe(2);
});

test("Divide 1, 2 should be 0.5", () => {
  expect(Calculator.divide(1, 2)).toBe(0.5);
});

test("Divide 1, 0 should throw error", () => {
  expect(() => Calculator.divide(1, 0)).toThrow();
});

test("Cipher func abc to be bcd", () => {
  expect(caesarCipher("abc", 1)).toBe("bcd");
});

test("Cipher func xyz to be abc", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("Cipher func a, 26 to be a", () => {
  expect(caesarCipher("a", 26)).toBe("a");
});

test("Cipher func a, -1 to be z", () => {
  expect(caesarCipher("a", -1)).toBe("z");
});

test("Cipher func should retain cases", () => {
  expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test("Cipher func should retain space / special characters", () => {
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("Return object", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toHaveProperty("average", 4);
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toHaveProperty("min", 1);
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toHaveProperty("max", 8);
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toHaveProperty("length", 6);
});
