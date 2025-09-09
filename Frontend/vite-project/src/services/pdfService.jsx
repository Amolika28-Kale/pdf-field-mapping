export async function uploadPdf(formData) {
  const res = await fetch("http://localhost:5000/api/pdf/upload", {
    method: "POST",
    body: formData
  });
  return res.json();
}
