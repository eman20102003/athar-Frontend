import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { MessageCircle, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import SiteAssistantPanel from "./SiteAssistantPanel";
import "../../styles/common/AssistantWidget.css";

const AssistantWidget = () => {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false); 
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (user?.role === "admin") return null;
  if (location.pathname.startsWith("/admin")) return null;

  const handleToggle = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (!mounted) setMounted(true); 
    setOpen((v) => !v);
  };

  return (
    <>
      <button className="assistant-widget__toggle" onClick={handleToggle} aria-label="المساعد">
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

     
      {mounted && user && (
        <div className="assistant-widget__panel" style={{ display: open ? "flex" : "none" }}>
          <div className="assistant-widget__header">
            <span className="assistant-widget__header-mark">❧</span>
            <div className="assistant-widget__header-text">
              <span className="assistant-widget__header-title">مساعد أثر</span>
              <span className="assistant-widget__header-status">متصل الآن</span>
            </div>
          </div>
          <div className="assistant-widget__body">
            <SiteAssistantPanel />
          </div>
        </div>
      )}
    </>
  );
};

export default AssistantWidget;