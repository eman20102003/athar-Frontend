import { addBookmark } from "../../api/readerApi";
import { Bookmark, Highlighter } from "lucide-react";
import { toast } from "react-toastify";
import "../../styles/reader/ReaderToolbar.css";

const ReaderToolbar = ({ bookId, currentPage, activeTab, onTabChange }) => {
  const handleBookmark = async () => {
    await addBookmark({ bookId, page: currentPage, label: "" });
    toast.success("تمت إضافة إشارة مرجعية");
  };

  return (
    <div className="reader-toolbar">
      <div className="reader-toolbar__nav">
        <button className="reader-toolbar__btn reader-toolbar__btn--accent" onClick={handleBookmark}>
          <Bookmark size={16} /> إشارة مرجعية
        </button>
        <span className="reader-toolbar__hint">
          <Highlighter size={14} /> حدد نصًا من الصفحة لتظليله
        </span>
      </div>

      <div className="reader-toolbar__tabs">
        <button className={`reader-toolbar__tab ${activeTab === "bookmarks" ? "reader-toolbar__tab--active" : ""}`} onClick={() => onTabChange("bookmarks")}>الإشارات</button>
        <button className={`reader-toolbar__tab ${activeTab === "highlights" ? "reader-toolbar__tab--active" : ""}`} onClick={() => onTabChange("highlights")}>التظليل</button>
        <button className={`reader-toolbar__tab ${activeTab === "notes" ? "reader-toolbar__tab--active" : ""}`} onClick={() => onTabChange("notes")}>الملاحظات</button>
      </div>
    </div>
  );
};

export default ReaderToolbar;