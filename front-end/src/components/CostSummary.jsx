const CostSummary = ({ proposal }) => {
  return (
    <div style={{ marginTop: 10 }}>
      <table className="proposal-table">
        <tbody>
          <tr className="totals-row">
            <td>TOTAL</td>
            <td />
            <td style={{ textAlign: "right" }}>${proposal.totalAnnualCost || "0.00"}</td>
            <td style={{ textAlign: "right" }}>${proposal.totalProratedCost || "0.00"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default CostSummary;
