import "../../styles/reader/SelectionToolbar.css";
const COLORS = ["#FFEB3B", "#8BC34A", "#03A9F4", "#F48FB1"];

const SelectionToolbar = ({ position, onPick }) => (
  <div className="selection-toolbar" style={{ top: position.top, left: position.left }}>
    {COLORS.map((c) => (
      <button
        key={c}
        className="selection-toolbar__swatch"
        style={{ backgroundColor: c }}
        onClick={() => onPick(c)}
        aria-label={`ظلل بلون ${c}`}
      />
    ))}
  </div>
);

export default SelectionToolbar;