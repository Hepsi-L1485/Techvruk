import React, { useState } from "react";

function UploadBox({ onUpload }) {

  const [dragActive, setDragActive] = useState(false);

  const handleFile = (file) => {
    if (file) {
      const imageURL = URL.createObjectURL(file);
      onUpload(imageURL, file.name);
    }
  };

  const handleChange = (e) => {
    const file = e.target.files[0];
    handleFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);

    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  return (
    <div
      className={`upload-box ${dragActive ? "drag-active" : ""}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >

      <p>Drag & Drop Diagram Here</p>
      <p>or</p>

      <label className="upload-btn">
        Choose File
        <input
          type="file"
          accept="image/png, image/jpeg"
          onChange={handleChange}
        />
      </label>

    </div>
  );
}

export default UploadBox;