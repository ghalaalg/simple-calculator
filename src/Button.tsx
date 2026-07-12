import type { CSSProperties } from "react";

function Button({
  label,
  onClick,
  style,
}: {
  label: string;
  onClick: () => void;
  style: CSSProperties;
}) {
  return (
    <button onClick={onClick} style={style}>
      {label}
    </button>
  );
}

export default Button;
