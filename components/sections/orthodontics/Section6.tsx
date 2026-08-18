"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

const testimonials = [
    {
        quote: "The hands-on sessions gave me the confidence to actually diagnose and plan cases myself instead of referring everything out.",
        name: "Dr. A. Verma",
        title: "General Dentist",
    },
    {
        quote: "I finally understand wire mechanics and bracket placement in a way that just clicked during the practical sessions.",
        name: "Dr. R. Nair",
        title: "Recent BDS Graduate",
    },
    {
        quote: "The aligner therapy module was exactly what I needed to start offering clear aligners confidently in my own practice.",
        name: "Dr. S. Iyer",
        title: "General Dentist",
    },
    {
        quote: "Retention protocols were something I always struggled with — this programme finally gave me a clear, reliable framework.",
        name: "Dr. K. Bhatt",
        title: "General Dentist",
    },
];

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 2.5,
    spaceBetween: 30,
    autoplay: {
        delay: 3500,
        disableOnInteraction: false,
    },
    loop: true,
    pagination: {
        clickable: true,
        el: ".ortho-testimonial-dots",
    },
    breakpoints: {
        320: {
            slidesPerView: 1.15,
        },
        768: {
            slidesPerView: 2.5,
        },
    },
};

export default function Section6() {
    return (
        <>
            {/*================= Testimonials start =================*/}
            <section className="ortho-testimonials">
                <div className="container">
                    <span className="ortho-eyebrow-tag ortho-eyebrow-center">Testimonials</span>
                    <h2 className="ortho-block-title">What Fellow Clinicians Are Saying</h2>

                    <Swiper {...swiperOptions} className="ortho-testimonial-swiper">
                        {testimonials.map((testimonial) => (
                            <SwiperSlide key={testimonial.name}>
                                <div className="ortho-testimonial-card">
                                    <i className="fas fa-quote-left ortho-testimonial-quote"></i>
                                    <p className="ortho-testimonial-text">{testimonial.quote}</p>
                                    <div className="ortho-testimonial-author">
                                        <span className="ortho-testimonial-avatar">{testimonial.name.charAt(4)}</span>
                                        <div>
                                            <span className="ortho-testimonial-name">{testimonial.name}</span>
                                            <span className="ortho-testimonial-title">{testimonial.title}</span>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <div className="ortho-testimonial-dots"></div>
                </div>
            </section>
            {/*================= Testimonials End =================*/}
        </>
    );
}
