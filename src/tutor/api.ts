export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ContentBlock {
  type: string;
  text?: string;
}

interface ApiResponse {
  content: ContentBlock[];
}

export async function askTutor(
  system: string,
  messages: ChatMessage[]
): Promise<string> {
  const model =
    import.meta.env.VITE_TUTOR_MODEL ?? "claude-sonnet-4-6";

  const response = await fetch("/anthropic/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      max_tokens: 1024,
      system,
      messages,
    }),
  });

  if (!response.ok) {
    const hint =
      response.status === 401
        ? " check ANTHROPIC_API_KEY in .env.local"
        : "";
    throw new Error(
      `HTTP ${response.status}:${hint}`
    );
  }

  const data: ApiResponse = await response.json();
  const textBlocks = data.content
    .filter((block): block is ContentBlock & { text: string } =>
      block.type === "text" && typeof block.text === "string"
    )
    .map((block) => block.text);
  return textBlocks.join("\n");
}
