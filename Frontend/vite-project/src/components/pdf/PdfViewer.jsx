import { Document, Page } from "react-pdf";

export default function PdfViewer({ file, onDraw }) {
  return (
    <Document file={file}>
      <Page pageNumber={1} onClick={(e) => onDraw(e)} />
    </Document>
  );
}
