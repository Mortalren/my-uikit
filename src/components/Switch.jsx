export const Switch = ({ label, ...props }) => (
  <label className="switch-label">
    <input type="checkbox" role="switch" className="switch-input" {...props} />
    <span className="switch-slider" />
    {label && <span>{label}</span>}
  </label>
);