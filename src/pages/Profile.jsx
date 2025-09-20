import ProfilePhoto from "../assets/profile.jpeg";
const Profile = () => {
  return (
    <section className="container py-5">
      <div className="row g-4">
        {/* Left: Profile */}
        <div className="col-lg-4">
          <div className="profile-card text-center p-4 bg-white shadow rounded">
            <img
              src={ProfilePhoto}
              className="rounded-circle mb-3"
              alt="Profile"
              width="160"
            />
            <h3 className="mb-0">Hala Ali</h3>
            <p className="text-muted small">Member since Aug 2025</p>

            <div className="d-flex justify-content-center gap-2 mb-3">
              <a href="#" className="btn btn-primary btn-sm">
                <i className="bi bi-envelope"></i> Message
              </a>
              <a href="#" className="btn btn-outline-primary btn-sm">
                <i className="bi bi-person-plus"></i> Follow
              </a>
            </div>

            <ul
              className="list-unstyled text-start profile-info mx-auto"
              style={{ maxWidth: "250px" }}
            >
              <li>
                <i className="bi bi-envelope-fill me-2"></i> halaali@gmail.com
              </li>
              <li>
                <i className="bi bi-telephone-fill me-2"></i> +962 782 123 123
              </li>
              <li>
                <i className="bi bi-geo-alt-fill me-2"></i> Amman, Jordan
              </li>
              <li>
                <i className="bi bi-star-fill text-warning me-2"></i> Rating:
                4.5/5
              </li>
            </ul>
          </div>
        </div>

        {/* Right: Items */}
        <div className="col-lg-8">
          {/* Swap Items */}
          <div className="card p-4 mb-4 bg-light shadow-sm">
            <h4 className="mb-3">
              <i className="bi bi-arrow-left-right text-primary me-2"></i> Swap
              Items
            </h4>
            <div className="row g-3" id="swap-items"></div>
          </div>

          {/* My Listings */}
          <div className="card p-4 bg-white shadow-sm">
            <h4 className="mb-3">
              <i className="bi bi-box-seam text-success me-2"></i> My Listings
            </h4>
            <div className="row g-3" id="listings-items"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
