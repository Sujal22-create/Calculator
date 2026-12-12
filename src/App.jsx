import { useState } from "react";
import Display from "./components/Display";
import Keypad from "./components/Keypad";
import { computeResult } from "./utils/calculator";
import "./App.css";

function formatNumber(value) {
  if (!Number.isFinite(value)) {
    return String(value);
  }

  return String(Number(value.toFixed(10)));
}

function App() {
  const [value, setValue] = useState("0");
  const [history, setHistory] = useState("");
  const [firstOperand, setFirstOperand] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);
  const [justCalculated, setJustCalculated] = useState(false);

  function handleDigit(digit) {
    if (value === "Cannot divide by 0") {
      setValue(digit === "." ? "0." : digit);
      setHistory("");
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecondOperand(false);
      setJustCalculated(false);
      return;
    }

    if (justCalculated) {
      setValue(digit === "." ? "0." : digit);
      setHistory("");
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecondOperand(false);
      setJustCalculated(false);
      return;
    }

    if (waitingForSecondOperand) {
      setValue(digit === "." ? "0." : digit);
      setWaitingForSecondOperand(false);
      return;
    }

    if (digit === ".") {
      if (!value.includes(".")) {
        setValue(value + ".");
      }
      return;
    }

    setValue(value === "0" ? digit : value + digit);
  }

  function handleOperator(nextOperator) {
    if (value === "Cannot divide by 0") {
      return;
    }

    const inputValue = Number(value);

    if (operator && !waitingForSecondOperand) {
      const result = computeResult(firstOperand, inputValue, operator);

      if (result === "Cannot divide by 0") {
        setValue(result);
        setHistory(`${formatNumber(firstOperand)} ${operator} ${value} =`);
        setFirstOperand(null);
        setOperator(null);
        setWaitingForSecondOperand(false);
        setJustCalculated(false);
        return;
      }

      const formattedResult = formatNumber(result);
      setFirstOperand(result);
      setValue(formattedResult);
      setHistory(`${formattedResult} ${nextOperator}`);
    } else {
      setFirstOperand(inputValue);
      setHistory(`${value} ${nextOperator}`);
    }

    setOperator(nextOperator);
    setWaitingForSecondOperand(true);
    setJustCalculated(false);
  }

  function handleEquals() {
    if (!operator || waitingForSecondOperand || value === "Cannot divide by 0") {
      return;
    }

    const secondOperand = Number(value);
    const result = computeResult(firstOperand, secondOperand, operator);
    setHistory(`${formatNumber(firstOperand)} ${operator} ${value} =`);

    if (result === "Cannot divide by 0") {
      setValue(result);
    } else {
      setValue(formatNumber(result));
    }

    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
    setJustCalculated(true);
  }

  function handleClear() {
    setValue("0");
    setHistory("");
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
    setJustCalculated(false);
  }

  function handleDelete() {
    if (value === "Cannot divide by 0") {
      handleClear();
      return;
    }

    if (waitingForSecondOperand && operator) {
      setOperator(null);
      setFirstOperand(null);
      setHistory("");
      setWaitingForSecondOperand(false);
      setJustCalculated(false);
      return;
    }

    if (justCalculated) {
      setHistory("");
      setJustCalculated(false);
    }

    const shortenedValue = value.length > 1 ? value.slice(0, -1) : "0";
    setValue(shortenedValue === "-" ? "0" : shortenedValue);
  }

  function handleButton(label) {
    if (/^[0-9.]$/.test(label)) {
      handleDigit(label);
    } else if (["+", "-", "*", "/"].includes(label)) {
      handleOperator(label);
    } else if (label === "=") {
      handleEquals();
    } else if (label === "C") {
      handleClear();
    } else if (label === "DEL") {
      handleDelete();
    }
  }

  return (
    <main className="page">
      <section className="calculator">
        <h1 className="calculator-title">Calculator</h1>
        <Display history={history} value={value} />
        <Keypad onButtonClick={handleButton} />
      </section>
    </main>
  );
}

export default App;
