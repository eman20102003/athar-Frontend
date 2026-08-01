import "../../styles/reader/HighlightLayer.css";
const HighlightLayer = ({ highlights }) => (
  <div className="highlight-layer">
    {highlights.map((h) =>
      (h.position?.rects || []).map((rect, i) => (
        <div
          key={`${h._id}-${i}`}
          className="highlight-layer__rect"
          style={{
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
            backgroundColor: h.color,
          }}
        />
      ))
    )}
  </div>
);

export default HighlightLayer;