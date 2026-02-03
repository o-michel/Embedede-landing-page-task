import React from "react";
// import logo from "../assets/logo.png"; // make sure logo is in this path

export const Navigation = (props) => {
  return (
    <nav id="menu" className="navbar navbar-default navbar-fixed-top">
      <div className="container nav-flex!">
        {/* LEFT — Brand */}
        <div className="navbar-header">
          <a className="navbar-brand page-scroll brand-blue" href="#page-top">
            EMBEDED
          </a>
        </div>

        {/* CENTER — Links */}
        <div className="navbar-center-links">
          <ul className="nav navbar-nav nav-divider">
            <li>
              <a href="#features">Apply visa</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            {/* <li>
              <a href="#services">Services</a>
            </li> */}
            {/* <li>
              <a href="#portfolio">Gallery</a>
            </li> */}
            {/* <li>
              <a href="#testimonials">Testimonials</a>
            </li> */}
            {/* <li>
              <a href="#team">Team</a>
            </li> */}
            <li>
              <a href="#contact">Contact us</a>
            </li>
          </ul>
        </div>

        {/* RIGHT — Logo */}
        {/* <div className="nav-right-logo">
          <img src={logo} alt="logo" />
        </div> */}
      </div>
    </nav>
  );
};
