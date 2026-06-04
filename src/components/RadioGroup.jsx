function RadioGroup({
  label,
  options,
  selectedValue,
  onChange,
  required = false,
}) {
  return (
    <div className="radio-group">
      <p className="radio-label">
        {label}
        {required && <span>*</span>}
      </p>

      <div className="radio-options">
        {options.map((option) => (
          <label key={option.value} className="radio-option">
            <input
              type="radio"
              value={option.value}
              checked={selectedValue === option.value}
              onChange={(e) => onChange(e.target.value)}
            />

            {option.label}
          </label>
        ))}
      </div>
    </div>
  );
}

export default RadioGroup;
