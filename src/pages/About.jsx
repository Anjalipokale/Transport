import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
    return (
        <>
            <Navbar />

          {/* Banner Section ====================== */}
<section
    className="section-banner banner-style-1 position-relative parallax"
    data-bs-theme="dark"
>
    <div className="container">
        <div className="banner-wrapper d-flex flex-column gap-10 gap-md-3 gap-lg-30">
            <h3 className="banner-heading mb-0">About us</h3>

            <nav aria-label="breadcrumb">
                <ol className="breadcrumb mb-0">
                    <li className="breadcrumb-item">
                        <a
                            href="/"
                            className="text-decoration-none link-hover-animation-1"
                        >
                            Home
                        </a>
                    </li>

                    <li
                        className="breadcrumb-item active"
                        aria-current="page"
                    >
                        About us
                    </li>
                </ol>
            </nav>
        </div>
    </div>
</section>
{/* Banner Section End */}


{/* Support Section ====================== */}
<section className="section-support support-1 pb-50 pb-lg-50 pb-xxl-50">
    <div className="bg-custom-light py-60 py-lg-100 py-xxl-120">
        <div className="container">
            <div className="row align-items-center gx-60 gy-40">

                <div className="col-xl-5 col-xxl-6">
                    <div
                        className="support-image-wrapper support-image-wrapper-style-1 border-10 wow fadeInUp"
                        data-wow-delay="100ms"
                        data-wow-duration="1.3s"
                    >
                        <img
                            src="./public/images/support-image-2.jpg"
                            className="img-fluid"
                            alt="support-image-2"
                        />
                    </div>
                </div>

                {/* col-6 */}
                <div
                    className="col-xl-7 col-xxl-6 wow fadeInUp"
                    data-wow-delay="200ms"
                    data-wow-duration="1.6s"
                >
                    <div className="mb-40">
                        <h6 className="subtitle mb-10 text-primary">
                            About us
                        </h6>

                        <h3 className="mb-3 title">
                            Global Experts in
                            <span className="text-primary"> Logistics</span>
                            {" "}and{" "}
                            <span className="text-primary">
                                Transportation
                            </span>
                            {" "}Solutions
                        </h3>

                        <div className="pe-xxl-120">
                            <p className="mb-4">
                                Ontruely Shipping And Logistics provides
                                comprehensive logistics and transport solutions,
                                specializing in air cargo and road services.
                                We ensure timely, secure, and cost-effective
                                deliveries across the globe.
                            </p>

                            <p className="mb-0 fw-medium body-color-style-2 custom-border-left pe-xxl-30">
                                Ontruely Shipping And Logistics ensures timely,
                                secure deliveries with expert solutions in
                                air cargo and road transport.
                            </p>
                        </div>
                    </div>
                </div>
                {/* col-6 End */}

            </div>
        </div>
    </div>
</section>
{/* Support Section End */}

            <Footer />
        </>
    );
}

export default About;