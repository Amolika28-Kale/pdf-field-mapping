const mongoose = require("mongoose");

const pdfFileSchema = new mongoose.Schema({
  process_id: { type: Number, required: true },
  file_name: String,
  file_url: String,
  uploaded_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("PdfFile", pdfFileSchema);
