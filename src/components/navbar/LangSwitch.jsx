import React from "react";
import i18n from "../../i18n";
const LangSwitch = () => {
  return (
    <div className="lang-switch d-flex gap-2">
      <a
        href="#"
        className="lang text-danger text-decoration-none fw-bold"
        onClick={(e) => {
          e.preventDefault();
          i18n.changeLanguage("ar");
        }}
      >
        AR
      </a>

      <span className="text-danger">|</span>
      <a
        href="#"
        className="lang text-danger text-decoration-none fw-bold"
        onClick={(e) => {
          e.preventDefault();
          i18n.changeLanguage("en");
        }}
      >
        EN
      </a>
    </div>
  );
};

export default LangSwitch;
