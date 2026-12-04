"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { findReply } from "@/data/assistant";

type Message = { text: string; from: "bot" | "user" };

const CHIPS = ["Projects", "Experience", "Skills", "Contact"];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [messages]);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  function handleOpen() {
    setOpen(true);
    if (messages.length === 0) {
      setMessages([
        {
          from: "bot",
          text: "Hi! I'm a quick assistant that knows Veera's background — ask me about projects, experience, skills, or how to get in touch.",
        },
      ]);
    }
  }

  function send(text: string) {
    if (!text.trim()) return;
    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [...m, { from: "bot", text: findReply(text) }]);
    }, 350);
  }

  return (
    <>
      <button
        onClick={() => (open ? setOpen(false) : handleOpen())}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-teal text-bg shadow-lg shadow-teal/30 transition-transform hover:scale-105"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {open && (
        <div role="dialog" aria-label="Ask about Veera" className="fixed bottom-24 right-6 z-50 flex h-[460px] w-[340px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-2xl">
          <div className="flex items-center gap-3 border-b border-line bg-surfaceHi px-4 py-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal font-serif text-xs text-bg">
              VN
            </div>
            <div>
              <div className="text-sm text-ink">Ask about Veera</div>
              <div className="flex items-center gap-1.5 text-xs text-teal">
                <span className="h-1.5 w-1.5 rounded-full bg-teal" /> Usually replies instantly
              </div>
            </div>
          </div>

          <div ref={bodyRef} role="log" aria-live="polite" tabIndex={0} className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-xl px-3 py-2 text-sm leading-relaxed ${
                  m.from === "bot"
                    ? "self-start rounded-bl-sm bg-surfaceHi text-ink"
                    : "self-end rounded-br-sm bg-teal text-bg"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 px-4 pb-3">
            {CHIPS.map((c) => (
              <button
                key={c}
                onClick={() => send(c)}
                className="rounded-full border border-line px-2.5 py-1 text-xs text-inkDim transition-colors hover:border-teal hover:text-teal"
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex gap-2 border-t border-line p-2.5">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Ask a question..."
              aria-label="Your question"
              autoFocus
              className="flex-1 rounded-md border border-line bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-teal"
            />
            <button
              onClick={() => send(input)}
              aria-label="Send"
              className="flex w-9 flex-shrink-0 items-center justify-center rounded-md bg-teal text-bg"
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
