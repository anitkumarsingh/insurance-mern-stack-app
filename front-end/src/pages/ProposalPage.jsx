import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

const ProposalPage = () => {
  const navigate = useNavigate();
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  // Get userId from localStorage (saved after login)
  console.log("Login from context:", user);
  const userId = localStorage.getItem("userId") || (user ? user.id : null);

  useEffect(() => {
    const fetchProposals = async () => {
      try {
        setLoading(true);
        // Fetch proposals for the user
        const res = await API.get(`/proposals/user/${userId}`);
        setProposals(res.data);
      } catch (err) {
        console.error(err);
        alert("Error fetching proposals");
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchProposals();
    } else {
      navigate("/login"); // redirect if not logged in
    }
  }, [userId, navigate]);

  const handleClick = (proposalId) => {
    // Navigate to Dashboard page for this proposal
    navigate(`/dashboard/${proposalId}`);
  };

  if (loading) return <p>Loading proposals...</p>;

  if (proposals.length === 0)
    return (
      <div className="container">
        <p style={{padding:'10px'}}>No proposals found. Please create one.{navigate('/create-proposal')}</p>
      </div>
    );

  return (
    <div className="container">
      <h2>Your Proposals</h2>
      <table className="proposal-table" style={{ marginTop: 12 }}>
        <thead>
          <tr>
            <th>Portfolio Name</th>
            <th>Building Value</th>
            <th>Contents</th>
            <th>Business Income</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {proposals.map((p) => (
            <tr key={p._id}>
              <td>{p.portfolioName}</td>
              <td style={{ textAlign: "right" }}>{p.buildingValue}</td>
              <td style={{ textAlign: "right" }}>{p.contents}</td>
              <td style={{ textAlign: "right" }}>{p.businessIncome}</td>
              <td style={{ textAlign: "right" }}>
                <button
                  className="btn secondary"
                  onClick={() => handleClick(p._id)}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProposalPage;
