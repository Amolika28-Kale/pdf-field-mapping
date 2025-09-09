import React, { useState } from "react";

const FieldForm = ({ onSubmit, initialData }) => {
  const [fieldData, setFieldData] = useState(
    initialData || {
      field_name: "",
      field_header: "",
      field_type: "CharField",
      required: false,
      max_length: 50,
    }
  );

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFieldData({
      ...fieldData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit && onSubmit(fieldData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "1rem" }}>
      <input
        type="text"
        name="field_name"
        placeholder="Field Name"
        value={fieldData.field_name}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="field_header"
        placeholder="Field Header"
        value={fieldData.field_header}
        onChange={handleChange}
        required
      />
      <select name="field_type" value={fieldData.field_type} onChange={handleChange}>
        <option value="CharField">CharField</option>
        <option value="DateField">DateField</option>
        <option value="NumberField">NumberField</option>
      </select>
      <input
        type="number"
        name="max_length"
        placeholder="Max Length"
        value={fieldData.max_length}
        onChange={handleChange}
      />
      <label>
        Required:
        <input
          type="checkbox"
          name="required"
          checked={fieldData.required}
          onChange={handleChange}
        />
      </label>
      <button type="submit">Save Field</button>
    </form>
  );
};

export default FieldForm;
