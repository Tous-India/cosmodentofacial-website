"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import Link from "next/link";

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 3,
    spaceBetween: 30,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    loop: true,
    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        575: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
    },
    navigation: {
        nextEl: ".owl-next",
        prevEl: ".owl-prev",
    },
};
export default function Section5() {
    return (
        <>
            {/*================= Team section start =================*/}
            <section id="team" className="vl-team-bg2 fix pt-100 pb-100">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="vl-team-sec-title2">
                                <div className="vl-section-title2 mb-60">

                                    <img src="/assets/img/about/dr-ujjwal.webp" alt="Dr. Ujjwal" />
                                    {/*<div className="overlay">Dr. Ujjwal Prem</div>*/}
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="vl-team-sec-title2">
                                <div className="vl-section-title2 mb-60">

                                    <h2 className="title pt-16 text-anime-style-3">Dentistry Workshops</h2>
                                    <p data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}><br />
                                        We are a dedicated team of dental professionals committed to advancing clinical excellence through comprehensive workshops focused on dental lasers and their applications across all major dental specialties—including Endodontics, Periodontics, Oral Surgery, and Prosthodontics.

                                        <br /><br /> Our programs are designed to offer a deep understanding of laser-assisted dentistry through a structured format that includes two-day interactive sessions. Each workshop comprises in-depth lectures, live demonstrations, and hands-on training, ensuring participants gain both theoretical knowledge and practical skills.

                                        <br /><br /> With a strong emphasis on evidence-based practice and clinical efficiency, our goal is to empower dental practitioners with the latest advancements in laser technology, enabling them to deliver precise, minimally invasive, and patient-friendly treatments in their respective fields.</p>
                                    
                                    <h6 className="dr-name"><br />- Dr. Ujjwal Prem</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </section>
            {/*================= Team section End =================*/}
        </>
    );
}
