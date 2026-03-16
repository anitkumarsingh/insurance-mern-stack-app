import { useState } from "react";
import API from "../services/api";
import AddBuildingForm from "../components/AddBuildingForm";
import ToastNotification from "../components/Toast";

const CreateProposal = () => {
  const [isProposalCreated, setIsProposalCreated] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [proposalId, setProposalId] = useState(null);
  const date = new Date();

  // Initialize form state
  const [form, setForm] = useState({
    portfolioName: "",
    coverageStart: date.toISOString().split("T")[0],
    coverageEnd: "",
    effectiveDate: date.toISOString().split("T")[0],
    address: "",
    city: "",
    state: "",
    zip: "",
    catLoadCategory: "",
    glExposureSqft: "",
    glExposureUnits: "",
    buildingValue: "",
    contents: "",
    businessIncome: "",
    propertyProgramAnnual: "",
    propertyProgramProrated: "",
    liabilityProgramAnnual: "",
    liabilityProgramProrated: "",
    environmentalAnnual: "",
    environmentalProrated: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Include userId from login
      const userId = localStorage.getItem("userId");
      const res = await API.post("/proposals", { ...form, userId });
      if (res?.data?._id) {
        setIsProposalCreated(true);
        setProposalId(res.data._id);
      }
    } catch (err) {
      console.error(err);
      alert("Error creating proposal");
    }
  };

  return (
    <div className="container">
      {isProposalCreated ? (
        <>
          <ToastNotification 
            message="Proposal created successfully! Now you can add buildings." 
            show={showToast} 
            setShow={setShowToast} />
          <AddBuildingForm proposalId={proposalId} />
        </>
      ) : (
        <div style={{padding:'10px'}}>
          <h2>Create Proposal</h2>
          <form onSubmit={handleSubmit}>
            {Object.keys(form).map((key) => (
              <div key={key} className="form-field">
                <label className="form-label">{key}</label>
                <input
                  className="form-input"
                  type="text"
                  name={key}
                  value={form[key]}
                  onChange={handleChange}
                />
              </div>
            ))}

            <button type="submit" className="btn primary">Submit Proposal</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default CreateProposal;
