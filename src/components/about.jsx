import React from "react";

export const About = (props) => {
  const values = [
    {
      title: "Our Mission",
      text: "Our mission is to simplify visa and travel documentation with clear processes and reliable support.",
    },
    {
      title: "Transparency",
      text: "We communicate requirements, timelines, and fees openly so customers always know what to expect.",
    },
    {
      title: "Customer Focus",
      text: "Every service we build is centered around real customer needs and excellent experience.",
    },
    {
      title: "Reliability",
      text: "Our structured workflow ensures consistent, accurate, and dependable service delivery.",
    },
  ];

  return (
    <div id="about" className="about-section">
      <div className="container">

        <div className="about-header">
          <h2>About Us</h2>
          <p>{props.data ? props.data.paragraph : "loading..."}</p>
        </div>

        {/* GRID */}
        <div className="about-grid">
          {values.map((item, index) => (
            <div key={index} className="about-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
