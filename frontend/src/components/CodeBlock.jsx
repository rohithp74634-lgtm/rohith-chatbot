import { useState } from "react";

export default function CodeBlock({ children, className, ...props }) {
  const [copied, setCopied] = useState(false);
  const code = String(children).replace(/\n$/, "");
  const language = className?.replace("language-", "") || "code";
  const isInline = !className;

  if (isInline) {
    return <code className="inline-code" {...props}>{children}</code>;
  }

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="code-block">
      <div className="code-header">
        <span>{language}</span>
        <button onClick={copyCode}>{copied ? "Copied" : "Copy"}</button>
      </div>
      <pre>
        <code className={className} {...props}>{code}</code>
      </pre>
    </div>
  );
}