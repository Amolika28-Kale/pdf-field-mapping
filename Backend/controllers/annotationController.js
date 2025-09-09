const Annotation = require("../models/Annotation");

exports.saveAnnotations = async (req, res) => {
  try {
    const saved = await Annotation.insertMany(req.body); // bulk insert
    res.json({ success: true, data: saved });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.fetchAnnotations = async (req, res) => {
  try {
    const { process_id, form_id } = req.body;
    const annotations = await Annotation.find({ process: process_id, form_id });
    res.json(annotations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
