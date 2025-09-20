import React from "react";
import "../styles/Home.css";
import Graphic from "../assets/Graphic (1).svg";
import swaping from "../assets/swaping (2).png";

const Home = () => {
  return (
    <>
      {/* القسم الأول */}
      <section className="home py-5 d-flex flex-column flex-xl-row align-items-center justify-content-around">
        <div className="hero-text text-center text-xl-start mb-4 mb-xl-0">
          <h1 className="text-danger fw-bold display-5">Swapping, evolved</h1>
          <p className="lead mt-3 text-body">
            Jordan’s leading online swap platform. We use smart matching
            technology to help you find the perfect exchange—quickly, safely,
            and without spending a dinar.
          </p>
          <div className="mt-4 d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-xl-start">
            <button className="btn btn-danger btn-lg">
              List an item and start swapping today
            </button>
            <button className="btn btn-outline-danger btn-lg">
              Swap Swipe
            </button>
          </div>
        </div>

        <div className="hero-image text-center">
          <img src={Graphic} alt="Swap illustration" className="img-fluid" />
        </div>
      </section>

      {/* القسم الثاني */}
      <section className="badline-section container py-5 d-flex flex-column flex-xl-row align-items-center justify-content-between">
        <div className="badline-text text-center text-xl-start mb-4 mb-xl-0">
          <h2 className="text-danger fw-bold mb-3">Badline Platform</h2>
          <p className="lead text-body">
            Badline is a simple yet effective idea: instead of buying or
            selling, list your item, find something that suits you, and start
            exchanging directly with others.
            <br />
            The platform is designed to be easy, fast, and secure.
          </p>
        </div>
      </section>

      {/* القسم الثالث */}
      <section className="swap-intro container py-5 d-flex flex-column flex-xl-row align-items-center justify-content-between">
        <div className="swap-image text-center">
          <img src={swaping} alt="Swap illustration" className="img-fluid" />
        </div>
        <div className="swap-text text-center text-xl-start mb-4 mb-xl-0">
          <h3 className="text-danger fw-bold mt-4">
            Can't sell it? Just swap it!
          </h3>
          <p className="mt-2 text-body">
            Badline is Jordan’s smart swapping platform. Whether it’s a phone, a
            watch, or anything in between—skip the hassle of selling and start
            exchanging instantly. No money, no stress—just smart trade.
          </p>

          <button className="btn btn-danger btn-lg mt-4">
            List Your Item Now
          </button>
        </div>
      </section>
    </>
  );
};

export default Home;
