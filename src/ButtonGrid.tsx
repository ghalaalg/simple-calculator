import type { CSSProperties } from "react";
import Button from "./Button";

function ButtonGrid({
  display,
  setDisplay,
  setFirstNumber,
  setOperator,
  handleOperator,
  handleEquals,
  containerStyle,
  digitStyle,
  operatorStyle,
  clearStyle,
}: {
  display: string;
  setDisplay: (value: string) => void;
  setFirstNumber: (value: number | null) => VitePreloadErrorEvent;
  setOperator: (value: string | null) => void;
  handleOperator: (symbol: string) => void;
  handleEquals: () => void;
  containerStyle: CSSProperties;
  digitStyle: CSSProperties;
  operatorStyle: CSSProperties;
  clearStyle: CSSProperties;
}) {
  return (
    <div style={containerStyle}>
      <Button
        label="0"
        style={digitStyle}
        onClick={() => setDisplay(display === "0" ? "0" : display + "0")}
      />
      <Button
        label="1"
        style={digitStyle}
        onClick={() => setDisplay(display === "0" ? "1" : display + "1")}
      />
      <Button
        label="2"
        style={digitStyle}
        onClick={() => setDisplay(display === "0" ? "2" : display + "2")}
      />
      <Button
        label="3"
        style={digitStyle}
        onClick={() => setDisplay(display === "0" ? "3" : display + "3")}
      />
      <Button
        label="4"
        style={digitStyle}
        onClick={() => setDisplay(display === "0" ? "4" : display + "4")}
      />
      <Button
        label="5"
        style={digitStyle}
        onClick={() => setDisplay(display === "0" ? "5" : display + "5")}
      />
      <Button
        label="6"
        style={digitStyle}
        onClick={() => setDisplay(display === "0" ? "6" : display + "6")}
      />
      <Button
        label="7"
        style={digitStyle}
        onClick={() => setDisplay(display === "0" ? "7" : display + "7")}
      />
      <Button
        label="8"
        style={digitStyle}
        onClick={() => setDisplay(display === "0" ? "8" : display + "8")}
      />
      <Button
        label="9"
        style={digitStyle}
        onClick={() => setDisplay(display === "0" ? "9" : display + "9")}
      />
      <Button
        label="+"
        style={operatorStyle}
        onClick={() => handleOperator("+")}
      />
      <Button
        label="-"
        style={operatorStyle}
        onClick={() => handleOperator("-")}
      />
      <Button
        label="*"
        style={operatorStyle}
        onClick={() => handleOperator("*")}
      />
      <Button
        label="/"
        style={operatorStyle}
        onClick={() => handleOperator("/")}
      />
      <Button label="=" style={operatorStyle} onClick={handleEquals} />
      <Button
        label="C"
        style={clearStyle}
        onClick={() => {
          setDisplay("0");
          setFirstNumber(null);
          setOperator(null);
        }}
      />
    </div>
  );
}

export default ButtonGrid;
