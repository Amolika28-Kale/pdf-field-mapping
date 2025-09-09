import React, { useState } from "react";
import { saveAnnotations } from "../services/annotationService";
import PdfViewer from "../components/pdf/PdfViewer";
import MappingTool from "../components/pdf/MappingTool";
import FieldForm from "../components/forms/FieldForm";

const MappingPage = () => {
  const [pdfFile, setPdfFile] = useState("/uploads/sample.pdf"); 
  const [pageSize, setPageSize] = useState({ width: 800, height: 1000 });
  const [annotations, setAnnotations] = useState([]);
  const [currentField, setCurrentField] = useState(null);

  // Add a new bounding box
  const handleAddBBox = (bbox) => {
    setCurrentField({ ...currentField, bbox });
  };

  // Save current field with bbox
  const handleFieldSubmit = (fieldData) => {
    if (!currentField?.bbox) {
      alert("Draw a rectangle first!");
      return;
    }
    setAnnotations([
      ...annotations,
      { ...fieldData, bbox: currentField.bbox, page: 1 },
    ]);
    setCurrentField(null);
  };

  // Save all annotations to backend
  const handleSave = async () => {
    if (annotations.length === 0) return alert("No annotations to save!");
    try {
      await saveAnnotations(annotations);
      alert("Annotations saved successfully!");
      setAnnotations([]);
    } catch (err) {
      console.error(err);
      alert("Failed to save annotations");
    }
  };

  return (
    <div style={{ display: "flex", gap: "2rem" }}>
      <div style={{ position: "relative" }}>
        <PdfViewer
          pdfUrl={pdfFile}
          pageNumber={1}
          onRender={(size) => setPageSize(size)}
        />
        <MappingTool
          width={pageSize.width}
          height={pageSize.height}
          onAddBBox={handleAddBBox}
        />
      </div>

      <div>
        <h2>Mapping Page</h2>
        <FieldForm onSubmit={handleFieldSubmit} />
        <button onClick={handleSave} style={{ marginTop: "1rem" }}>
          Save All Mappings
        </button>

        <div style={{ marginTop: "1rem" }}>
          <h4>Current Annotations:</h4>
          <pre>{JSON.stringify(annotations, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
};

export default MappingPage;
