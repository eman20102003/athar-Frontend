import { useState } from "react";
import { toast } from "react-toastify";
import { askAI } from "../../api/aiApi";
import ChatBubble from "./ChatBubble";
import "../../styles/ai/ChatPanel.css";

const ChatPanel = ({ bookId, currentPage, initialSuggestions }) => {
  const [messages, setMessages] = useState([]);
  const [suggestions, setSuggestions] = useState(
    initialSuggestions || ["لخصي هذا الفصل", "اشرحي هذه الصفحة", "أعطيني أسئلة مراجعة"]
  );
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async (question) => {
    if (!question.trim() || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setInput("");
    setLoading(true);

    try {
      const { data } = await askAI({ question, bookId, currentPage });
      setMessages((prev) => [...prev, { role: "ai", text: data.answer }]);
      setSuggestions(data.suggestions || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "تعذّر الحصول على رد، حاولي مرة أخرى");
      setMessages((prev) => [...prev, { role: "ai", text: "عذرًا، حدث خطأ ولم أستطع الرد. حاولي مرة أخرى." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-panel">
      <div className="chat-panel__messages">
        {messages.map((m, i) => <ChatBubble key={i} role={m.role} text={m.text} />)}
        {loading && <ChatBubble role="ai" text="جاري الكتابة..." />}
      </div>

      <div className="chat-panel__suggestions">
        {suggestions.map((s) => (
          <button key={s} className="chat-panel__chip" onClick={() => handleAsk(s)} disabled={loading}>
            {s}
          </button>
        ))}
      </div>

      <form
        className="chat-panel__input-row"
        onSubmit={(e) => {
          e.preventDefault();
          handleAsk(input);
        }}
      >
        <input
          className="chat-panel__input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="اسألي..."
          disabled={loading}
        />
        <button type="submit" className="chat-panel__send" disabled={loading}>إرسال</button>
      </form>
    </div>
  );
};

export default ChatPanel;