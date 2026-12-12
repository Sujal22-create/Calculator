import Button from "./Button";
import "./Keypad.css";

const buttons = [
  { label: "C", extraClass: "clear-button" },
  { label: "DEL", extraClass: "delete-button" },
  { label: "/", extraClass: "operator-button" },
  { label: "7" },
  { label: "8" },
  { label: "9" },
  { label: "*", extraClass: "operator-button" },
  { label: "4" },
  { label: "5" },
  { label: "6" },
  { label: "-", extraClass: "operator-button" },
  { label: "1" },
  { label: "2" },
  { label: "3" },
  { label: "+", extraClass: "operator-button" },
  { label: "0", extraClass: "zero-button" },
  { label: "." },
  { label: "=", extraClass: "equals-button" }
];

function Keypad({ onButtonClick }) {
  return (
    <section className="keypad">
      {buttons.map((button) => (
        <Button
          key={button.label}
          label={button.label}
          extraClass={button.extraClass || ""}
          onClick={() => onButtonClick(button.label)}
        />
      ))}
    </section>
  );
}

export default Keypad;
