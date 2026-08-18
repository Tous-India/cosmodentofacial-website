"use client";
import { useEffect } from "react";

export default function Section8() {
    useEffect(() => {
        if (typeof window !== "undefined") {
            import("bootstrap").then(({ Carousel }) => {
                document.querySelectorAll(".carousel").forEach((el) => {
                    Carousel.getOrCreateInstance(el);
                });
            });
        }
    }, []);

    return (
        <>
            {/*================= Blog section start =================*/}
            <section id="blog" className="vl-blog-area2 fix pt-100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-7 mx-auto">
                            <div className="vl-section-title2 text-center mb-60">
                                <h5 className="subtitle" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                    Upcoming Events
                                </h5>
                                <h2 className="title pt-16 text-anime-style-3">Master The Technique <br /> Lead The Change</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-6 mb-30">
                            <div id="carouselExample1" className="carousel slide" data-bs-ride="carousel">
                                <div className="carousel-inner">
                                    <div className="carousel-item active">
                                        <img src="/assets/img/slider/15.webp" className="d-block w-100" alt="slide-img1" />
                                    </div>
                                    <div className="carousel-item">
                                        <img src="/assets/img/slider/2.webp" className="d-block w-100" alt="slide-img1" />
                                    </div>
                                    <div className="carousel-item">
                                        <img src="/assets/img/slider/1.webp" className="d-block w-100" alt="slide-img2" />
                                    </div>

                                </div>
                                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample1" data-bs-slide="prev">
                                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Previous</span>
                                </button>
                                <button className="carousel-control-next" type="button" data-bs-target="#carouselExample1" data-bs-slide="next">
                                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Next</span>
                                </button>
                            </div>
                        </div>

                        <div className="col-lg-6 mb-30">
                            <div id="carouselExample2" className="carousel slide" data-bs-ride="carousel">
                                <div className="carousel-inner">
                                    <div className="carousel-item active">
                                        <img src="/assets/img/slider/17.webp" className="d-block w-100" alt="slide-img6" />
                                    </div>
                                    <div className="carousel-item">
                                        <img src="/assets/img/slider/3.webp" className="d-block w-100" alt="slide-img3" />
                                    </div>
                                    <div className="carousel-item">
                                        <img src="/assets/img/slider/4.webp" className="d-block w-100" alt="slide-img4" />
                                    </div>

                                </div>
                                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample2" data-bs-slide="prev">
                                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Previous</span>
                                </button>
                                <button className="carousel-control-next" type="button" data-bs-target="#carouselExample2" data-bs-slide="next">
                                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Next</span>
                                </button>
                            </div>
                        </div>
                    </div>


                    {/*<div className="row">
                        <div className="col-lg-6 mb-30">
                            <div id="carouselExample" className="carousel slide">
                                <div className="carousel-inner">
                                    <div className="carousel-item active">
                                        <img src="assets/img/choose/6.jpg" className="d-block w-100" alt="..." />
                                    </div>
                                    <div className="carousel-item">
                                        <img src="assets/img/choose/6.jpg" className="d-block w-100" alt="..." />
                                    </div>
                                    <div className="carousel-item">
                                        <img src="assets/img/choose/7.jpg" className="d-block w-100" alt="..." />
                                    </div>
                                </div>
                                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Previous</span>
                                </button>
                                <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Next</span>
                                </button>
                            </div>
                        </div>
                        <div className="col-lg-6 mb-30">
                            <div id="carouselExample" className="carousel slide">
                                <div className="carousel-inner">
                                    <div className="carousel-item active">
                                        <img src="assets/img/choose/7.jpg" className="d-block w-100" alt="..." />
                                    </div>
                                    <div className="carousel-item">
                                        <img src="assets/img/choose/6.jpg" className="d-block w-100" alt="..." />
                                    </div>
                                    <div className="carousel-item">
                                        <img src="assets/img/choose/6.jpg" className="d-block w-100" alt="..." />
                                    </div>
                                </div>
                                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Previous</span>
                                </button>
                                <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Next</span>
                                </button>
                            </div>
                        </div>
                    </div>*/}
                </div>
            </section>
            {/*================= Blog section End =================*/}
        </>
    );
}
