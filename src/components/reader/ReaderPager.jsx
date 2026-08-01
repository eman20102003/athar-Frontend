import { ChevronRight, ChevronLeft } from "lucide-react";
import "../../styles/reader/ReaderPager.css";

const ReaderPager = ({ pageNumber, numPages, onPrev, onNext }) => (
  <div className="reader-pager">
    <button className="reader-pager__btn" onClick={onPrev} disabled={pageNumber <= 1} aria-label="الصفحة السابقة">
      <ChevronRight size={20} />
    </button>
    <span className="reader-pager__count">{pageNumber} / {numPages || "..."}</span>
    <button className="reader-pager__btn" onClick={onNext} disabled={pageNumber >= numPages} aria-label="الصفحة التالية">
      <ChevronLeft size={20} />
    </button>
  </div>
);

export default ReaderPager;