import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProposalHeader from "../components/ProposalHeader";
import CoverageValues from "../components/CoverageValues";
import ProgramCosts from "../components/ProgramCosts";
import CostSummary from "../components/CostSummary";
import BuildingsTable from "../components/BuildingsTable";
import ProposalFooter from "../components/ProposalFooter";
import API from "../services/api";
import "../styles/dashboard.css";

const Dashboard = () => {
  const [proposal, setProposal] = useState(null);
  const [buildings, setBuildings] = useState([]);
  const { id } = useParams();

  const fetchData = async () => {
    try {
      const res = await API.get("/proposals/dashboard/" + id);
      setProposal(res.data.proposal);
      setBuildings(res.data.buildings);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (!proposal) {
    return <p>Loading proposal data...</p>;
  }

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Insurance Dashboard</h1>
        <button
          className="download-pdf-btn"
          onClick={async () => {
            // capture the proposal area and download PDF
            const el = document.getElementById("proposal-root");
            if (!el) return;
            try {
              const { default: html2canvas } = await import("html2canvas");
              const jspdf = await import("jspdf");
              const { jsPDF } = jspdf;

              const canvas = await html2canvas(el, { scale: 2, useCORS: true });
              const imgData = canvas.toDataURL("image/png");
              const pdf = new jsPDF({ unit: "pt", format: "a4", orientation: "portrait" });

              const pageWidth = pdf.internal.pageSize.getWidth();
              const pageHeight = pdf.internal.pageSize.getHeight();

              // calculate image dimensions to fit within page while keeping aspect ratio
              const imgProps = { width: canvas.width, height: canvas.height };
              const ratio = Math.min(pageWidth / imgProps.width, pageHeight / imgProps.height);
              const imgWidth = imgProps.width * ratio;
              const imgHeight = imgProps.height * ratio;

              const x = (pageWidth - imgWidth) / 2;
              const y = 20;

              pdf.addImage(imgData, "PNG", x, y, imgWidth, imgHeight);
              pdf.save(`proposal-${proposal._id || id}.pdf`);
            } catch (err) {
              console.error("PDF export failed", err);
              alert("Failed to generate PDF. Make sure dependencies are installed.");
            }
          }}
        >
          Download PDF
        </button>
      </div>

      <div id="proposal-root">
        <ProposalHeader proposal={proposal} />
        <CoverageValues proposal={proposal} />
        <ProgramCosts proposal={proposal} />
        <CostSummary proposal={proposal} />
        <BuildingsTable buildings={buildings} />
        <ProposalFooter />
      </div>
    </div>
  );
};

export default Dashboard;
