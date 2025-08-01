import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
const socket = io('http://localhost:5000');

const ChatBox = () => {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = () => {
    socket.emit("send-message", msg);
    setMsg("");
  };

  useEffect(() => {
    socket.on("receive-message", (message) => {
      setChat(prev => [...prev, message]);
    });
  }, []);

  return (
    <div>
      <h2>💬 Chat Box</h2>
      <input value={msg} onChange={e => setMsg(e.target.value)} />
      <button onClick={sendMessage}>Send</button>
      <div>
        {chat.map((c, i) => <p key={i}>{c}</p>)}
      </div>
    </div>
  );
};

export default ChatBox;