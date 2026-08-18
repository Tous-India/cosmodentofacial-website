import Link from "next/link";
export default function Section10() {
    return (
        <>
            {/*================= Cta section start =================*/}
            <section className="vl-cta-area-bg2 fix">
                <div className="container">
                    <div className="vl-cta-bg2 br-30">
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="vl-cta-content2">
                                    <h3 className="title text-anime-style-3">Transform Your Dental Skills with the Best Education</h3>
                                    <p className="para pt-16 pb-32" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                        Your journey to mastering laser dentistry starts here at Cosmodentofacial Academy. 
                                        Whether you're looking to enhance your knowledge or specialize in advanced techniques, we have the perfect course for you.
                                    </p>
                                    <div className="vl-cta-btns enquire-btn" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                        {/*<Link href="/contact" className="vl-cta-btn1">
                                            SCHEDULE YOUR COURSE
                                            <span>
                                                <i className="fa-regular fa-arrow-right" />
                                            </span>
                                        </Link>*/}
                                        <a className=" " href="tel:+91 8684900999">Call Today</a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-1" />
                            <div className="col-lg-5">
                                <div className="vl-cta-thumb2 image-anime reveal">
                                    <img className="w-100 br-30" src="/assets/img/choose/cta.webp" alt="Call-to-action-img" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/*================= Cta section End =================*/}
        </>
    );
}
