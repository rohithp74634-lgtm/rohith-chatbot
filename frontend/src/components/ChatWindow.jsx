import ChatInput from "./ChatInput";
import MessageList from "./MessageList";
import ModelSelector from "./ModelSelector";
import WelcomeScreen from "./WelcomeScreen";
import LoadingIndicator from "./LoadingIndicator";

export default function ChatWindow({
  conversation,
  onMenu,
  onSend,
  onModelChange,
  loading,
  error,
  onRegenerate,
}) {
  const hasMessages = conversation?.messages?.length > 0;

  return (
    <main className="chat-window">
      <header className="chat-header">
        <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open sidebar">
          ☰
        </button>
        <div className="chat-title">
          <span className="status-dot" />
          <strong>Rohith AI</strong>
        </div>
        <ModelSelector
          value={conversation?.model ?? "gemini"}
          onChange={onModelChange}
        />
      </header>

      <section className="chat-content">
        {hasMessages ? (
          <MessageList
            messages={conversation.messages}
            loading={loading}
            error={error}
            onRegenerate={onRegenerate}
          />
        ) : (
          <WelcomeScreen onPrompt={onSend} />
        )}
      </section>

      <ChatInput onSend={onSend} loading={loading} />
    </main>
  );
}