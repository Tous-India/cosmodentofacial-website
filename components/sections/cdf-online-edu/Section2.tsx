import Link from "next/link";

export default function Section2() {
    return (
        <>
            <section className="cdf-online-edu">
                {/* Main Content Block */}
                <div className="col-lg-12 mb-30 vl-cdf-content-box">
                    <p className="para" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                        Cosmodentofacial Learning offers flexible learning formats to meet your professional needs. We provide live webinars, self-paced courses, a library of video resources, and in-person workshops (post-COVID-19). Whether you're a beginner or an experienced practitioner, our courses are designed to suit all levels in laser dentistry. Explore various applications, from basic to advanced laser treatments in dental care.
                    </p>
                </div>

                {/* Section Titles */}
                <h4 className="text-center mb-30" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>On-Demand Learning</h4>
                <h6 className="text-center mb-40" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>Earn CE On Your Schedule</h6>

                <p className="text-center mb-80"><b>*Under Maintenance, Coming Soon</b></p>

                {/* Course 1: Introduction to Lasers */}
                <div className="col-lg-12 mb-30">
                    <h4 className="text-center mb-10" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                        Introduction to Lasers Basic Online Video
                    </h4>
                    <p className="para" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                        This introductory video provides an understanding of dental lasers and their practical use. Learn about laser physics, different wavelengths, and how lasers are applied in periodontics, restorative dentistry, pediatric dentistry, and more. This course is a prerequisite for Cosmodentofacial's Standard Level Certification program. Completing this module counts towards certification requirements.
                        <br /><br />
                        <b>*Become a Cosmodentofacial Member</b> to access this course for free and enjoy additional member benefits.
                    </p>
                </div>

                {/* Course 2: Foundations in Laser Dentistry */}
                <div>
                    <h4 className="text-center mb-10" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                        Foundations in Laser Dentistry
                    </h4>
                    <p className="para mb-70" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                        A self-paced digital course offering a foundation in laser dentistry, essential for dental practitioners seeking to incorporate laser technology into practice. The course covers laser devices, tissue interactions, safety protocols, and operational procedures.
                        <br /><br />
                        The course includes the following chapters:
                        <br /><br />
                        Chapter 1 - Fundamentals of Light<br />
                        Chapter 2 - Production of Light<br />
                        Chapter 3 - Laser Tissue and Material Interactions<br />
                        Chapter 4 - Clinical Applications in Laser Dentistry<br />
                        Chapter 5 - Laser Safety in Dentistry<br /><br />
                        Completing this course provides <b>6 Continuing Education Credits</b>.
                        <br /><br />
                        <b>*CDF Members:</b> Log in to receive your $50 coupon code (available in your Member Dashboard).
                        <br /><br />
                        Original release: September 2017<br />
                        Last reviewed: January 2024<br />
                        Next review: December 2026
                    </p>
                </div>

                {/* Free Learning Library */}
                <div className="mb-50">
                    <h4 className="text-center mb-30">Free CDF Online Learning Library</h4>
                    <div className="row">
                        <div className="col-md-6 col-lg-6">
                            <ul className="text-center">
                                <Link href="#"><li>Business Administration, Marketing & Leadership</li></Link>
                                <Link href="#"><li>Endodontics</li></Link>
                                <Link href="#"><li>General Applications</li></Link>
                                <Link href="#"><li>Digital Technology</li></Link>
                                <Link href="#"><li>Hygiene</li></Link>
                            </ul>
                        </div>
                        <div className="col-md-6 col-lg-6">
                            <ul className="text-center">
                                <Link href="#"><li>Pediatrics, TOTs, Frenectomy</li></Link>
                                <Link href="#"><li>Peri-implantitis</li></Link>
                                <Link href="#"><li>Periodontology</li></Link>
                                <Link href="#"><li>Photobiomodulation</li></Link>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Call to Action - New Button */}
                <div className="text-center mb-30 enquire-btn">
                    <a href="#" className="">Start Learning Today</a>
                </div>
            </section>
        </>
    );
}
