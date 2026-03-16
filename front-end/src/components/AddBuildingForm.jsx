import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const AddBuildingForm = ({ proposalId, refresh }) => {
  const [form, setForm] = useState({
    buildingName: "",
    buildingValue: "",
    contents: "",
    businessIncome: "",
    addDate: new Date().toISOString().split("T")[0]
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/buildings", {
      ...form,
      proposalId,
    });
    if (typeof refresh === "function") refresh();
    navigate(`/dashboard/${proposalId}`);
  };

  return (
    <div className="proposal-box" style={{ marginTop: 12 }}>
      <h3 style={{ marginBottom: 8 }}>Add Building</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label className="form-label">Building Name</label>
          <input className="form-input" name="buildingName" placeholder="Building Name" value={form.buildingName} onChange={handleChange} />
        </div>

        <div className="form-field">
          <label className="form-label">Building Value</label>
          <input className="form-input" name="buildingValue" placeholder="Building Value" value={form.buildingValue} onChange={handleChange} />
        </div>

        <div className="form-field">
          <label className="form-label">Contents</label>
          <input className="form-input" name="contents" placeholder="Contents" value={form.contents} onChange={handleChange} />
        </div>

        <div className="form-field">
          <label className="form-label">Business Income</label>
          <input className="form-input" name="businessIncome" placeholder="Business Income" value={form.businessIncome} onChange={handleChange} />
        </div>

        <button type="submit" className="btn primary">Add Building</button>
      </form>
    </div>
  );
};

export default AddBuildingForm;
