import React, { useEffect, useRef } from "react";

export default function MessageUI({ messages }) {
  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chat-body">
      {messages.map((msg, i) => (
        <div key={i} className={`message ${msg.sender}`}>
          <div className="bubble">{msg.text}</div>
        </div>
      ))}
      <div ref={bottomRef}></div>
    </div>
  );
}