import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Maximize2, Minimize2 } from "lucide-react";
import { findAnswer } from "@/data/faq";

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState<{ from: "user" | "bot"; text: string }[]>([
    { from: "bot", text: "Hi — ask me about FBA or FBM processes. I'll help point you to the right section." },
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);
  
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  function send() {
    const t = input.trim();
    if (!t) return;
    setMessages((m) => [...m, { from: "user", text: t }]);
    setInput("");

    // Use the centralized FAQ answers with keyword-array matching
    setTimeout(() => {
      const reply = findAnswer(t);
      setMessages((m) => [...m, { from: "bot", text: reply }]);
    }, 400);
  }

  return (
    <div className="z-50">
      {open ? (
        // Expanded modal on small screens, floating panel on desktop
        <div
          className={`fixed inset-0 md:inset-auto md:bottom-6 md:right-6 md:w-[30rem] md:h-[56vh] rounded-2xl border border-border bg-card shadow-elegant overflow-hidden flex flex-col mx-4 my-6 ${
            expanded ? "md:w-[36rem] md:h-[66vh]" : ""
          }`}
          style={{ zIndex: 9999 }}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-background">
            <div className="flex items-center gap-3">
              <MessageCircle className="h-5 w-5 text-primary" />
              <div className="text-sm font-semibold">PrepPrime Chat</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="p-1 rounded-md text-muted-foreground hover:text-foreground"
                onClick={() => setExpanded((s) => !s)}
                aria-label={expanded ? "Shrink chat" : "Expand chat"}
              >
                {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
              <button className="p-1 rounded-md text-muted-foreground hover:text-foreground" onClick={() => { setOpen(false); setExpanded(false); }} aria-label="Close chat">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div ref={listRef} className="p-3 flex-1 overflow-auto space-y-3 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-xl p-2 ${m.from === "user" ? "bg-primary/10 text-foreground" : "bg-background text-muted-foreground"}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="px-3 py-2 border-t border-border bg-background">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask about FBA, FBM, or Packiyo..."
                className="flex-1 rounded-xl border border-border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <button
                onClick={send}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="fixed bottom-6 right-6 z-50">
          <button
            onClick={() => { setOpen(true); setExpanded(false); }}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-glow"
            aria-label="Open chat"
          >
            <MessageCircle className="h-4 w-4" /> Chat
          </button>
        </div>
      )}
    </div>
  );
}

export default Chatbot;
