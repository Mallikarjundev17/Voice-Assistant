import { useEffect, useRef } from "react";
import { FaRobot, FaUserCircle } from "react-icons/fa";
import "./ChatBx.css";

function ChatBx({ messages = [] }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="chat-container">
      {messages.map((msg, index) => (
        <div key={index}>

          {/* User Message */}
          <div className="message user">
            <div className="avatar user-avatar">
              <FaUserCircle />
            </div>

            <div className="bubble user-bubble">
              {msg.question}
            </div>
          </div>

          {/* AI Message */}
          <div className="message bot">
            <div className="avatar bot-avatar">
              <FaRobot />
            </div>

            <div className="bubble bot-bubble">
              {msg.answer}
            </div>
          </div>

        </div>
      ))}

      <div ref={bottomRef}></div>
    </div>
  );
}

export default ChatBx;