import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";

import ChatBox from "./components/ChatBox";
import InputBox from "./components/InputBox";
import Pinned from "./components/Pinned";

const socket = io("http://localhost:5000");

function App() {
  const [messages, setMessages] = useState([]);
  const [hiddenMsgs, setHiddenMsgs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/messages")
      .then(res => setMessages(res.data))
      .catch(err => console.log(err));

    socket.on("receiveMessage", (data) => {
      setMessages(prev => [...prev, data]);
    });

    socket.on("messageDeleted", (id) => {
      setMessages(prev =>
        prev.map(m => m._id === id ? { ...m, deleted: true } : m)
      );
    });

    socket.on("messagePinned", (id) => {
      setMessages(prev =>
        prev.map(m => m._id === id ? { ...m, pinned: true } : m)
      );
    });

  }, []);

  const deleteForMe = (id) => {
    setHiddenMsgs(prev => [...prev, id]);
  };

  return (
    <div className="container">
      <div className="header">💬 Chat App</div>

      <Pinned messages={messages} />

      <ChatBox
        messages={messages.filter(m =>
          !hiddenMsgs.includes(m._id) && !m.pinned
        )}
        deleteForMe={deleteForMe}
      />

      <InputBox />
    </div>
  );
}

export default App;