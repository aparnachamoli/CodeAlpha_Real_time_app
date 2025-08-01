import React, { useEffect, useRef } from 'react';

const Whiteboard = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let drawing = false;

    canvas.addEventListener("mousedown", () => drawing = true);
    canvas.addEventListener("mouseup", () => drawing = false);
    canvas.addEventListener("mousemove", (e) => {
      if (!drawing) return;
      ctx.lineTo(e.offsetX, e.offsetY);
      ctx.stroke();
    });
  }, []);

  return (
    <div>
      <h2>📝 Whiteboard</h2>
      <canvas ref={canvasRef} width={300} height={200} style={{ border: "1px solid black" }} />
    </div>
  );
};

export default Whiteboard;