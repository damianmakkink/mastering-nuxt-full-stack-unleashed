import { Ollama } from "ollama";
// import { generateText } from "ai";
import { createOllama } from "ollama-ai-provider";
import type { Message, LanguageModelV1 } from "ai";

export const createOllamaModel = () => {
  const ollama = createOllama();
  return ollama("llama3.2");
};

export async function generateChatResponse(
  model: LanguageModelV1,
  messages: Message[]
) {
  if (!Array.isArray(messages) || messages.length === 0) {
    throw new Error("Invalid messages format");
  }

  const config = useRuntimeConfig();

  const ollama = new Ollama({
    host: "https://ollama.com",
    headers: {
      Authorization: "Bearer " + config.ollamaApiKey,
    },
  });

  const response = await ollama.chat({
    model: "gpt-oss:120b",
    messages,
  });

  return response.message.content.trim();

  // const response = await generateText({
  //   model,
  //   messages,
  // });

  // return response.text.trim();
}
