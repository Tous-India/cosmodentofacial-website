import Link from "next/link";
export default function Footer() {
    return (
        <>
            {/*================= Footer section start =================*/}
            <section className="vl-footer vl-footer-margin-top-minus vl-off-white-bg pt-100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="vl-footer-widget-1">
                                <div className="vl-footer-logo">
                                    <Link href="/">
                                        <img src="/assets/img/logo/logo.webp" alt="cosmo-logo" />
                                    </Link>
                                </div>
                                <div className="vl-footer-content">
                                    <p className="pt-3 pb-24">
                                        We’re dedicated to providing high-quality laser dentistry training for dental professionals, from foundational education to advanced techniques.
                                    </p>
                                </div>
                                <div className="vl-footer-social">
                                    <ul>
                                        <li>
                                            <Link href="https://www.instagram.com/cosmodentofacial?igsh=bTk3N3FmdTRmN21v" target="_blank">
                                                <i className="fa-brands fa-instagram" />
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-2 col-md-6 mb-30">
                            <div className="vl-footer-widget-2">
                                <h3 className="vl-footer-widget-title mb-24">Quick Links</h3>
                                <div className="vl-footer-menu">
                                    <ul>
                                        <li>
                                            <Link href="/">Home</Link>
                                        </li>
                                        <li>
                                            <Link href="/about">About Us</Link>
                                        </li>
                                        {/* <li>
                                            <Link href="/blog">Blog</Link>
                                        </li> */}
                                        <li>
                                            <Link href="/privacy-policy">Privacy Policy</Link>
                                        </li>
                                        <li>
                                            <Link href="/terms-conditions">Terms & Conditions</Link>
                                        </li>
                                        {/* <li>
                                            <Link href="#">Appointment</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Blog</Link>
                                        </li> */}
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 mb-30">
                            <div className="vl-footer-widget-3">
                                <h3 className="vl-footer-widget-title mb-24">Important Links</h3>
                                <div className="vl-footer-menu">
                                    <ul>
                                        {/* <li>
                                            <Link href="/courses">Courses</Link>
                                        </li> */}
                                        {/* <li>
                                            <Link href="/join-cdf">Join CDF</Link>
                                        </li> */}
                                        {/* <li>
                                            <Link href="/brochure-pricing">Brochure & Pricing</Link>
                                        </li> */}
                                        <li>
                                            <Link href="/upcoming-workshop">Workshop</Link>
                                        </li>
                                        <li>
                                            <Link href="https://cosmodentofacial.com/masterclass">Laser Dentistry</Link>
                                        </li>
                                        <li>
                                            <Link href="https://cosmodentofacial.com/workshop">Implantology</Link>
                                        </li>
                                        <li>
                                            <Link href="https://cosmodentofacial.com/craniofacial-trauma/">Craniofacial Trauma</Link>
                                        </li>
                                        <li>
                                            <Link href="/general-dentistry">General Dentistry</Link>
                                        </li>
                                        <li>
                                            <Link href="/orthodontics">Orthodontics</Link>
                                        </li>
                                        {/* <li>
                                            <Link href="/schedule-program">Schedule/Program</Link>
                                        </li> */}
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 mb-30">
                            <div className="vl-footer-widget-4">
                                <h3 className="vl-footer-widget-title mb-24">Contact Us</h3>
                                {/* icon list */}
                                <div className="vl-footer-icon-list">
                                    <ul>
                                        <li>
                                            <Link href="tel:+91 8684900999">
                                                <span>
                                                    <i className="fas fa-phone"> </i>
                                                </span>
                                                +91 8684900999
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="mailto:cosmodentofacial@gmail.com">
                                                <span>
                                                    <i className="fas fa-envelope"> </i>
                                                </span>
                                                cosmodentofacial@gmail.com
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="vl-footer-copyright-text">
                        <div className="row align-items-center">
                                <p className="para text-center">© {new Date().getFullYear()} Cosmodentofacial Academy. All Rights Reserved.
                                </p>
                        </div>
                    </div>
                </div>
            </section>
            {/*================= Footer section End =================*/}
        </>
    );
}
