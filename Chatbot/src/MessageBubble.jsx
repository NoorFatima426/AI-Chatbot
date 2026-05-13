import "./Message.css";

function MessageBubble({ msg ,deleteMsg }) {
  return (
    
   <div className={msg.sender === "bot" ? "bot" : "user"}>
  {msg.msg}

  <div className="msg-time">
    {msg.timestamp}
  </div>

  <button
    className="delete-btn"
    onClick={() => deleteMsg(msg.id)}
  >
    🗑
  </button>
</div>
  );
}

export default MessageBubble;