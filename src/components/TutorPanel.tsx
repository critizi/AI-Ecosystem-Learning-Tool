import { useEffect, useRef, useState } from "react";
import type { EcosystemNode } from "../schema/node";
import type { ChatMessage } from "../tutor/api";
import { askTutor } from "../tutor/api";
import { buildSystemPrompt, buildQuizPrompt } from "../tutor/context";

interface TutorPanelProps {
  node: EcosystemNode | null;
  /** Present when the panel is an overlay (phones) and needs dismissing. */
  onClose?: () => void;
}

interface PanelMessage extends ChatMessage {
  displayContent?: string;
}

export default function TutorPanel({ node, onClose }: TutorPanelProps) {
  const [messages, setMessages] = useState<PanelMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const prevNodeRef = useRef<string | null>(null);
  const contextRef = useRef<string | null>(null);

  // Reset conversation when node changes
  useEffect(() => {
    const currentNodeId = node?.id ?? null;
    if (currentNodeId !== prevNodeRef.current) {
      setMessages([]);
      setError(null);
      setInput("");
      prevNodeRef.current = currentNodeId;
      contextRef.current = currentNodeId;
    }
  }, [node?.id]);

  // Auto-scroll to newest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (apiContent: string, displayContent?: string) => {
    const ctx = node?.id ?? null;
    const userMessage: PanelMessage = {
      role: "user",
      content: apiContent,
      displayContent,
    };

    setMessages((prev) => [...prev, userMessage]);
    setError(null);
    setLoading(true);

    try {
      const systemPrompt = buildSystemPrompt(node);
      const reply = await askTutor(
        systemPrompt,
        [...messages, userMessage].map(({ role, content }) => ({ role, content })),
      );

      if (ctx !== contextRef.current) return;

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      if (ctx !== contextRef.current) return;

      const errorMsg = err instanceof Error ? err.message : "Unknown error";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    setInput("");
    await sendMessage(input);
  };

  const handleQuiz = async () => {
    if (node === null) return;
    const quizPrompt = buildQuizPrompt(node.layer);
    await sendMessage(quizPrompt, "Quiz me on this layer");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearConversation = () => {
    setMessages([]);
    setError(null);
    setInput("");
  };

  return (
    <div className="flex flex-col h-full bg-inset border-l border-rule">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 h-14 shrink-0 border-b border-rule">
        <span className="label text-[11px] text-accent">Tutor</span>
        <span className="text-[11.5px] text-ink-3 truncate">
          {node ? node.name : "Whole chain"}
        </span>
        <div className="ml-auto flex items-center gap-1">
          <button
            onClick={clearConversation}
            className="label text-[9.5px] text-ink-3 hover:text-ink px-2 py-1.5 rounded transition-colors"
          >
            Clear
          </button>
          {onClose && (
            <button
              onClick={onClose}
              aria-label="Close tutor"
              className="text-ink-3 hover:text-ink text-lg leading-none px-2 py-1"
            >
              &times;
            </button>
          )}
        </div>
      </div>

      {/* Message list */}
      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
        {messages.length === 0 && !error && (
          <p className="text-center text-[13px] text-ink-3 py-10 px-4 leading-relaxed">
            Ask anything about {node ? node.name : "the value chain"}. Answers are
            grounded in this node&rsquo;s content.
          </p>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] px-3 py-2 rounded text-[13px] leading-relaxed ${
                msg.role === "user"
                  ? "bg-raised text-ink border border-rule-strong"
                  : "bg-raised text-ink-2 border border-rule"
              }`}
            >
              {(msg.displayContent ?? msg.content).split("\n\n").map((para, pidx) => (
                <p key={pidx} className={pidx > 0 ? "mt-2" : ""}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="px-3 py-2 rounded text-[13px] bg-raised text-ink-3 border border-rule">
              Thinking&hellip;
            </div>
          </div>
        )}

        {error && (
          <div className="flex justify-start">
            <div
              className="max-w-[85%] px-3 py-2 rounded text-[12.5px] border"
              style={{ color: "#e08a76", borderColor: "#c4553d73", backgroundColor: "#c4553d1f" }}
            >
              {error}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input row */}
      <div className="flex flex-col gap-2 px-4 py-3 border-t border-rule shrink-0">
        {node && (
          <button
            onClick={handleQuiz}
            disabled={loading}
            className="w-full label text-[10px] px-2 py-2 rounded bg-accent text-sunken hover:bg-accent-hi disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Quiz me on this layer
          </button>
        )}
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          placeholder="Ask a question. Shift+Enter for a newline."
          className="w-full px-3 py-2 rounded bg-raised text-ink text-[13px] resize-none border border-rule focus:border-accent focus:outline-none disabled:opacity-50 placeholder:text-ink-3"
          rows={2}
        />
      </div>
    </div>
  );
}
