import React, { useState } from "react";

function DiagramViewer({ image }) {
  const [zoom, setZoom] = useState(1);

  const zoomIn = () => setZoom(prev => prev + 0.2);
  const zoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.5));
  const resetZoom = () => setZoom(1);

  if (!image) return <div className="viewer">Upload a diagram to view</div>;

  return (
    <div className="viewer">
      <div className="controls">
        <button onClick={zoomIn}>Zoom In</button>
        <button onClick={zoomOut}>Zoom Out</button>
        <button onClick={resetZoom}>Reset</button>
      </div>
      <div className="image-container">
        <img
          src={image}
          alt="diagram"
          style={{ transform: `scale(${zoom})`, transition: "0.2s" }}
        />
      </div>
    </div>
  );
}

export default DiagramViewer;