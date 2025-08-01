import React, { useRef, useEffect } from 'react';

const VideoChat = () => {
  const videoRef = useRef();

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then(stream => {
        videoRef.current.srcObject = stream;
      });
  }, []);

  return (
    <div>
      <h2>📹 Video Chat</h2>
      <video ref={videoRef} autoPlay muted width="300" />
    </div>
  );
};

export default VideoChat;