const ProposalHeader = ({ proposal }) => {
  const formatDate = (d) => {
    if (!d) return "";
    const date = new Date(d);
    if (isNaN(date)) return d;
    const m = date.getMonth() + 1;
    const day = date.getDate();
    const y = date.getFullYear();
    return `${m}/${day}/${y}`;
  };
  return (
    <div className="proposal-box">
      <div className="proposal-band">Insurance Proposal Addendum</div>

      <div className="proposal-header-row">
        <div className="proposal-left">
          <div className="proposal-title">Location / Portfolio Name</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{proposal.portfolioName}</div>
          <div style={{ marginTop: 6 }}>
            <strong>Proposed Effective Date:</strong> {formatDate(proposal.effectiveDate || proposal.coverageStart)}
          </div>
        </div>

        <div className="proposal-right" style={{ textAlign: "right" }}>
          <div className="proposal-title">Coverage Term</div>
          <div>{formatDate(proposal.coverageStart)} — {formatDate(proposal.coverageEnd)}</div>
          <div style={{ marginTop: 6 }}>
            <strong>CAT Load Category:</strong> {proposal.catLoadCategory}
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid #e6e9ec", paddingTop: 8, marginTop: 6 }}>
        <div className="proposal-header-row">
          <div className="proposal-left">
            <div className="proposal-title">Address</div>
            <div>{proposal.address}</div>
          </div>
          <div className="proposal-right" style={{ width: 200, textAlign: "left" }}>
            <div className="proposal-title">City - State</div>
            <div>{proposal.city} - {proposal.state}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProposalHeader;
