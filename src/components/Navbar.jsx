
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <>
            <div className="page">
                <header
                    className="section-header header-1 sticky-navbar header-tra"
                    style={{ backgroundColor: "white", paddingTop: "0px" }}
                >
                    <nav className="navbar logistics-navbar custom-align navbar-expand-xl navbar-light hover-menu">
                        <div className="container">

                            <Link className="navbar-brand py-2 py-xl-0" to="/">
                                <span className="logo logo-white">
                                    <img src="/logo-1.png" alt="logo-white" />
                                </span>

                                <span className="logo logo-dark">
                                    <img src="/logo-1.png" alt="logo-dark" />
                                </span>
                            </Link>

                            <a
                                href="#"
                                className="logistics-toggler-icon text-decoration-none d-block d-xl-none"
                                data-bs-toggle="offcanvas"
                                data-bs-target="#logisticsNavbar"
                                aria-controls="logisticsNavbar"
                                aria-label="Toggle navigation"
                            >
                                <svg width="40" height="23" viewBox="0 0 40 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <line x1="1.5" y1="1.5" x2="38.5" y2="1.5" strokeWidth="3" strokeLinecap="round" />
                                    <line x1="1.5" y1="11.5" x2="38.5" y2="11.5" strokeWidth="3" strokeLinecap="round" />
                                    <line x1="21.5" y1="21.5" x2="38.5" y2="21.5" strokeWidth="3" strokeLinecap="round" />
                                </svg>
                            </a>

                            <div className="collapse navbar-collapse" style={{ flexDirection: "column" }}>
                                <ul className="navbar-nav gap-30 gap-xxl-40 flex-grow-1 align-items-xl-center ms-xl-40 ms-xxl-80 mb-5 mb-xl-0">

                                    <li className="nav-item">
                                        <Link className="nav-link active d-inline-flex gap-2 align-items-center" to="/">
                                            <span className="nav-title">Home</span>
                                        </Link>
                                    </li>

                                    <li className="nav-item">
                                        <Link className="nav-link" to="/about" style={{ color: "black" }}>
                                            About Us
                                        </Link>
                                    </li>

                                    <li className="nav-item">
                                        <Link className="nav-link" to="/services" style={{ color: "black" }}>
                                            Services
                                        </Link>
                                    </li>

                                    <li className="nav-item">
                                        <Link className="nav-link" to="/contact" style={{ color: "black" }}>
                                            Contact Us
                                        </Link>
                                    </li>

                                </ul>
                            </div>
                        </div>
                    </nav>
                </header>
            </div>
        </>
    );
}

export default Navbar;
