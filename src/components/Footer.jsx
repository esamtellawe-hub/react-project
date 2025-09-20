import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../styles/Footer.css";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row gy-4 justify-content-between">
          {/* About Section */}
          <div className="col-lg-4 col-md-6">
            <h1>{t("footer.brand")}</h1>
            <div className="footer-contact">
              <p className="mb-2">
                <strong>{t("footer.phone")}:</strong>{" "}
                <a
                  href="tel:+962788360267"
                  className="text-danger text-decoration-none info"
                >
                  +962 788 360 267
                </a>
              </p>
              <p>
                <strong>{t("footer.email")}:</strong>{" "}
                <a
                  href="mailto:janaibrahim39@gmail.com"
                  className="text-danger text-decoration-none info"
                >
                  janaibrahim39@gmail.com
                </a>
              </p>
            </div>
            <div className="social-links d-flex gap-3 mt-3">
              <a
                href="https://www.instagram.com/jana_ibrahim02/"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
              >
                <i className="bi bi-instagram"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/janaibrahi/"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
              >
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

          {/* Useful Links */}
          <div className="col-lg-3 col-md-5">
            <h5 className="fw-bold mb-3">{t("footer.usefulLinks")}</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link
                  to="/"
                  className="text-secondary text-decoration-none info"
                >
                  {t("nav.home")}
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/about"
                  className="text-secondary text-decoration-none info"
                >
                  {t("nav.about")}
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/services"
                  className="text-secondary text-decoration-none info"
                >
                  {t("nav.services")}
                </Link>
              </li>
              <li>
                <Link
                  to="/team"
                  className="text-secondary text-decoration-none info"
                >
                  {t("nav.team")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-4 border-top pt-3">
          <p className="mb-0">
            © <strong>{t("footer.copyright")}</strong>{" "}
            <span className="sitename">{t("footer.owner")}</span> —{" "}
            {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
