import React from "react";
import { Link } from "react-router-dom";

function Header() {

  function Logout(){

    localStorage.clear()

    window.location.reload()
  }
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
          <Link className="navbar-brand" to={'/'}>
            📚 Book Hive
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to={'/'}>
                  Books
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to={'/book-type/'}>
                  Books types
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to={'/authors'}>
                  Authors
                </Link>
              </li>
              {(localStorage.getItem('accessToken'))?(
                <li className="nav-item">
                <button className="nav-link active btn btn-link border-0 bg-transparent" onClick={Logout} aria-current="page" >
                  Logout
                </button>
              </li>

              ):(<li className="nav-item">
                <Link className="nav-link active" aria-current="page" to={'/login'}>
                  Login
                </Link>
              </li>)}
              
              <li className="nav-item">
                <a
                  href="#"
                  className="nav-link d-flex align-items-center"
                  data-bs-toggle="modal"
                  data-bs-target="#loginModal"
                >
                  <i className="fa-regular fa-user"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;
