import { useState } from "react";
import Display from "./Display.tsx";
import ButtonGrid from "./ButtonGrid.tsx";

const style = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "pink",
  },
  calculator: {
    backgroundColor: "#2b2b2b",
    padding: "24px",
    borderRadius: "24px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
  },
  actionButtons: {
    display: "grid",
    gridAutoRows: "70px",
    gridTemplateColumns: "repeat(4, 70px)",
    gap: "16px",
  },
  digitButton: {
    fontSize: "24px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#3d3d3d",
    color: "#fff",
    cursor: "pointer",
  },
  operatorButton: {
    fontSize: "28px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#ff9f0a",
    color: "#fff",
    cursor: "pointer",
  },
  clearButton: {
    fontSize: "24px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#a5a5a5",
    color: "#000",
    cursor: "pointer",
  },
} as const;

function Calculator() {
  const [display, setDisplay] = useState("");
  const [firstNumber, setFirstNumber] = useState<number | null>(null);

  const [operator, setOperator] = useState<string | null>(null);

  const handleOperator = (symbol: string) => {
    if (operator !== null) {
      setOperator(symbol);
      setDisplay(firstNumber + symbol);
      return;
    }
    setFirstNumber(Number(display));
    setOperator(symbol);
    setDisplay(display + symbol);
  };

  const handleEquals = () => {
    if (operator === null || firstNumber === null) return;

    const parts = display.split(operator);
    const secondNumber = Number(parts[1]);
    let result;

    switch (operator) {
      case "+":
        result = firstNumber + secondNumber;
        break;
      case "-":
        result = firstNumber - secondNumber;
        break;
      case "*":
        result = firstNumber * secondNumber;
        break;
      case "/":
        if (secondNumber === 0) {
          setDisplay("Error");
          setFirstNumber(null);
          setOperator(null);
          return;
        }
        result = firstNumber / secondNumber;
        break;
    }

    setDisplay(String(result));
    setFirstNumber(null);
    setOperator(null);
  };

  return (
    <div style={style.wrapper}>
      <div style={style.calculator}>
        <Display value={display} />
        <ButtonGrid
          display={display}
          setDisplay={setDisplay}
          setFirstNumber={setFirstNumber}
          setOperator={setOperator}
          handleOperator={handleOperator}
          handleEquals={handleEquals}
          containerStyle={style.actionButtons}
          digitStyle={style.digitButton}
          operatorStyle={style.operatorButton}
          clearStyle={style.clearButton}
        />
      </div>
    </div>
  );
}

export default Calculator;
