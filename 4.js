// Check if a Number Is a Power of Two

const num = 2;

function checkNumber(num) {
  if (num === 1) return true;

  if (num < 1 || num % 2 !== 0) return false;

  return checkNumber(num / 2);
}

console.log(checkNumber(num));
