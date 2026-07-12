const style = {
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
} as const;

function Display({ value }: { value: string }) {
  return <div style={style.displayResult}>{value}</div>;
}

export default Display;
