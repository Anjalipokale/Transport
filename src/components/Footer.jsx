
function Footer() {
    return (
        <>
            {/* Footer Section */}
            <footer
                className="section-footer footer-2"
                style={{ backgroundColor: "white" }}
                data-bs-theme="dark"
            >
                <div className="container">
                    <div className="footer-wrapper pb-5">

                        <div className="row">
                            <div className="col-lg-8 offset-lg-2 col-xxl-6 offset-xxl-3">
                                <div className="d-flex flex-column align-items-center text-center gap-20">

                                    <div className="logo-footer">
                                        <a className="navbar-brand py-0" href="/">
                                            <span className="logo">
                                                <img
                                                    src="/logo-1.png"
                                                    className="img-fluid"
                                                    alt="logo-white"
                                                />
                                            </span>
                                        </a>
                                    </div>

                                    {/* logo-footer */}

                                    <p className="mb-0">
                                        Ontruely Shipping And Logistics delivers exceptional global transportation solutions, including air, sea, and road services. Our expert team ensures timely, secure, and efficient delivery of your cargo.
                                    </p>

                                  <div className="d-flex gap-20 social-icons social-icons-style-2">

    <a href="#" className="text-decoration-none" aria-label="Facebook">
        <i className="fa-brands fa-facebook-f"></i>
    </a>

    <a href="#" className="text-decoration-none" aria-label="Twitter">
        <i className="fa-brands fa-x-twitter"></i>
    </a>

    <a href="#" className="text-decoration-none" aria-label="LinkedIn">
        <i className="fa-brands fa-linkedin-in"></i>
    </a>

    <a href="#" className="text-decoration-none" aria-label="Instagram">
        <i className="fa-brands fa-instagram"></i>
    </a>

</div>

                                    {/* social-icons */}

                                </div>
                            </div>
                            {/* col */}
                        </div>
                        {/* row */}

                    </div>
                    {/* footer-wrapper */}
                </div>
                {/* container */}

                <div className="footer-separator"></div>

                <div className="container">
                    <div className="copyright py-30 py-lg-40 d-flex flex-column flex-lg-row gap-3 align-items-center justify-content-between">

                        <div className="d-flex gap-4">
                            <a href="/about" className="text-decoration-none link-hover-animation-1 copyright-text-style-2">
                                About Us
                            </a>

                            <a href="/services" className="text-decoration-none link-hover-animation-1 copyright-text-style-2">
                                Our Service
                            </a>
                        </div>

                        <p className="mb-0 copyright-text-style-2">
                            Copyright 2026 |  All Rights Reserved | Designed with ❤️ By : Anjali Pokale
                            {/* <a
                                href="https://kanakdigifex.in"
                                title="Website Designer in Mira Road, Mumbai"
                                style={{ color: "#212529", textDecoration: "none" }}
                            >
                                Kanak Digifex
                            </a> */}
                        </p>

                        <div className="d-flex gap-4">
                        </div>

                    </div>
                </div>
            </footer>
            {/* Footer Section */}

            {/* Back-to-top */}
            <div className="progressCounter progressScroll progress-scroll-opacity-0">
                <div className="progressScroll-border">
                    <div className="progressScroll-circle">
                        <span className="progressScroll-text text-white">
                            <span className="progress-arrow-icon">
                                <svg width="12" height="18">
                                    <use xlinkHref="#progress-arrow-icon"></use>
                                </svg>
                            </span>
                        </span>
                    </div>
                </div>
            </div>
            {/* Back-to-top */}
        </>
    );
}

export default Footer;
