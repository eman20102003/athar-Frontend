import { useRef } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import BookCard from "./BookCard";
import EmptyState from "../common/EmptyState";
import "../../styles/books/BookCarousel.css";

const BookCarousel = ({ books, emptyTitle, emptyMessage }) => {
  const trackRef = useRef(null);

  const scroll = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  if (!books || !books.length) {
    return <EmptyState title={emptyTitle || "لا توجد كتب"} message={emptyMessage || "تحقق لاحقًا"} />;
  }

  return (
    <div className="book-carousel">
      <div className="book-carousel__controls">
        <button className="book-carousel__arrow" onClick={() => scroll(1)} aria-label="التالي">
          <ChevronRight size={18} />
        </button>
        <button className="book-carousel__arrow" onClick={() => scroll(-1)} aria-label="السابق">
          <ChevronLeft size={18} />
        </button>
      </div>

      <div className="book-carousel__track" ref={trackRef}>
        {books.map((book) => (
          <div className="book-carousel__item" key={book._id}>
            <BookCard book={book} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookCarousel;