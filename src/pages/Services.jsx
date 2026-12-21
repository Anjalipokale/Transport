import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Services(){
    return(
        <>
        <Navbar />
        {/* Banner Section ====================== */}
<section
    className="section-banner banner-style-1 position-relative parallax"
    data-bs-theme="dark"
>
    <div className="container">
        <div className="banner-wrapper d-flex flex-column gap-10 gap-md-3 gap-lg-30">
            <h3 className="banner-heading mb-0">Services</h3>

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
                        Services
                    </li>
                </ol>
            </nav>
        </div>
    </div>
</section>
{/* Banner Section End */}


{/* Service Section ====================== */}
<section className="section-service service-3 pb-60 pb-lg-100 pb-xxl-120 hover-element">
    <div className="bg-custom-light py-60 py-lg-100 py-xxl-60">
        <div className="container">

            <div className="row justify-content-between align-items-lg-end gx-0 gy-30 mb-40">

                <div className="col-lg-6 col-xl-4">
                    <h6 className="subtitle mb-10 text-primary">
                        Our Service
                    </h6>

                    <h3 className="mb-0">
                        Complete Logistics Solutions
                    </h3>
                </div>

                <div className="col-lg-5 col-xl-5">
                    <p className="mb-0 text-lg-end"></p>
                </div>

            </div>

            <div className="row g-30 wow fadeInUp">

                {/* Road Transport */}
                <div className="col-md-6 col-lg-4">
                    <div className="service-3-wrapper hover-item shadow">
                        <span className="freight-icon">
                            <i className="fa-solid fa-truck"></i>
                        </span>

                        <h5 className="mb-0 service-3-title">
                            <a href="#" className="text-decoration-none link-hover-animation-1">
                                Road Transport
                            </a>
                        </h5>

                        <p className="mb-0 service-3-text">
                            Ontruely Shipping And Logistics offers efficient
                            road transport services, ensuring reliable and
                            timely deliveries across all regions and borders.
                        </p>
                    </div>
                </div>

                {/* Air Freight Services */}
                <div className="col-md-6 col-lg-4">
                    <div className="service-3-wrapper hover-item shadow active">
                        <span className="freight-icon">
                            <i className="fa-solid fa-plane"></i>
                        </span>

                        <h5 className="mb-0 service-3-title">
                            <a href="#" className="text-decoration-none link-hover-animation-1">
                                Air Freight Services
                            </a>
                        </h5>

                        <p className="mb-0 service-3-text">
                            Ontruely Shipping And Logistics provides top-notch
                            air freight services, ensuring fast, secure, and
                            reliable global cargo deliveries.
                        </p>
                    </div>
                </div>

                {/* Sea Freight Services */}
                <div className="col-md-6 col-lg-4">
                    <div className="service-3-wrapper hover-item shadow">
                        <span className="freight-icon">
                            <i className="fa-solid fa-ship"></i>
                        </span>

                        <h5 className="mb-0 service-3-title">
                            <a href="#" className="text-decoration-none link-hover-animation-1">
                                Sea Freight Services
                            </a>
                        </h5>

                        <p className="mb-0 service-3-text">
                            Ontruely Shipping And Logistics delivers efficient
                            sea freight services, offering reliable and
                            cost-effective global shipping solutions for all
                            your cargo needs.
                        </p>
                    </div>
                </div>

                {/* Shipping Services */}
                <div className="col-md-6 col-lg-4">
                    <div className="service-3-wrapper hover-item shadow">
                        <span className="freight-icon">
                            <i className="fa-solid fa-box"></i>
                        </span>

                        <h5 className="mb-0 service-3-title">
                            <a href="#" className="text-decoration-none link-hover-animation-1">
                                Shipping Services
                            </a>
                        </h5>

                        <p className="mb-0 service-3-text">
                            Ontruely Shipping And Logistics offers versatile
                            shipping services, ensuring prompt and secure
                            delivery solutions for all types of cargo worldwide.
                        </p>
                    </div>
                </div>

                {/* Courier Services */}
                <div className="col-md-6 col-lg-4">
                    <div className="service-3-wrapper hover-item shadow">
                        <span className="freight-icon">
                            <i className="fa-solid fa-truck-fast"></i>
                        </span>

                        <h5 className="mb-0 service-3-title">
                            <a href="#" className="text-decoration-none link-hover-animation-1">
                                Courier Services
                            </a>
                        </h5>

                        <p className="mb-0 service-3-text">
                            Ontruely Shipping And Logistics offers reliable
                            courier services, ensuring swift, secure, and
                            efficient deliveries for packages and documents worldwide.
                        </p>
                    </div>
                </div>

                {/* Warehousing Services */}
                <div className="col-md-6 col-lg-4">
                    <div className="service-3-wrapper hover-item shadow">
                        <span className="freight-icon">
                            <i className="fa-solid fa-warehouse"></i>
                        </span>

                        <h5 className="mb-0 service-3-title">
                            <a href="#" className="text-decoration-none link-hover-animation-1">
                                Warehousing Services
                            </a>
                        </h5>

                        <p className="mb-0 service-3-text">
                            Ontruely Shipping And Logistics provides efficient
                            warehousing services, offering secure storage and
                            streamlined inventory management for seamless
                            supply chain operations.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    </div>
</section>
{/* Service Section End */}
        <Footer />
        </>
    )
}
export default Services;


