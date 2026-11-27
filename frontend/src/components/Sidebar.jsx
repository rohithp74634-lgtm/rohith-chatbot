import ConversationItem from "./ConversationItem";
import ThemeToggle from "./ThemeToggle";

export default function Sidebar({
  conversations,
  activeId,
  open,
  theme,
  onThemeChange,
  onNewChat,
  onSelect,
  onDelete,
  onClose,
}) {
  return (
    <aside className={`sidebar ${open ? "sidebar--open" : ""}`}>
      <div className="sidebar-header">
        <div className="brand">
          <span className="brand-mark">R</span>
          <span>Rohith AI</span>
        </div>
        <button className="icon-button sidebar-close" onClick={onClose} aria-label="Close sidebar">
          ×
        </button>
      </div>

      <button className="new-chat-button" onClick={onNewChat}>
        <span>＋</span>
        New chat
      </button>

      <nav className="conversation-list" aria-label="Conversation history">
        {conversations.map((conversation) => (
          <ConversationItem
            key={conversation.id}
            conversation={conversation}
            active={conversation.id === activeId}
            onSelect={() => onSelect(conversation.id)}
            onDelete={() => onDelete(conversation.id)}
          />
        ))}
      </nav>

      <ThemeToggle theme={theme} onChange={onThemeChange} />
    </aside>
  );
}