function InputField({ label, placeholder, value, onChange, required }) {
  return (
    <div className="input-wrapper">
      <label>
        {label}
        {required && <span>*</span>}
      </label>

      <input placeholder={placeholder} value={value} onChange={onChange} />
    </div>
  );
}

export default InputField;
