export default function Section4() {
    return (
        <>
            {/*================= Work section start =================*/}
            <section id="work" className="vl-work-area fix pt-100 pb-70">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 mx-auto">
                            <div className="vl-section-title2 text-center mb-60">
                                
                                <h5 className="subtitle" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                    Why Choose Us?
                                </h5>
                                <h2 className="title pt-16 text-anime-style-3">Expert Training, Real-World Skills</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-6 mb-30" data-aos="fade-right" data-aos-duration={800} data-aos-delay={300}>
                            <div className="vl-work-tab2 ml-30">
                                <div className="nav flex-column nav-pills" id="v-pills-tab" role="tablist" aria-orientation="vertical">
                                    <div className="nav-link active" id="v-pills-home-tab" data-bs-toggle="pill" data-bs-target="#v-pills-home" role="tab" aria-controls="v-pills-home" aria-selected="true">
                                        {/* icon box */}
                                        <div className="vl-tab-icon-box">
                                            <div className="content">
                                                <h4 className="title pb-16">Expert-Led Training</h4>
                                                <p className="para">Learn from Dr. Ujjwal Prem, a renowned Oral and Maxillofacial Surgeon, and other industry experts with years of hands-on experience in laser dentistry.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="nav-link" id="v-pills-profile-tab" data-bs-toggle="pill" data-bs-target="#v-pills-profile" role="tab" aria-controls="v-pills-profile" aria-selected="false">
                                        {/* icon box */}
                                        <div className="vl-tab-icon-box">
                                            <div className="content">
                                                <h4 className="title pb-16">Hands-On Experience</h4>
                                                <p className="para">Gain real-world, practical training with state-of-the-art FDA-approved laser technology, including the 980nm Diode Laser, CO2 Laser and ERB Laser for skills you can apply immediately.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="nav-link" id="v-pills-messages-tab" data-bs-toggle="pill" data-bs-target="#v-pills-messages" role="tab" aria-controls="v-pills-messages" aria-selected="false">
                                        {/* icon box */}
                                        <div className="vl-tab-icon-box">
                                            <div className="content">
                                                <h4 className="title pb-16">Personalized Learning</h4>
                                                <p className="para">Enjoy small class sizes for personalized attention, ensuring you get the support you need to master advanced laser techniques.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="nav-link" id="v-pills-settings-tab" data-bs-toggle="pill" data-bs-target="#v-pills-settings" role="tab" aria-controls="v-pills-settings" aria-selected="false">
                                        {/* icon box */}
                                        <div className="vl-tab-icon-box">
                                            <div className="content">
                                                <h4 className="title pb-16">Comprehensive Certification</h4>
                                                <p className="para">Our courses provide recognized certification, helping you advance your career and stay ahead in the rapidly evolving field of dental technology.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 mb-30">
                            <div className="vl-tab-content-block" data-aos="fade-left" data-aos-duration={800} data-aos-delay={300}>
                                {/* shape */}
                                <div className="shape">
                                    {/* <img className="circle" src="#" alt="img" /> */}
                                </div>
                                <div className="tab-content" id="v-pills-tabContent">
                                    <div className="tab-pane fade show active" id="v-pills-home" role="tabpanel" aria-labelledby="v-pills-home-tab" tabIndex={0}>
                                        <div className="vl-tab-thumb reveal image-anime">
                                            <img className="w-100 br-30" src="/assets/img/choose/1.webp" alt="expert-led-training" />
                                        </div>
                                    </div>
                                    <div className="tab-pane fade" id="v-pills-profile" role="tabpanel" aria-labelledby="v-pills-profile-tab" tabIndex={0}>
                                        <div className="vl-tab-thumb reveal image-anime">
                                            <img className="w-100 br-30" src="/assets/img/choose/2.webp" alt="hands-on-experience" />
                                        </div>
                                    </div>
                                    <div className="tab-pane fade" id="v-pills-messages" role="tabpanel" aria-labelledby="v-pills-messages-tab" tabIndex={0}>
                                        <div className="vl-tab-thumb reveal image-anime">
                                            <img className="w-100 br-30" src="/assets/img/choose/3.webp" alt="personalized-learning" />
                                        </div>
                                    </div>
                                    <div className="tab-pane fade" id="v-pills-settings" role="tabpanel" aria-labelledby="v-pills-settings-tab" tabIndex={0}>
                                        <div className="vl-tab-thumb reveal image-anime">
                                            <img className="w-100 br-30" src="/assets/img/choose/4.webp/" alt="comprehensive-certification" />
                                        </div>
                                    </div>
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
