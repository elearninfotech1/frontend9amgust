import React from "react";
import footerStyles from "./footer.module.css";
const Footer = () => {
  return (
    <footer className={footerStyles.footer}>
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <p>😂 2025 Elearn Infotech</p>
          </div>
          <div className="col-md-6">
            <p className="text-end">Developed by Elearn Infotech</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
