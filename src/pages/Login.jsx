import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";
import "../styles/form.css";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <div style={{ padding: "30px 20px" }}>
        <h1>
          Signin to your
          <br />
          PopX account
        </h1>

        <p
          style={{
            color: "#777",
            marginTop: "20px",
            lineHeight: "26px",
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <div style={{ marginTop: "30px" }}>
          <InputField label="Email Address" placeholder="Enter email address" />

          <InputField label="Password" placeholder="Enter password" />

          <Button
            title="Login"
            bgColor="#CBCBCB"
            textColor="#fff"
            onClick={() => navigate("/profile")}
          />
        </div>
      </div>
    </div>
  );
}

export default Login;
