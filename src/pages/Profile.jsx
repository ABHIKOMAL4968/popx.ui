const profileImage =
  "https://res.cloudinary.com/dcxb6vqgj/image/upload/v1780597315/my_pics_kqsyks.jpg";
function Profile() {
  return (
    <div className="mobile-container">
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderBottom: "1px solid #ddd",
        }}
      >
        <h2>Account Settings</h2>
      </div>

      <div style={{ padding: "20px" }}>
        <div
          style={{
            display: "flex",
            gap: "15px",
            alignItems: "center",
          }}
        >
          <img
            src={profileImage}
            alt="profile"
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />

          <div>
            <h3>Marry Doe</h3>
            <p>Marry@gmail.com</p>
          </div>
        </div>

        <p
          style={{
            marginTop: "25px",
            lineHeight: "32px",
            color: "#333",
          }}
        >
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat.
        </p>

        <hr
          style={{
            marginTop: "25px",
            border: "1px dashed #ccc",
          }}
        />
      </div>
    </div>
  );
}

export default Profile;
