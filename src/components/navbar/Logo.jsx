import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const Logo = () => {
  const { t } = useTranslation();

  return (
    <div className="logo text-center">
      <Link to="/" className="text-decoration-none">
        <h1 className="sitename text-danger fw-bold m-0">{t("nav.brand")}</h1>
      </Link>
    </div>
  );
};

export default Logo;
