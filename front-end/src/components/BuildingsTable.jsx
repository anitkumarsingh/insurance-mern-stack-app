const BuildingsTable = ({ buildings }) => {
  return (
    <div className="buildings-box proposal-box">
      <table>
        <thead>
          <tr>
            <th>Building Name/#</th>
            <th>Add Date</th>
            <th>Building Value</th>
            <th>Contents</th>
            <th>Business Income</th>
            <th>TIV</th>
            <th>Pro-rata Total</th>
          </tr>
        </thead>
        <tbody>
          {buildings?.map((b) => (
            <tr key={b._id}>
              <td>{b.buildingName}</td>
              <td>{b.addDate}</td>
              <td style={{ textAlign: "right" }}>{b.buildingValue}</td>
              <td style={{ textAlign: "right" }}>{b.contents}</td>
              <td style={{ textAlign: "right" }}>{b.businessIncome}</td>
              <td style={{ textAlign: "right" }}>{b.tiv}</td>
              <td style={{ textAlign: "right" }}>{b.proRataTotal}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BuildingsTable;
