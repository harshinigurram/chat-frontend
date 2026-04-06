import Message from "./Message";

function ChatBox({ messages, deleteForMe }) {
  return (
    <div className="chat-box">
      {messages.map((m, index) => (
        <Message
          key={m._id}
          msg={m}
          alignRight={index % 2 === 0}
          deleteForMe={deleteForMe}
        />
      ))}
    </div>
  );
}

export default ChatBox;