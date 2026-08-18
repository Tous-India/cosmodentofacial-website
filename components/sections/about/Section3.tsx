import Link from "next/link";

export default function Section3() {
    return (
        <>
            {/*================= Work section start =================*/}
            <section className="vl-comon-black-bg fix p-relative z-index-1 mb-80">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 mx-auto">
                            <div className="vl-work-inner-content">
                                <div className="vl-section-title text-center mb-60">
                                    <h5 className="subtitle text-dark">Our Work</h5>
                                    <h2 className="title pt-16 text-anime-style-3 text-dark">Guiding Principles That Shape Our Academy
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row" id="cards">
                        {/* single box item*/}
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="vl-work-icon-bo4x-inner">
                                {/* <div className="icon">
                                    <span>
                                        <img src="/assets/img/about/mission.webp" alt="" />
                                    </span>
                                    <div className="number">1</div>
                                </div> */}
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="#">Our Mission</Link>
                                    </h4>
                                    <p className="para pt-16">We empower dental professionals with advanced, practical, evidence-based laser dentistry skills.
                                        Deliver safe, effective treatments while boosting confidence and clinic success.</p>
                                </div>
                            </div>
                        </div>
                        {/* single box item*/}
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="vl-work-icon-bo4x-inner">
                                {/* <div className="icon">
                                    <span>
                                        <img src="/assets/img/about/vision.webp" alt="" />
                                    </span>
                                    <div className="number">2</div>
                                </div> */}
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="#">Our Vision</Link>
                                    </h4>
                                    <p className="para pt-16">To be a leading global academy in laser dentistry, known for excellence, innovation, and practical training.
                                        We help doctors transform their practice and advance their careers.</p>
                                </div>
                            </div>
                        </div>
                        {/* single box item*/}
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="vl-work-icon-bo4x-inner">
                                {/* <div className="icon">
                                    <span>
                                        <img src="/assets/img/about/values.webp" alt="" />
                                    </span>
                                    <div className="number">3</div>
                                </div> */}
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="#">Our Values</Link>
                                    </h4>
                                    <p className="para pt-16">We provide innovative, practical, and ethical laser dentistry training with continuous support.
                                        Our focus is on excellence, growth, and real-world skills for every dental professional.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/*================= Work section End =================*/}
        </>
    );
}
