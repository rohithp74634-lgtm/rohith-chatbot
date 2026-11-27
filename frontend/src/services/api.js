const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8000").replace(
  /\/$/,
  "",
);

export async function sendChatMessage({ message, model, history }) {
  const response = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message, model, history }),
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const detail =
      typeof data?.detail === "string"
        ? data?.detail
        : "The server could not complete the request.";
    throw new Error(detail);
  }

  return data;
}

export async function streamChatMessage({
  message,
  model,
  history,
  onChunk,
}) {
  const response = await fetch(`${API_URL}/api/chat/stream`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message, model, history }),
  });

  if (!response.ok) {
    let detail = "The server could not complete the request.";
    try {
      const data = await response.json();
      if (typeof data?.detail === "string") {
        detail = data.detail;
      } else if (Array.isArray(data?.detail)) {
        detail = data.detail
          .map((issue) => {
            const location = Array.isArray(issue.loc)
              ? issue.loc.filter((part) => part !== "body").join(".")
              : "";
            return location ? `${location}: ${issue.msg}` : issue.msg;
          })
          .join("; ");
      }
    } catch {
      // The plain-text stream returned no JSON error.
    }
    throw new Error(detail);
  }

  if (!response.body) {
    return sendChatMessage({ message, model, history }).then((data) =>
      onChunk(data.message),
    );
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    onChunk(decoder.decode(value, { stream: true }));
  }
}