import { useEffect, useRef, useState } from "react";

export default function ChatInput({ onSend, loading }) {
  const [value, setValue] = useState("");
  const textareaRef = useRef(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 180)}px`;
  }, [value]);

  const submit = (event) => {
    event?.preventDefault();
    const text = value.trim();
    if (!text || loading) return;
    onSend(text);
    setValue("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  };

  return (
    <div className="input-area">
      <form className="chat-input" onSubmit={submit}>
        <textarea
          ref={textareaRef}
          value={value}
          rows={1}
          maxLength={20000}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message Rohith AI..."
          aria-label="Chat message"
        />
        <button
          className="send-button"
          type="submit"
          disabled={!value.trim() || loading}
          aria-label="Send message"
        >
          ↑
        </button>
      </form>
      <div className="input-note">AI can make mistakes. Review important answers.</div>
    </div>
  );
}