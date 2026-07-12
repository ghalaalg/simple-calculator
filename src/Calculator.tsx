import { useState } from "react";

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
  displayResult: {
    backgroundColor: "#111",
    textAlign: "right",
    color: "#fff",
    fontSize: "48px",
    padding: "24px",
    borderRadius: "16px",
    marginBottom: "20px",
    width: "316px",
    height: "80px",
    boxSizing: "border-box",
    fontFamily: "monospace",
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
  console.log("🚀 ~ Calculator ~ display:", display);
  const [firstNumber, setFirstNumber] = useState<number | null>(null);
  console.log("🚀 ~ Calculator ~ firstNumber:", firstNumber);

  const [operator, setOperator] = useState<string | null>(null);

  const handleOperator = (symbol: string) => {
    setFirstNumber(Number(display));
    setOperator(symbol);
    console.log("🚀 ~ handleOperator ~ firstNumber:", firstNumber);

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
        <div style={style.displayResult}>{display}</div>
        <div style={style.actionButtons}>
          <button
            style={style.digitButton}
            onClick={() => setDisplay(display === "0" ? "0" : display + "0")}
          >
            0
          </button>
          <button
            style={style.digitButton}
            onClick={() => setDisplay(display === "0" ? "1" : display + "1")}
          >
            1
          </button>
          <button
            style={style.digitButton}
            onClick={() => setDisplay(display === "0" ? "2" : display + "2")}
          >
            2
          </button>
          <button
            style={style.digitButton}
            onClick={() => setDisplay(display === "0" ? "3" : display + "3")}
          >
            3
          </button>
          <button
            style={style.digitButton}
            onClick={() => setDisplay(display === "0" ? "4" : display + "4")}
          >
            4
          </button>
          <button
            style={style.digitButton}
            onClick={() => setDisplay(display === "0" ? "5" : display + "5")}
          >
            5
          </button>
          <button
            style={style.digitButton}
            onClick={() => setDisplay(display === "0" ? "6" : display + "6")}
          >
            6
          </button>
          <button
            style={style.digitButton}
            onClick={() => setDisplay(display === "0" ? "7" : display + "7")}
          >
            7
          </button>
          <button
            style={style.digitButton}
            onClick={() => setDisplay(display === "0" ? "8" : display + "8")}
          >
            8
          </button>
          <button
            style={style.digitButton}
            onClick={() => setDisplay(display === "0" ? "9" : display + "9")}
          >
            9
          </button>
          <button
            style={style.operatorButton}
            onClick={() => handleOperator("+")}
          >
            +
          </button>
          <button
            style={style.operatorButton}
            onClick={() => handleOperator("-")}
          >
            -
          </button>
          <button
            style={style.operatorButton}
            onClick={() => handleOperator("*")}
          >
            *
          </button>
          <button
            style={style.operatorButton}
            onClick={() => handleOperator("/")}
          >
            /
          </button>
          <button style={style.operatorButton} onClick={handleEquals}>
            =
          </button>
          <button
            style={style.clearButton}
            onClick={() => {
              setDisplay("0");
              setFirstNumber(null);
              setOperator(null);
            }}
          >
            C
          </button>
        </div>
      </div>
    </div>
  );
}

export default Calculator;
