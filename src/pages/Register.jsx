import { useState } from "react";
import { useNavigate } from "react-router-dom";

import InputField from "../components/InputField";
import Button from "../components/Button";
import RadioGroup from "../components/RadioGroup";

function Register() {
  const navigate = useNavigate();

  const [agency, setAgency] = useState("yes");

  return (
    <div className="mobile-container">
      <div
        style={{
          padding: "25px 20px",
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <h1>
          Create your
          <br />
          PopX account
        </h1>

        <div style={{ marginTop: "25px" }}>
          <InputField label="Full Name" placeholder="Marry Doe" required />

          <InputField label="Phone Number" placeholder="Marry Doe" required />

          <InputField label="Email Address" placeholder="Marry Doe" required />

          <InputField label="Password" placeholder="Marry Doe" required />

          <InputField label="Company Name" placeholder="Marry Doe" />

          <RadioGroup
            label="Are you an Agency?"
            required
            options={[
              {
                label: "Yes",
                value: "yes",
              },
              {
                label: "No",
                value: "no",
              },
            ]}
            selectedValue={agency}
            onChange={setAgency}
          />
        </div>

        <div style={{ marginTop: "auto" }}>
          <Button
            title="Create Account"
            bgColor="#6C25FF"
            textColor="#fff"
            onClick={() => navigate("/profile")}
          />
        </div>
      </div>
    </div>
  );
}

export default Register;
