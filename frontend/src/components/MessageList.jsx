import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

export default function MessageList({ messages, loading, error, onRegenerate }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="message-list">
      {messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message}
          onRegenerate={
            message.role === "assistant" &&
            message.id === messages[messages.length - 1]?.id
              ? onRegenerate
              : undefined
          }
        />
      ))}
      {loading && (
        <div className="loading-row">
          <div className="message-avatar">R</div>
          <div className="loading-indicator" aria-label="Generating response">
            <span />
            <span />
            <span />
          </div>
        </div>
      )}
      {error && (
        <div className="chat-error" role="alert">
          {error}
        </div>
      )}
      <div ref={endRef} />
    </div>
  );
}