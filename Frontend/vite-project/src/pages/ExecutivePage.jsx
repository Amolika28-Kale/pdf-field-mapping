import React, { useEffect, useState } from "react";
import PdfViewer from "../components/pdf/PdfViewer.jsx";
import AnnotationHighlight from "../components/pdf/AnnotationHighlight.jsx";
import { fetchAnnotations } from "../services/annotationService.jsx";

const ExecutivePage = () => {
  const [pdfFile, setPdfFile] = useState("/uploads/sample.pdf"); 
  const [pageSize, setPageSize] = useState({ width: 800, height: 1000 });
  const [annotations, setAnnotations] = useState([]);

  useEffect(() => {
    const loadAnnotations = async () => {
      try {
        const data = await fetchAnnotations({ process_id: 49, form_id: 20 });
        setAnnotations(
          data.map((a) => ({
            x1: a.annotation.bbox.x1 * pageSize.width,
            y1: a.annotation.bbox.y1 * pageSize.height,
            x2: a.annotation.bbox.x2 * pageSize.width,
            y2: a.annotation.bbox.y2 * pageSize.height,
          }))
        );
      } catch (err) {
        console.error(err);
      }
    };
    loadAnnotations();
  }, [pageSize]);

  return (
    <div style={{ position: "relative" }}>
      <PdfViewer
        pdfUrl={pdfFile}
        pageNumber={1}
        onRender={(size) => setPageSize(size)}
      />
      <AnnotationHighlight width={pageSize.width} height={pageSize.height} bboxList={annotations} />
    </div>
  );
};

export default ExecutivePage;
