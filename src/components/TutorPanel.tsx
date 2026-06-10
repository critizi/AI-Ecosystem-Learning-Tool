import { useEffect, useRef, useState } from "react";
import type { EcosystemNode } from "../schema/node";
import type { ChatMessage } from "../tutor/api";
import { askTutor } from "../tutor/api";
import { buildSystemPrompt, buildQuizPrompt } from "../tutor/context";

interface TutorPanelProps {
  node: EcosystemNode | null;
}

interface PanelMessage extends ChatMessage {
  displayContent?: string;
}

export default function TutorPanel({ node }: TutorPanelProps) {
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

  const sendMessage = async (
    apiContent: string,
    displayContent?: string
  ) => {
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

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: reply },
      ]);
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
    <div className="flex flex-col h-full bg-gray-900 border-l border-gray-800">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800 flex-shrink-0">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-white">Tutor</h3>
          <span className="px-2 py-1 rounded text-xs bg-gray-800 text-gray-300">
            {node ? node.name : "Whole chain"}
          </span>
        </div>
        <button
          onClick={clearConversation}
          className="text-xs text-gray-400 hover:text-gray-200 transition-colors"
        >
          Clear
        </button>
      </div>

      {/* Message list */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {messages.length === 0 && !error && (
          <div className="text-center text-gray-400 text-sm py-8">
            Ask me anything about {node ? node.name : "the value chain"}.
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-xs px-3 py-2 rounded text-sm ${
                msg.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-800 text-gray-100"
              }`}
            >
              {(msg.displayContent ?? msg.content)
                .split("\n\n")
                .map((para, pidx) => (
                  <p key={pidx} className={pidx > 0 ? "mt-2" : ""}>
                    {para}
                  </p>
                ))}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="px-3 py-2 rounded text-sm bg-gray-800 text-gray-400">
              Thinking...
            </div>
          </div>
        )}

        {error && (
          <div className="flex justify-start">
            <div className="max-w-xs px-3 py-2 rounded text-sm bg-red-900 text-red-200">
              {error}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input row */}
      <div className="flex flex-col gap-2 px-4 py-3 border-t border-gray-800 flex-shrink-0">
        {node && (
          <button
            onClick={handleQuiz}
            disabled={loading}
            className="w-full text-xs px-2 py-1 rounded bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Quiz me on this layer
          </button>
        )}
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          placeholder="Ask a question... (Shift+Enter for newline)"
          className="w-full px-3 py-2 rounded bg-gray-800 text-white text-sm resize-none border border-gray-700 focus:border-blue-600 focus:outline-none disabled:opacity-50"
          rows={2}
        />
      </div>
    </div>
  );
}
