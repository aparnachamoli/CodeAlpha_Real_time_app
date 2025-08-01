import React from 'react';
import VideoChat from './components/VideoChat';
import ChatBox from './components/ChatBox';
import Whiteboard from './components/Whiteboard';

function App() {
  return (
    <div>
      <h1>🟢 Real-Time Communication App</h1>
      <VideoChat />
      <ChatBox />
      <Whiteboard />
    </div>
  );
}

export default App;