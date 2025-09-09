const mongoose = require("mongoose");

const annotationSchema = new mongoose.Schema({
  process: Number,
  form_id: Number,
  field_id: Number,
  field_name: String,
  field_header: String,
  bbox: [Number], // [x1, y1, x2, y2]
  page: Number,
  scale: Number,
  field_type: String,
  metadata: Object,
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Annotation", annotationSchema);
