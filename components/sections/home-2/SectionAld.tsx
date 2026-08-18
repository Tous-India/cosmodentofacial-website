"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const aldImages = [
    { src: "/assets/img/ald/img-1.webp", alt: "33rd ALD Annual Conference & Exhibition, Las Vegas" },
    { src: "/assets/img/ald/img-4.webp", alt: "Dr. Ujjwal Prem, ALD speaker profile" },
    { src: "/assets/img/ald/img-3.webp", alt: "2026 ALD speakers featuring Dr. Ujjwal Prem" },
    { src: "/assets/img/ald/img-2.webp", alt: "2026 ALD speakers full list" },
];

export default function SectionAld() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (activeIndex === null) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setActiveIndex(null);
            if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? null : (i + 1) % aldImages.length));
            if (e.key === "ArrowLeft") setActiveIndex((i) => (i === null ? null : (i - 1 + aldImages.length) % aldImages.length));
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [activeIndex]);

    return (
        <>
            {/*================= ALD recognition section start =================*/}
            <section id="ald-recognition" className="home-ald-area fix pt-100 pb-100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <div className="vl-section-title2 text-center mb-24">
                                <h5 className="subtitle">International Recognition</h5>
                                <h2 className="title pt-16 text-anime-style-3">Speaking at ALD 2026</h2>
                                <p className="para pt-16">
                                    Dr. Ujjwal Prem has been selected among the 2026 speaker line-up of the <strong>Academy of Laser Dentistry (ALD)</strong>, presented alongside WALT and NAALT at &ldquo;The Power of Lights&rdquo; &mdash; the 33rd ALD Annual Conference &amp; Exhibition in Las Vegas, October 15&ndash;17, 2026.
                                </p>
                            </div>
                            <div className="home-ald-lecture">
                                <span className="home-ald-lecture-icon">
                                    <i className="fas fa-microphone-lines"></i>
                                </span>
                                <p>
                                    <span className="home-ald-lecture-label">Lecture Topic:</span> Photobiomodulation Therapy Using 890 nm Diode Laser in Management of Temporomandibular Joint Disorder &mdash; A Prospective Longitudinal Clinical Study
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="row pt-60">
                        {aldImages.map((image, index) => (
                            <div className="col-6 col-lg-3 col-md-6 mb-30" data-aos="fade-up" data-aos-duration={800} data-aos-delay={200 + index * 100} key={image.src}>
                                <button type="button" className="home-ald-tile" onClick={() => setActiveIndex(index)} aria-label={`View image: ${image.alt}`}>
                                    <img src={image.src} className="home-ald-tile-bg" alt="" aria-hidden="true" />
                                    <img src={image.src} className="home-ald-tile-fg" alt={image.alt} />
                                    <span className="home-ald-tile-zoom">
                                        <i className="fas fa-expand"></i>
                                    </span>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/*================= ALD recognition section End =================*/}

            {/*================= ALD image modal start =================*/}
            {mounted && activeIndex !== null && createPortal(
                <div className="home-ald-modal" onClick={() => setActiveIndex(null)}>
                    <button type="button" className="home-ald-modal-close" onClick={() => setActiveIndex(null)} aria-label="Close">
                        <i className="fas fa-xmark"></i>
                    </button>

                    <button
                        type="button"
                        className="home-ald-modal-nav home-ald-modal-prev"
                        onClick={(e) => {
                            e.stopPropagation();
                            setActiveIndex((i) => (i === null ? null : (i - 1 + aldImages.length) % aldImages.length));
                        }}
                        aria-label="Previous image"
                    >
                        <i className="fas fa-chevron-left"></i>
                    </button>

                    <div className="home-ald-modal-body" onClick={(e) => e.stopPropagation()}>
                        <img src={aldImages[activeIndex].src} alt={aldImages[activeIndex].alt} />
                        <span className="home-ald-modal-count">{activeIndex + 1} / {aldImages.length}</span>
                    </div>

                    <button
                        type="button"
                        className="home-ald-modal-nav home-ald-modal-next"
                        onClick={(e) => {
                            e.stopPropagation();
                            setActiveIndex((i) => (i === null ? null : (i + 1) % aldImages.length));
                        }}
                        aria-label="Next image"
                    >
                        <i className="fas fa-chevron-right"></i>
                    </button>
                </div>,
                document.body
            )}
            {/*================= ALD image modal End =================*/}
        </>
    );
}
