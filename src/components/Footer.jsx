import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div
      style={{
        padding: "1rem 2rem",
        background: "#333",
        color: "#fff",
        textAlign: "center",
      }}
    >
      
      <p>© 2026 <Link to="/" style={{ color: '#fff' }}>Galibaba.com</Link> | All right reserved.</p>
    </div>
  );
};

export default Footer;
