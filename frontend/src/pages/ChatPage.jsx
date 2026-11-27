import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import { streamChatMessage } from "../services/api";
import {
  loadConversations,
  loadTheme,
  saveConversations,
  saveTheme,
} from "../utils/storage";

const initialConversation = {
  id: "welcome",
  title: "New conversation",
  model: "gemini",
  messages: [],
};

export default function ChatPage() {
  const [conversations, setConversations] = useState(() =>
    loadConversations([initialConversation]),
  );
  const [activeId, setActiveId] = useState(() => {
    const stored = loadConversations([initialConversation]);
    return stored[0]?.id ?? "";
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState(() => loadTheme("dark"));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const activeConversation =
    conversations.find((item) => item.id === activeId) ?? conversations[0];

  useEffect(() => {
    saveConversations(conversations);
  }, [conversations]);

  useEffect(() => {
    saveTheme(theme);
  }, [theme]);

  const createConversation = () => {
    const next = {
      id: crypto.randomUUID(),
      title: "New conversation",
      model: "gemini",
      messages: [],
    };
    setConversations((current) => [next, ...current]);
    setActiveId(next.id);
    setSidebarOpen(false);
  };

  const deleteConversation = (id) => {
    setConversations((current) => {
      const remaining = current.filter((item) => item.id !== id);
      if (id === activeId) {
        setActiveId(remaining[0]?.id ?? "");
      }
      return remaining;
    });
  };

  const updateActiveConversation = (updater) => {
    setConversations((current) =>
      current.map((item) =>
        item.id === activeId ? updater(item) : item,
      ),
    );
  };

  const sendMessage = async (text) => {
    if (loading) return;
    if (!activeConversation) return;

    setError("");
    setLoading(true);

    const history = activeConversation.messages
      .filter(
        (message) =>
          ["user", "assistant"].includes(message.role) &&
          typeof message.content === "string" &&
          message.content.trim(),
      )
      .map((message) => ({
        role: message.role,
        content: message.content,
      }));

    updateActiveConversation((item) => ({
      ...item,
      title: item.messages.length === 0 ? text.slice(0, 34) : item.title,
      messages: [
        ...item.messages,
        { id: crypto.randomUUID(), role: "user", content: text },
      ],
    }));

    const assistantId = crypto.randomUUID();
    try {
      updateActiveConversation((item) => ({
        ...item,
        messages: [
          ...item.messages,
          { id: assistantId, role: "assistant", content: "" },
        ],
      }));

      await streamChatMessage({
        message: text,
        model: activeConversation.model,
        history,
        onChunk: (chunk) => {
          updateActiveConversation((item) => ({
            ...item,
            messages: item.messages.map((message) =>
              message.id === assistantId
                ? { ...message, content: message.content + chunk }
                : message,
            ),
          }));
        },
      });
    } catch (requestError) {
      setError(requestError.message);
      updateActiveConversation((item) => ({
        ...item,
        messages: item.messages.filter(
          (message) => message.id !== assistantId || message.content,
        ),
      }));
    } finally {
      setLoading(false);
    }
  };

  const regenerateLastResponse = async () => {
    if (loading || !activeConversation) return;

    const messages = [...activeConversation.messages];
    if (messages.length < 2) return;

    const lastAssistantIndex = messages.length - 1;
    if (messages[lastAssistantIndex]?.role !== "assistant") return;

    const lastUser = [...messages]
      .slice(0, lastAssistantIndex)
      .reverse()
      .find((message) => message.role === "user");
    if (!lastUser) return;

    const retainedMessages = messages.slice(0, lastAssistantIndex);
    const history = retainedMessages
      .slice(0, -1)
      .filter((message) => typeof message.content === "string" && message.content.trim())
      .map((message) => ({
        role: message.role,
        content: message.content,
      }));

    updateActiveConversation((item) => ({
      ...item,
      messages: retainedMessages,
    }));

    setError("");
    setLoading(true);

    const assistantId = crypto.randomUUID();
    try {
      updateActiveConversation((item) => ({
        ...item,
        messages: [
          ...item.messages,
          { id: assistantId, role: "assistant", content: "" },
        ],
      }));

      await streamChatMessage({
        message: lastUser.content,
        model: activeConversation.model,
        history,
        onChunk: (chunk) => {
          updateActiveConversation((item) => ({
            ...item,
            messages: item.messages.map((message) =>
              message.id === assistantId
                ? { ...message, content: message.content + chunk }
                : message,
            ),
          }));
        },
      });
    } catch (requestError) {
      setError(requestError.message);
      updateActiveConversation((item) => ({
        ...item,
        messages: item.messages.filter(
          (message) => message.id !== assistantId || message.content,
        ),
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell" data-theme={theme}>
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        open={sidebarOpen}
        theme={theme}
        onThemeChange={setTheme}
        onNewChat={createConversation}
        onSelect={(id) => {
          setActiveId(id);
          setSidebarOpen(false);
        }}
        onDelete={deleteConversation}
        onClose={() => setSidebarOpen(false)}
      />
      {sidebarOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <ChatWindow
        conversation={activeConversation}
        onMenu={() => setSidebarOpen(true)}
        onSend={sendMessage}
        onRegenerate={regenerateLastResponse}
        loading={loading}
        error={error}
        onModelChange={(model) =>
          updateActiveConversation((item) => ({ ...item, model }))
        }
      />
    </div>
  );
}