import { useState, useRef, useEffect } from "react";
import { Send, Sparkles } from "lucide-react";
import { askAI } from "../../api/aiApi";
import assistantFaq from "../../data/assistantFaq";
import { matchFaq } from "../../utils/matchFaq";
import "../../styles/common/SiteAssistantPanel.css";

const DEFAULT_SUGGESTIONS = assistantFaq.slice(0, 6).map((f) => f.question);

const SiteAssistantPanel = () => {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "أهلًا بكِ! أنا مساعد أثر، اسألني عن أي شيء متعلق باستخدام الموقع " },
  ]);
  const [suggestions, setSuggestions] = useState(DEFAULT_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const answerFromFaq = (question) => {
    const match = matchFaq(question);
    return match
      ? match.answer
      : "عذرًا، لم أفهم سؤالك تمامًا. جرب اختيار أحد الأسئلة الشائعة تحت 👇";
  };

  const handleAsk = async (question) => {
    if (!question.trim() || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setInput("");
    setLoading(true);

    try {
      // المحاولة الأولى: الذكاء الاصطناعي الحقيقي
      const { data } = await askAI({ question });
      setMessages((prev) => [...prev, { role: "assistant", text: data.answer, ai: true }]);
      setSuggestions(data.suggestions?.length ? data.suggestions : DEFAULT_SUGGESTIONS);
    } catch (err) {
      //فشل الذكاء الاصطناعي (مفتاح غير صالح، تأخير، إلخ)
      setMessages((prev) => [...prev, { role: "assistant", text: answerFromFaq(question), ai: false }]);
      setSuggestions(DEFAULT_SUGGESTIONS);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="site-assistant">
      <div className="site-assistant__messages">
        {messages.map((m, i) => (
          <div key={i} className={`site-assistant__bubble site-assistant__bubble--${m.role}`}>
            {m.role === "assistant" && <span className="site-assistant__avatar">❧</span>}
            <div className="site-assistant__bubble-content">
              <span>{m.text}</span>
              {m.role === "assistant" && m.ai && (
                <span className="site-assistant__ai-tag"><Sparkles size={10} /> ذكاء اصطناعي</span>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="site-assistant__bubble site-assistant__bubble--assistant">
            <span className="site-assistant__avatar">❧</span>
            <div className="site-assistant__typing">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="site-assistant__suggestions">
        {suggestions.map((s) => (
          <button key={s} className="site-assistant__chip" onClick={() => handleAsk(s)} disabled={loading}>
            {s}
          </button>
        ))}
      </div>

      <form
        className="site-assistant__input-row"
        onSubmit={(e) => {
          e.preventDefault();
          handleAsk(input);
        }}
      >
        <input
          className="site-assistant__input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="اكتب سؤالك هنا..."
          disabled={loading}
        />
        <button type="submit" className="site-assistant__send" disabled={loading} aria-label="إرسال">
          <Send size={16} />
        </button>
      </form>
    </div>
  );
};

export default SiteAssistantPanel;