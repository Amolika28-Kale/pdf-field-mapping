import axios from "axios";

// Save multiple annotations
export const saveAnnotations = async (annotations) => {
  const payload = annotations.map((a) => ({
    process: 49,
    form_id: 20,
    field_id: Math.floor(Math.random() * 1000),
    field_name: a.field_name,
    field_header: a.field_header,
    bbox: [a.bbox.x, a.bbox.y, a.bbox.x + a.bbox.width, a.bbox.y + a.bbox.height],
    page: a.page,
    scale: 1,
    field_type: a.field_type,
    metadata: {
      required: a.required,
      max_length: a.max_length || 50,
    },
  }));

  return axios.post("/api/pdf-annotation-mappings/bulk/", payload);
};

// Fetch annotations
export const fetchAnnotations = async ({ process_id, form_id }) => {
  const res = await axios.post("/app_admin/api/fetch-create-table/", {
    process_id,
    form_id,
  });
  return res.data;
};
