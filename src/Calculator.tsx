function Calculator() {
  return (
    <>
      <div
        style={{
          backgroundColor: "grey",
          textAlign: "right",
          color: "white",
          fontSize: "32px",
          padding: "16px",
          borderRadius: "8px",
          marginBottom: "10px",
          width: "200px",
        }}
      >
        {" "}
        0{" "}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 52px)",
          gap: "8px",
        }}
      >
        <button>0</button>
        <button>1</button>
        <button>2</button>
        <button>3</button>
        <button>4</button>
        <button>5</button>
        <button>6</button>
        <button>7</button>
        <button>8</button>
        <button>9</button>
        <button>+</button>
        <button>-</button>
        <button>*</button>
        <button>/</button>
        <button>=</button>
        <button>C</button>
      </div>
    </>
  );
}

export default Calculator;
