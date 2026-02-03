import React from "react";

export const Features = () => {
  return (
    <div id="features" style={{ background: "#f5f7fb", padding: "60px 0" }}>
      <div className="container">
        <div
          style={{
            background: "#fff",
            padding: "40px",
            borderRadius: "10px",
          }}
        >
          <div className="row">
            {/* LEFT */}
            <div className="col-md-6">
              <h2>JsdBiz - Visa Manager Login</h2>

              <div
                style={{
                  height: "3px",
                  width: "100%",
                  background: "#1e73be",
                  margin: "15px 0 25px",
                }}
              />

              <p>
                If you applied for your visa through JsdBiz.com, please log in
                to your Visa Manager Portal to track your application status.
              </p>

              <ul style={{ lineHeight: "2" }}>
                <li>✔ Check Your Application Status</li>
                <li>✔ Download Approved Visa</li>
                <li>✔ Apply New Visa</li>
                <li>✔ Login To your Visa Manager</li>
              </ul>
            </div>

            {/* DIVIDER */}
            <div className="col-md-1 text-center">
              <div
                style={{
                  width: "1px",
                  height: "350px",
                  background: "#ddd",
                  margin: "auto",
                }}
              />
            </div>

            {/* RIGHT */}
            <div className="col-md-5">
              {/* ✅ PUBLIC IMAGE PATH (SAFE) */}
              <img
                src="img/about.jpg"
                alt="visa"
                style={{
                  width: "100%",
                  height: "30%",
                  borderRadius: "8px",
                  marginBottom: "20px",
                }}
              />

              <p>
                <strong>For JsdBiz Users</strong>
              </p>

              <input type="text" placeholder="Email" style={input} />

              <input
                type="text"
                placeholder="Passport Number"
                style={{ ...input, marginTop: "10px" }}
              />

              <buttons style={buttons}>LOGIN</buttons>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const input = {
  width: "100%",
  padding: "12px",
  borderRadius: "6px",
  border: "1px solid #ddd",
};

const buttons = {
  width: "100%",
  padding: "14px",
  border: "none",
  background: "#1e73be",
  color: "#fff",
  borderRadius: "6px",
  marginTop: "15px",
  fontWeight: "600",
};
