import { useEffect, useState, forwardRef, useImperativeHandle } from "react";
import { getHighlights, deleteHighlight } from "../../api/readerApi";
import EmptyState from "../common/EmptyState";
import "../../styles/reader/HighlightsPanel.css";

const HighlightsPanel = forwardRef(({ bookId, onJump }, ref) => {
  const [highlights, setHighlights] = useState([]);

  const load = () => getHighlights(bookId).then(({ data }) => setHighlights(data.highlights));

  useEffect(() => {
    load();
  }, [bookId]);

  useImperativeHandle(ref, () => ({ reload: load }));

  const handleDelete = async (id) => {
    await deleteHighlight(id);
    load();
  };

  if (!highlights.length) {
    return <EmptyState title="لا توجد تظليلات بعد" message="اضغط 🖍️ ظلل أثناء القراءة لحفظ نص" />;
  }

  return (
    <div className="highlights-panel">
       <h3 className="reader-side-panel__title">التظليلات 🖍️</h3>
      {highlights.map((h) => (
        <div key={h._id} className="highlights-panel__item" style={{ borderInlineStartColor: h.color }}>
          <button className="highlights-panel__page" onClick={() => onJump(h.page)}>
            صفحة {h.page}
          </button>
          <p className="highlights-panel__text">{h.text}</p>
          <button className="highlights-panel__delete" onClick={() => handleDelete(h._id)}>حذف</button>
        </div>
      ))}
    </div>
  );
});

export default HighlightsPanel;