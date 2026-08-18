"use client";
import { useState } from "react";
import "@/node_modules/react-modal-video/css/modal-video.css";
import ModalVideo from "react-modal-video";
import Link from "next/link";
export default function Section2() {
// export default function Section2({ background }: { background: string }) {
//     const [isOpen, setOpen] = useState(false);
    return (
        <>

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
            
            {/*================= Choose us section start =================*/}
            {/* <section className={`${background} fix pt-100 pb-70`}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 mb-30">
                            <div className="vl-about-thm4b-inner mr-30">
                                <img className="w-100" src="assets/img/about/vl-about-inner1.1.png" alt="" />
                                <div className="vl-video-pla4y">
                                    <div className="popup-video" onClick={() => setOpen(true)}>
                                        <span>
                                            <i className="fa-solid fa-play" />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 mb-30">
                            <div className="vl-choose-us-inner-content"> */}
                                {/* section title */}
                                {/* <div className="vl-section-title">
                                    <h5 className="subtitle">Why Choose us</h5>
                                    <h2 className="title text-anime-style-3 pt-16 pb-12 mr-20">Top Reason To Trust Us with Your Smile Every Smile</h2>
                                    <p className="para pb-32">We’re dedicated to providing exceptional dental care with a personal touch. Our team of experienced professionals combines advanced technology.</p>
                                </div> */}
                                {/* line progress bar item*/}
                                {/* <div className="vl-bar-single-item">
                                    <h4 className="title">Endodontic Equiqment</h4>
                                    <div id="bar1" className="progress barfiller" role="progressbar" aria-label="Endodontic Equiqment" aria-valuenow={86} aria-valuemin={0} aria-valuemax={100}>
                                        <div className="progress-bar fill" style={{ width: "86%" }}></div>
                                    </div>
                                </div> */}
                                {/* line progress bar item*/}
                                {/* <div className="vl-bar-single-item">
                                    <h4 className="title">Operatory Cabinetry</h4>
                                    <div id="bar2" className="progress barfiller" role="progressbar" aria-label="Operatory Cabinetry" aria-valuenow={90} aria-valuemin={0} aria-valuemax={100}>
                                        <div className="progress-bar fill" style={{ width: "90%" }}></div>
                                    </div>
                                </div> */}
                                {/* line progress bar item*/}
                                {/* <div className="vl-bar-single-item">
                                    <h4 className="title">Surgical Microscopes</h4>
                                    <div id="bar3" className="progress barfiller" role="progressbar" aria-label="Surgical Microscopes" aria-valuenow={90} aria-valuemin={0} aria-valuemax={100}>
                                        <div className="progress-bar fill" style={{ width: "90%" }}></div>
                                    </div>
                                </div> */}
                                {/* line progress bar item*/}
                                {/* <div className="vl-bar-single-item">
                                    <h4 className="title">Dental Operatory Lights</h4>
                                    <div id="bar4" className="progress barfiller" role="progressbar" aria-label="Dental Operatory Lights" aria-valuenow={90} aria-valuemin={0} aria-valuemax={100}>
                                        <div className="progress-bar fill" style={{ width: "90%" }}></div>
                                    </div>
                                </div> */}
                                {/* btn */}
                                {/* ? */}
            {/*================= Choose us section start =================*/}
            {/* <ModalVideo channel="youtube" videoId="vR24qT-I5ko" isOpen={isOpen} onClose={() => setOpen(false)} /> */}
        </>
    );
}
