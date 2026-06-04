import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <div
        style={{
          position: "absolute",
          bottom: "40px",
          width: "100%",
          padding: "0 20px",
        }}
      >
        <h1>Welcome to PopX</h1>

        <p
          style={{
            marginTop: "10px",
            color: "#777",
            lineHeight: "26px",
          }}
        >
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <div style={{ marginTop: "30px" }}>
          <Button
            title="Create Account"
            bgColor="#6C25FF"
            textColor="#fff"
            onClick={() => navigate("/register")}
          />
        </div>

        <div style={{ marginTop: "12px" }}>
          <Button
            title="Already Registered? Login"
            bgColor="#cebafb"
            textColor="#111"
            onClick={() => navigate("/login")}
          />
        </div>
      </div>
    </div>
  );
}

export default Welcome;
