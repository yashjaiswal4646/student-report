function ProgressBar({ label, value }) {
  return (
    <div className="skill">
      <span>{label} ({value}/9)</span>
      <div className="bar">
        <div className="fill" style={{ width: `${(value / 9) * 100}%` }}></div>
      </div>
    </div>
  );
}

export default ProgressBar;
