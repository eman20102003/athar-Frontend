import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { Document, Page, pdfjs } from "react-pdf";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "react-toastify";
import { getBookFile, updateProgress } from "../../api/libraryApi";
import { getHighlights, addHighlight } from "../../api/readerApi";
import { useDebounce } from "../../hooks/useDebounce";
import ReaderToolbar from "../../components/reader/ReaderToolbar";
import ReaderPager from "../../components/reader/ReaderPager";
import BookmarksPanel from "../../components/reader/BookmarksPanel";
import NotesPanel from "../../components/reader/NotesPanel";
import HighlightsPanel from "../../components/reader/HighlightsPanel";
import HighlightLayer from "../../components/reader/HighlightLayer";
import SelectionToolbar from "../../components/reader/SelectionToolbar";

import Loader from "../../components/common/Loader";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import "./Reader.css";
import "../../styles/reader/ReaderSidePanel.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;
//import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";

//pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

const Reader = () => {
  const { bookId } = useParams();
  const [pdfUrl, setPdfUrl] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [sidePanel, setSidePanel] = useState("bookmarks");
  const [pageHighlights, setPageHighlights] = useState([]);
  const [selectionInfo, setSelectionInfo] = useState(null);
  const pageContainerRef = useRef(null);
  const highlightsRefreshRef = useRef(null);

  useEffect(() => {
    getBookFile(bookId, "read")
      .then((res) => setPdfUrl(URL.createObjectURL(res.data)))
      .catch((err) => {
        if (err.response?.status === 403) toast.error("يجب شراء الكتاب أولاً للوصول للقراءة");
      });
  }, [bookId]);

  const loadPageHighlights = () => {
    getHighlights(bookId).then(({ data }) => {
      setPageHighlights(data.highlights.filter((h) => h.page === pageNumber));
    });
  };

  useEffect(() => {
    loadPageHighlights();
  }, [bookId, pageNumber]);

  const debouncedUpdateProgress = useDebounce((page) => updateProgress(bookId, page), 3000);

  useEffect(() => {
    debouncedUpdateProgress(pageNumber);
  }, [pageNumber]);

const processSelection = () => {
  const selection = window.getSelection();

  if (!selection || selection.isCollapsed || !pageContainerRef.current) {
    setSelectionInfo(null);
    return;
  }

  const selectedText = selection.toString().trim();
  if (!selectedText) {
    setSelectionInfo(null);
    return;
  }

  const range = selection.getRangeAt(0);
  const containerRect = pageContainerRef.current.getBoundingClientRect();
  const clientRects = Array.from(range.getClientRects());
  if (!clientRects.length) {
    setSelectionInfo(null);
    return;
  }

  const rects = clientRects.map((r) => ({
    top: r.top - containerRect.top,
    left: r.left - containerRect.left,
    width: r.width,
    height: r.height,
  }));

  const lastRect = clientRects[clientRects.length - 1];

  setSelectionInfo((prev) => {
    if (prev && prev.text === selectedText) return prev;
    return {
      text: selectedText,
      rects,
      toolbarPos: {
        top: lastRect.bottom - containerRect.top + 8,
        left: Math.max(0, lastRect.left - containerRect.left),
      },
    };
  });
};

const handleMouseUp = () => {
  processSelection();
};

const handleTouchEnd = () => {
  setTimeout(processSelection, 150);
};

  const handlePickColor = async (color) => {
    if (!selectionInfo) return;

    await addHighlight({
      bookId,
      page: pageNumber,
      text: selectionInfo.text,
      color,
      position: { rects: selectionInfo.rects },
    });

    toast.success("تم حفظ التظليل");
    window.getSelection().removeAllRanges();
    setSelectionInfo(null);
    loadPageHighlights();
    setSidePanel("highlights");
    if (highlightsRefreshRef.current) highlightsRefreshRef.current.reload();
  };

  if (!pdfUrl) return <Loader />;

  return (
    <div className="reader">
      <ReaderToolbar
        bookId={bookId}
        currentPage={pageNumber}
        activeTab={sidePanel}
        onTabChange={setSidePanel}
      />

      <div className="reader__body">
        <div className="reader__viewer-wrap">
         <div className="reader__viewer" onMouseUp={handleMouseUp} onTouchEnd={handleTouchEnd}>
            <div className="reader__page-container" ref={pageContainerRef}>
              <Document file={pdfUrl} onLoadSuccess={({ numPages }) => setNumPages(numPages)}>
                <Page pageNumber={pageNumber} width={620} />
              </Document>
              <HighlightLayer highlights={pageHighlights} />
              {selectionInfo && (
                <SelectionToolbar position={selectionInfo.toolbarPos} onPick={handlePickColor} />
              )}
            </div>
          </div>

          <ReaderPager
            pageNumber={pageNumber}
            numPages={numPages}
            onPrev={() => setPageNumber((p) => Math.max(1, p - 1))}
            onNext={() => setPageNumber((p) => Math.min(numPages, p + 1))}
          />
        </div>

        <aside className="reader__side">
          <AnimatePresence mode="wait">
            <motion.div
              key={sidePanel}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              style={{ height: "100%" }}
            >
              {sidePanel === "bookmarks" && <BookmarksPanel bookId={bookId} onJump={setPageNumber} />}
              {sidePanel === "notes" && <NotesPanel bookId={bookId} currentPage={pageNumber} />}
              {sidePanel === "highlights" && (
                <HighlightsPanel bookId={bookId} onJump={setPageNumber} ref={highlightsRefreshRef} />
              )}
             
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>
    </div>
  );
};

export default Reader;