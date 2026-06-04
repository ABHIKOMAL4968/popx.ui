function Button({ title, bgColor, textColor, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        height: "46px",
        border: "none",
        borderRadius: "8px",
        background: bgColor,
        color: textColor,
        fontWeight: "600",
        fontSize: "16px",
        cursor: "pointer",
      }}
    >
      {title}
    </button>
  );
}

export default Button;
