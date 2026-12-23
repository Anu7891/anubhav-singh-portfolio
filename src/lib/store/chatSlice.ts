import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export type ChatMsg = { from: "bot" | "user"; text: string };

export type ChatState = {
  messages: ChatMsg[];
  status: "idle" | "loading";
};

const initialState: ChatState = {
  messages: [{ from: "bot", text: "Hi, I'm Anubhav's assistant. Ask me anything about his work — or tap a question below." }],
  status: "idle",
};

/**
 * Sends the conversation to /api/chat. If the AI is unavailable, resolves with
 * the offline `fallback` answer so the chat never dead-ends.
 */
export const sendChatMessage = createAsyncThunk<string, { text: string; fallback: string }, { state: { chat: ChatState } }>(
  "chat/send",
  async ({ fallback }, { getState }) => {
    const history = getState().chat.messages;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map((m) => ({ role: m.from === "user" ? "user" : "assistant", content: m.text })),
        }),
      });
      if (!res.ok) return fallback;
      const reply: string = (await res.json()).reply ?? "";
      return reply || fallback;
    } catch {
      return fallback;
    }
  },
  { condition: (_arg, { getState }) => getState().chat.status !== "loading" },
);

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(sendChatMessage.pending, (s, a) => {
      s.messages.push({ from: "user", text: a.meta.arg.text });
      s.status = "loading";
    });
    b.addCase(sendChatMessage.fulfilled, (s, a) => {
      s.messages.push({ from: "bot", text: a.payload });
      s.status = "idle";
    });
    b.addCase(sendChatMessage.rejected, (s, a) => {
      s.messages.push({ from: "bot", text: a.meta.arg.fallback });
      s.status = "idle";
    });
  },
});

export default chatSlice.reducer;
