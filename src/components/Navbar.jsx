import React from 'react';

export default function Navbar() {
  return (
<nav className="navbar navbar-expand-lg luxury-navbar sticky-top">

    <div className="container-fluid px-3 px-lg-5">

        <a className="navbar-brand" href="#">

            <div className="brand">

                ÉLARA BY ALIZAY AYYUB

                <span className="brand-sub">
                    ROYAL DIAMOND HOUSE
                </span>

            </div>

        </a>

        

        <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMenu">

            <span className="navbar-toggler-icon"></span>

        </button>

        <div className="collapse navbar-collapse" id="navMenu">

            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">

                <li className="nav-item">
                    <a className="nav-link px-3" href="#">
                        HOME
                    </a>
                </li>

                <li className="nav-item">
                    <a className="nav-link px-3" href="#collection">
                        COLLECTION
                    </a>
                </li>

                <li className="nav-item">
                    <a className="nav-link px-3" href="#royal">
                        ROYAL
                    </a>
                </li>

                <li className="nav-item">
                    <a className="nav-link px-3" href="#quality">
                        DIAMONDS
                    </a>
                </li>

                <li className="nav-item">
                    <a className="nav-link px-3" href="#story">
                        STORY
                    </a>
                </li>

                <li className="nav-item mt-2 mt-lg-0 ms-lg-2">
                    <a className="royal-btn" href="#appointment">
                        PRIVATE APPOINTMENT
                    </a>
                </li>

            </ul>

        </div>

    </div>

</nav>
  );
}
