import MessageBubble from "./MessageBubble";

function MessageList({ msgs, isTyping, endRef , errorMsg ,  deleteMsg }) {
  return (
    <div className="msg-div">
      {msgs.map((msg) => (
        <MessageBubble key={msg.id} msg={msg} deleteMsg={deleteMsg} />
      ))}

      {isTyping && <div className="bot">...</div>}
      {errorMsg && <div className="bot">{errorMsg}</div>}

      <div ref={endRef}></div>
    </div>
  );
}
export default MessageList;
