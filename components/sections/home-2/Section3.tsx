import Link from "next/link";

export default function Section3() {
    return (
        <>
            {/*================= Service section start =================*/}
            <section id="service" className="vl-service-bg-2 fix pt-100 pb-70">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 mx-auto">
                            <div className="vl-service-section-title">
                                <div className="vl-section-title2 text-center mb-60">
                                    <h5 className="our-courses subtitle" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                        Our Courses
                                    </h5>
                                    <h2 className="title pt-16 text-anime-style-3">Hands-On Training at Cosmodentofacial</h2>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card-row">
                        <Link href="/laser-masterclass">
                        <div className="card col-lg-3 col-md-6 mb-30" >
                            <span>
                                <img src="/assets/img/icons/laser-dentistry.webp" alt="laser-dentistry" />
                            </span>
                            <div className="card-body">
                                <h4>Laser Dentistry</h4>
                                <p className="card-text">Hands-On Laser Training</p>
                            </div>
                        </div>
                        </Link>
                        <Link href="/implantology-workshop">
                        <div className="card col-lg-3 col-md-6 mb-30">
                            <span>
                                <img src="/assets/img/icons/implantology.webp" alt="implantology" />
                            </span>
                            <div className="card-body">
                                <h4>Implantology</h4>
                                <p className="card-text">Master Implant Techniques</p>
                            </div>
                        </div>
                        </Link>
                        <Link href="/craniofacial-trauma">
                        <div className="card col-lg-3 col-md-6 mb-30">
                            <span>
                                <img src="/assets/img/icons/trauma.webp" alt="craniofacial-trauma" />
                            </span>
                            <div className="card-body">
                                <h4>Craniofacial Trauma</h4>
                                <p className="card-text">Manage Complex Trauma Cases</p>
                            </div>
                        </div>
                        </Link>
                        <Link href="/general-dentistry">
                        <div className="card col-lg-3 col-md-6 mb-30">
                            <span>
                                <img src="/assets/img/icons/general-dentistry.webp" alt="general-dentistry" />
                            </span>
                            <div className="card-body">
                                <h4>General Dentistry</h4>
                                <p className="card-text">Build Strong Foundations</p>
                            </div>
                        </div>
                        </Link>
                        <Link href="/orthodontics">
                        <div className="card col-lg-3 col-md-6 mb-30">
                            <span>
                                <img src="/assets/img/icons/ortho.webp" alt="orthodontics" />
                            </span>
                            <div className="card-body">
                                <h4>Orthodontics</h4>
                                <p className="card-text">Straighten & Align Confidently</p>
                            </div>
                        </div>
                        </Link>

                    </div>


                    {/* <div className="row course-card">
                        <div className="col-lg-4 col-md-6 mb-30" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                            <div className="vl-service-icon-bo2x text-center">
                                <div className="icon">
                                    <i className="fas fa-band-aid"></i>

                                    
                                </div>
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="#">Webinar: 2 hours</Link>
                                    </h4>
                                    <p className="para">
                                        A concise, expert-led webinar exploring laser techniques, benefits, and safety protocols, designed for dental professionals to gain essential insights in just two hours.
                                    </p>
                                    <div className="enquire-btn">
                                        <a className="know-more-btn" href="">Know More</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-30" data-aos="fade-up" data-aos-duration={900} data-aos-delay={300}>
                            <div className="vl-service-icon-bo2x text-center">
                                <div className="icon">
                                    <i className="fas fa-tooth"></i>
                                </div>
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="#">Workshop: 3-4 hours</Link>
                                    </h4>
                                    <p className="para">
                                        A hands-on session covering laser safety, basic applications, and practical demonstrations to enhance your skills quickly and effectively. Perfect for dental professionals seeking focused learning.
                                    </p>
                                    <div className="enquire-btn">
                                        <a className="know-more-btn" href="">Know More</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-30" data-aos="fade-up" data-aos-duration={900} data-aos-delay={300}>
                            <div className="vl-service-icon-bo2x text-center">
                                <div className="icon">
                                    <i className="fas fa-tooth"></i>

                                </div>
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="#">Masterclass: 2 days</Link>
                                    </h4>
                                    <p className="para">
                                        Comprehensive 2-day course covering laser physics, biology, safety protocols, and advanced laser applications.
                                    </p>
                                    <div className="enquire-btn">
                                        <a className="know-more-btn" href="">Know More</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> */}
                </div>
            </section>
            {/*================= Service section End =================*/}
        </>
    );
}
