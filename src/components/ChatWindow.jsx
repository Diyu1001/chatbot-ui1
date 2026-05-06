import React, { useState } from "react";
import MessageUI from "./MessageUI"
import InteractionUI from "./InteractionUI";
import "./chatbot.css";

export default function ChatWindow() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);

  const handleSend = (text) => {
    setMessages([...messages, { text, sender: "user" }]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: "Thanks for your message!", sender: "bot" }
      ]);
    }, 800);
  };

  return (
    <div>
      {!open && (
      <div className="welcome-container">
      <div className="welcome-box">
      <h2>This is a chatbot</h2>
      <p>Please click 💬 to start chatting</p>
    </div>
    </div>
     )}
      <button className="chat-btn" onClick={() => setOpen(!open)}>
        💬
      </button>

      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <span>ChatBot</span>
            <button onClick={() => setOpen(false)}>X</button>
          </div>
            <MessageUI messages={messages} />
            <InteractionUI onSend={handleSend} />
        </div>
      )}
    </div>
  );
}