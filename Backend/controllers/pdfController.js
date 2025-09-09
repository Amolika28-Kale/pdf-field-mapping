const PdfFile = require("../models/PdfFile");

exports.uploadPdf = async (req, res) => {
  try {
    const newPdf = new PdfFile({
      process_id: req.body.process_id,
      file_name: req.file.filename,
      file_url: `/uploads/${req.file.filename}`
    });
    await newPdf.save();
    res.json({ success: true, pdf_id: newPdf._id, process_id: newPdf.process_id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
