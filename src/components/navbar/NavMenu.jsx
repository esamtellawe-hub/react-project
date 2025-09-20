import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../../styles/NavMenu.css";

const NavMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const { t } = useTranslation();

  return (
    <div className="nav-wrapper w-100">
      {/* زر الموبايل */}
      <button
        className="btn d-xl-none d-flex align-items-center ms-auto me-3"
        onClick={toggleMenu}
      >
        <i className="bi bi-list fs-3"></i>
      </button>

      {/* قائمة الديسكتوب */}
      <nav className="navmenu d-none d-xl-flex justify-content-center w-100">
        <ul className="nav list-unstyled d-flex gap-4 m-0">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `nav-link ${isActive ? "text-danger fw-bold" : "text-dark"}`
              }
            >
              {t("nav.home")}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/swap"
              className={({ isActive }) =>
                `nav-link ${isActive ? "text-danger fw-bold" : "text-dark"}`
              }
            >
              {t("nav.swap")}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `nav-link ${isActive ? "text-danger fw-bold" : "text-dark"}`
              }
            >
              {t("nav.contact")}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `nav-link ${isActive ? "text-danger fw-bold" : "text-dark"}`
              }
            >
              {t("nav.about")}
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* قائمة الموبايل */}
      {isOpen && (
        <nav className="mobile-nav d-xl-none">
          <ul className="list-unstyled d-flex flex-column align-items-center gap-3 p-3">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "text-danger fw-bold" : "text-dark"}`
                }
              >
                {t("nav.home")}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/swap"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "text-danger fw-bold" : "text-dark"}`
                }
              >
                {t("nav.swap")}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "text-danger fw-bold" : "text-dark"}`
                }
              >
                {t("nav.contact")}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "text-danger fw-bold" : "text-dark"}`
                }
              >
                {t("nav.about")}
              </NavLink>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};

export default NavMenu;
