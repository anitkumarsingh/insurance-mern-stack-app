import formatCurrency from "../utils/formatCurrency";

const ProgramCosts = ({ proposal }) => {
  const fmt = (val) => (val || val === 0 ? formatCurrency(val) : "-");

  return (
    <div className="proposal-box" style={{ marginTop: 10 }}>
      <div className="proposal-title" style={{ marginBottom: 8 }}>PROPERTY / LIABILITY PROGRAMS</div>

      <table className="proposal-table">
        <thead>
          <tr>
            <th>CONTENTS</th>
            <th>VALUE</th>
            <th style={{ textAlign: "right" }}>Estimated Annual Cost</th>
            <th style={{ textAlign: "right" }}>Estimated Pro Rated Cost</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>PROPERTY PROGRAM</td>
            <td></td>
            <td style={{ textAlign: "right" }}>{fmt(proposal.propertyProgramAnnual)}</td>
            <td style={{ textAlign: "right" }}>{fmt(proposal.propertyProgramProrated)}</td>
          </tr>

          <tr>
            <td>EARTH MOVEMENT (Included Above)</td>
            <td></td>
            <td style={{ textAlign: "right" }}>{fmt(proposal.earthMovementAnnual)}</td>
            <td style={{ textAlign: "right" }}>{fmt(proposal.earthMovementProrated)}</td>
          </tr>

          <tr>
            <td>Aggregate fund (Only Charged at Renewal)</td>
            <td></td>
            <td style={{ textAlign: "right" }}>{fmt(proposal.aggregateFundAnnual)}</td>
            <td style={{ textAlign: "right" }}>{fmt(proposal.aggregateFundProrated)}</td>
          </tr>

          <tr>
            <td>LIABILITY PROGRAM</td>
            <td></td>
            <td style={{ textAlign: "right" }}>{fmt(proposal.liabilityProgramAnnual)}</td>
            <td style={{ textAlign: "right" }}>{fmt(proposal.liabilityProgramProrated)}</td>
          </tr>

          <tr>
            <td>GL Primary</td>
            <td></td>
            <td style={{ textAlign: "right" }}>{fmt(proposal.glPrimaryAnnual)}</td>
            <td style={{ textAlign: "right" }}>{fmt(proposal.glPrimaryProrated)}</td>
          </tr>

          <tr>
            <td>Umbrella & Excess (Only Charged at Renewal)</td>
            <td></td>
            <td style={{ textAlign: "right" }}>{fmt(proposal.umbrellaAnnual)}</td>
            <td style={{ textAlign: "right" }}>{fmt(proposal.umbrellaProrated)}</td>
          </tr>

          <tr>
            <td>ENVIRONMENTAL</td>
            <td></td>
            <td style={{ textAlign: "right" }}>{fmt(proposal.environmentalAnnual)}</td>
            <td style={{ textAlign: "right" }}>{fmt(proposal.environmentalProrated)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ProgramCosts;
