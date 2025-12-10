import React, { useState } from "react";
import ChatMessage from "./ChatMessage";

function Chatbot() {
  const [messages, setMessages] = useState([
    { id: 1, sender: "ai", text: "Hi! I am your AI assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);

  const sendMessage = async () => {
    if (!input) return;

    const userMessage = { id: messages.length + 1, sender: "user", text: input };
    setMessages([...messages, userMessage]);
    setInput("");

    const aiMessage = {
      id: messages.length + 2,
      sender: "ai",
      text: `You asked: "${input}". Currently, this is a mock AI response.`,
    };

    setTimeout(() => setMessages(prev => [...prev, aiMessage]), 1000);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 right-5 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 z-50"
      >
        Chat
      </button>

      {open && (
        <div className="fixed bottom-20 right-5 w-80 h-96 bg-gray-800 shadow-2xl rounded-xl flex flex-col z-50">
          <div className="bg-indigo-600 text-white p-3 rounded-t-xl font-bold">AI Assistant</div>

          <div className="flex-grow p-3 overflow-y-auto space-y-2">
            {messages.map(msg => (
              <ChatMessage key={msg.id} sender={msg.sender} text={msg.text} />
            ))}
          </div>

          <div className="p-3 border-t border-gray-700 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-grow p-2 border border-gray-600 rounded-xl bg-gray-900 text-gray-200 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
            <button
              onClick={sendMessage}
              className="bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;
