import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";
import rehypeHighlight from "rehype-highlight";
import CodeBlock from "./CodeBlock";

export default function MessageBubble({ message, onRegenerate }) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  const copyResponse = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <article className={`message-row ${isUser ? "message-row--user" : "message-row--assistant"}`}>
      {!isUser && <div className="message-avatar">R</div>}
      <div className="message-content">
        {isUser ? (
          <div className="user-message">{message.content}</div>
        ) : (
          <div className="assistant-message">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeSanitize, rehypeHighlight]}
              components={{
                code: ({ className, children, ...props }) => (
                  <CodeBlock className={className} {...props}>
                    {children}
                  </CodeBlock>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        )}
        {!isUser && message.content && (
          <div className="message-actions">
            <button onClick={copyResponse} aria-label="Copy response">
              {copied ? "Copied" : "Copy"}
            </button>
            {onRegenerate && (
              <button onClick={onRegenerate} aria-label="Regenerate response">
                Regenerate
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}