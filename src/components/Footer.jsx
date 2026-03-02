import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      <footer className="bg-primary text-light pt-4 pb-3 mt-5">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-3">
              <h5 className="fw-bold">Book Hive</h5>
              <p className="small">
                Discover, read, and share your favorite books with the
                community.
              </p>
            </div>

            <div className="col-md-4 mb-3">
              <h6 className="fw-semibold">Quick Links</h6>
              <ul className="list-unstyled">
                <li>
                  <Link to={'/'} className="text-light text-decoration-none">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to={'/'} className="text-light text-decoration-none">
                    Books
                  </Link>
                </li>
                <li>
                  <Link to={'/book-type/'} className="text-light text-decoration-none">
                    Books types
                  </Link>
                </li>
                <li>
                  <Link
                    to={'/authors/'}
                    className="text-light text-decoration-none"
                  >
                    Authors
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-md-4 mb-3">
              <h6 className="fw-semibold">Contact</h6>
              <p className="small mb-1">Email: support@bookhive.com</p>
              <p className="small">Phone: +91 123456789</p>
            </div>
          </div>

          <hr className="border-light" />

          <div className="text-center small">
            © 2026 Book Hive. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
