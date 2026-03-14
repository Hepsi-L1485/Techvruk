import React, { useEffect, useState } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";
import { getComponents } from "../services/api";

function Dashboard() {

  const [image, setImage] = useState(null);
  const [fileName, setFileName] = useState("");
  const [components, setComponents] = useState([]);
  const [selectedComponent, setSelectedComponent] = useState(null);

  useEffect(() => {
    getComponents().then((data) => setComponents(data));
  }, []);

  const handleUpload = (imageURL, name) => {
    setImage(imageURL);
    setFileName(name);
  };

  return (
    <div className="dashboard">

      <h2><u>Diagram Dashboard</u></h2>

      {/* Upload Container */}
      <div className="upload-container">

        <h3>Upload Diagram</h3>

        <UploadBox onUpload={handleUpload} />

        {fileName && <p className="file-name">Uploaded File: {fileName}</p>}

        {image && (
          <div className="preview-box">
            <img src={image} alt="preview" />
          </div>
        )}

      </div>

      {/* Bottom Layout */}
      <div className="layout">

        {/* Viewer Container */}
        <div className="viewer-container">
          <DiagramViewer image={image} />
        </div>

        {/* Components Container */}
        <div className="components-container">
          <ComponentList
            components={components}
            selected={selectedComponent}
            onSelect={setSelectedComponent}
          />
        </div>

      </div>

    </div>
  );
}

export default Dashboard;