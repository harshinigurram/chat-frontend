import axios from "axios";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function Message({ msg, alignRight, deleteForMe }) {

  const deleteForEveryone = async () => {
    await axios.put(`http://localhost:5000/delete/${msg._id}`);
    socket.emit("deleteMessage", msg._id);
  };

  const pinMessage = async () => {
    await axios.put(`http://localhost:5000/pin/${msg._id}`);
    socket.emit("pinMessage", msg._id);
  };

  return (
    <div className={`message-row ${alignRight ? "right" : "left"}`}>
      <div className={`bubble ${alignRight ? "sent" : "received"}`}>

        <div>
          {msg.deleted ? "❌ Message Deleted" : msg.content}
        </div>

        <div className="time">
          {new Date(msg.timestamp).toLocaleTimeString()}
        </div>

        <div className="actions">
          <button className="delete" onClick={() => deleteForMe(msg._id)}>Me</button>
          <button className="delete" onClick={deleteForEveryone}>All</button>
          <button className="pin" onClick={pinMessage}>📌</button>
        </div>

      </div>
    </div>
  );
}

export default Message;