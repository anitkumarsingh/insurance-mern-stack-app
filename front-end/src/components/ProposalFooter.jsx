const ProposalFooter = () => {
  return (
    <div style={{ marginTop: 16 }}>
      <div className="proposal-box">
        <div className="proposal-title">Binding Checklist</div>
        <div className="binding-list" style={{ marginTop: 8 }}>
          <p>You have received a quote from the Red Tail Master Insurance Program and wish to bind coverage please make sure the following items are completed:</p>
          <ul>
            <li>Review quote so that it is accurate to the dates and coverages needed.</li>
            <li>Submit currently valued 5-year loss runs. If building was constructed less than 5 years ago then loss runs for the period of time since construction was completed is acceptable.</li>
            <li>Flood - Does this location need a National Flood Insurance Program (NFIP) policy? NFIP policies are separate from the Program and require additional information and forms be completed.</li>
          </ul>
        </div>

        <div className="important-note">
          <strong>IMPORTANT:</strong> This is a summary only. It does not include all of the terms, coverage, exclusions, limitations and conditions in the actual insurance contract. Please refer to the actual insurance contract(s) for a review of all terms, including insuring agreements, exclusions, and conditions precedent. The terms of the actual insurance contract itself control and not the summaries in this quote. This quote is subject to acceptable 5-year gross loss history or affidavit of no known property and/or casualty losses.
        </div>
      </div>
    </div>
  );
};

export default ProposalFooter;
