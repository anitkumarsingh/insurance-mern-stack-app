import formatCurrency from "../utils/formatCurrency";

const CoverageValues = ({ proposal }) => {
  return (
    <div className="proposal-box" style={{ marginTop: 10 }}>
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
            <td>BUILDING VALUE</td>
            <td>{formatCurrency(proposal.buildingValue)}</td>
            <td />
            <td />
          </tr>

          <tr>
            <td>CONTENTS</td>
            <td>{formatCurrency(proposal.contents)}</td>
            <td />
            <td />
          </tr>

          <tr>
            <td>BUSINESS INCOME</td>
            <td>{formatCurrency(proposal.businessIncome)}</td>
            <td />
            <td />
          </tr>

          <tr>
            <td>TOTAL INSURED VALUES</td>
            <td>{formatCurrency(proposal.totalInsuredValue)}</td>
            <td />
            <td />
          </tr>

          <tr>
            <td>GL EXPOSURE (GROSS SQ FT)</td>
            <td>{proposal.glExposureSqft || ""}</td>
            <td />
            <td />
          </tr>

          <tr>
            <td>GL EXPOSURE (# MULTIFAMILY or MANUFACTURED HOMES)</td>
            <td>{proposal.glExposureUnits || ""}</td>
            <td />
            <td />
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default CoverageValues;
