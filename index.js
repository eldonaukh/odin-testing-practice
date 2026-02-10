export function capitalize(text) {
  return text
    .split(" ")
    .map((word) => {
      return word.at(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

export function reverseString(text) {
  let reversed = "";
  text.split("").forEach((c) => {
    reversed = c + reversed;
  });
  return reversed;
}

export const Calculator = {
  add: (x, y) => {
    return x + y;
  },

  subtract: (x, y) => {
    return x - y;
  },

  multiply: (x, y) => {
    return x * y;
  },
  divide: (x, y) => {
    if (y === 0) {
      throw new Error("y should not be 0");
    }
    return x / y;
  },
};

export function caesarCipher(text, num) {
  const char = "abcdefghijklmnopqrstuvwxyz";
  const charLower = char.split("");
  const charUpper = char.toUpperCase().split("");

  if (!Number.isInteger(num)) {
    throw new Error("Please input integer for num only");
  }

  num = num >= 0 ? num % 26 : 26 + (num % 26);

  return text
    .split("")
    .map((c) => {
      const arrToFind = c === c.toLowerCase() ? charLower : charUpper;
      const idx = arrToFind.indexOf(c);
      if (idx === -1) return c;
      const shiftedIdx = idx + num;
      if (shiftedIdx - arrToFind.length >= 0) {
        return arrToFind[shiftedIdx - arrToFind.length];
      } else {
        return arrToFind[shiftedIdx];
      }
    })
    .join("");
}

export function analyzeArray(arr) {
  const length = arr.length;
  const average =
    arr.reduce((pre, cur) => {
      return pre + cur;
    }, 0) / length;
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  return { average, length, min, max };
}
