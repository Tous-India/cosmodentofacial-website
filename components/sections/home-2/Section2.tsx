import Link from "next/link";
export default function Section2() {
    return (
        <>
            {/*================= About section start =================*/}
            <section id="about" className="vl-about-area fix pt-100 pb-70">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 mb-30">
                            <div className="vl-about-area2 mr-20">
                                <div className="vl-about-thumb-box2 p-relative">
                                    <div className="vl-about-area-thumb1 reveal image-anime">
                                        <img className="w-100" src="/assets/img/about/about-img1.webp" alt="about" />
                                    </div>
                                    {/*--<div className="vl-about-countr-box2">
                                        <h3>
                                            <span className="title counter">1</span>
                                            <span>K+</span>
                                        </h3>
                                        <span className="deseg">Happy Learners</span>
                                    </div>----*/}
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 mb-30 vl-about-content-box">
                            <h3 className="subtitle subtitle aos-init" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>About Us</h3>
                            <h2 className="about-us title text-anime-style-3">Empowering Dental Professionals</h2>

                            <p className="para" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                <br />Academy of Cosmodentofacial Learning offers formats to meet your individual needs. There are live webinars, self-paced courses, a library of video resources, and face-to-face opportunities (after COVID-19). All levels of laser users will find the course appropriate for their level of knowledge. From introductory courses, clinical, and research presentations for both simple and advanced applications. You'll find a wealth of information on a variety of applications within dentistry where lasers are used as an adjunctive tool for patient care. Introduction to lasers, foundations in laser dentistry, and innovative treatments. Free online learning library with resources for all experience levels. On-demand CE videos, and expert-led practical sessions available for hands-on experience.</p>
                        </div>


                    </div>
                </div>
            </section>
            {/*================= About section End =================*/}
        </>
    );
}
