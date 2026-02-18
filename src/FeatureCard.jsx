const FeatureCard = ({ title, description, icon }) => {
  return (
    <div>
      <table width="100%" border="0" cellPadding="10">
        <tbody>
          <tr>
            <td align="center">
              <div style={{fontSize: '48px'}}>{icon}</div>
              <h3>{title}</h3>
              <p>{description}</p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};