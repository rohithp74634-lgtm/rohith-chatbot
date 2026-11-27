import React from "react";
import ReactDOM from "react-dom/client";
import ChatPage from "./pages/ChatPage";
import "./styles/variables.css";
import "./styles/layout.css";
import "./styles/components.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ChatPage />
  </React.StrictMode>,
);
