import React from 'react';

function Footer() {
  return (
    <>
      <div
        className="p-4 text-center text-white"
        style={{ backgroundColor: "#1976d2" }}
      >
        {/* Contact Info */}
        <h4 className="fw-bold mb-3" style={{ fontSize: "1.5rem" }}>
          Contact Us :
        </h4>
        <p className="text-white mb-1" style={{ fontSize: "1rem" }}>
          Address :{" "}
          <strong className="text-white">
            Directorate of General Education (Higher Secondary Wing) Jagathi,
            Thiruvananthapuram - 695014
          </strong>
        </p>
        <p className="mb-1" style={{ fontSize: "1rem" }}>
          Phone :{" "}
          <strong className="text-white">
            0471 - 2325106 / 2324601 , Fax : 0471 - 2324605
          </strong>
        </p>
        <p className="mb-2" style={{ fontSize: "1rem" }}>
          Email :{" "}
          <strong className="text-white">hsekerala.dgekerala@gov.in</strong>
        </p>
        <p className="mb-3" style={{ fontSize: "0.9rem" }}>
          © 2025, All rights reserved
        </p>

        
      </div>
    </>
  );
}

export default Footer;
