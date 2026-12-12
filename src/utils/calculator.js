export function computeResult(numStr1, numStr2, op) {
  const firstNumber = Number(numStr1);
  const secondNumber = Number(numStr2);

  if (op === "+") {
    return firstNumber + secondNumber;
  }

  if (op === "-") {
    return firstNumber - secondNumber;
  }

  if (op === "*") {
    return firstNumber * secondNumber;
  }

  if (op === "/") {
    if (secondNumber === 0) {
      return "Cannot divide by 0";
    }

    return firstNumber / secondNumber;
  }

  return 0;
}
