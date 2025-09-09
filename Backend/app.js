const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const pdfRoutes = require("./routes/pdfRoutes");
const annotationRoutes = require("./routes/annotationRoutes");

const app = express();
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));

mongoose.connect("mongodb://localhost:27017/pdf_mapping", {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

app.use("/api/pdf", pdfRoutes);
app.use("/api/pdf-annotation-mappings", annotationRoutes);

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
