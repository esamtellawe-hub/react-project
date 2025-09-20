import React from "react";
import { Link } from "react-router-dom";
const IconsBar = () => {
  return (
    <div className="icons d-flex align-items-center">
      <Link
        to="#"
        className="icon d-flex align-items-center me-3 position-relative"
      >
        <i className="bi bi-cart fs-5 text-danger"></i>
        <span className="cart-count position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
          0
        </span>
      </Link>
      <Link to="/profile" className="icon me-3">
        <i className="bi bi-person fs-5 text-danger"></i>
      </Link>
      <Link to="#" className="icon">
        <i className="bi bi-heart fs-5 text-danger"></i>
      </Link>
    </div>
  );
};

export default IconsBar;
