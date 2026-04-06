import { useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function InputBox() {
  const [msg, setMsg] = useState("");

  const sendMessage = async () => {
    if (!msg.trim()) {
      alert("Message cannot be empty");
      return;
    }

    const res = await axios.post("http://localhost:5000/send", {
      content: msg
    });

    socket.emit("sendMessage", res.data);
    setMsg("");
  };

  return (
    <div className="input-area">
      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        placeholder="Type a message..."
      />
      <button onClick={sendMessage}>➤</button>
    </div>
  );
}

export default InputBox;