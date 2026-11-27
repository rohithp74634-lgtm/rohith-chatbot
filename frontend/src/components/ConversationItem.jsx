export default function ConversationItem({
  conversation,
  active,
  onSelect,
  onDelete,
}) {
  return (
    <div className={`conversation-item ${active ? "conversation-item--active" : ""}`}>
      <button className="conversation-title" onClick={onSelect}>
        {conversation.title}
      </button>
      <button
        className="conversation-delete"
        onClick={onDelete}
        aria-label={`Delete ${conversation.title}`}
        title="Delete conversation"
      >
        ×
      </button>
    </div>
  );
}