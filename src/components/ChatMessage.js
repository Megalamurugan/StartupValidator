import React from "react";

function ChatMessage({ sender, text }) {
  const isUser = sender === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-xs p-3 rounded-xl ${isUser ? "bg-indigo-600 text-white" : "bg-gray-700 text-gray-100"}`}>
        {text}
      </div>
    </div>
  );
}

export default ChatMessage;
