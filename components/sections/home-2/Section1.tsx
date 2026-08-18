"use client";
import Link from "next/link";
import "@/node_modules/react-modal-video/css/modal-video.css";
import ModalVideo from "react-modal-video";
import { useState } from "react";

export default function Section1() {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      {/*================= Banner section start =================*/}
      <section className="vl-banner-area2 fix" id="hiddenInPhone">
        <div id="carouselExample" className="carousel slide">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <Link href="https://cosmodentofacial.com/masterclass">
                <img src="/assets/img/banner/laser-desktop-banner.webp" className="d-block w-100" alt="banner1" fetchPriority="high" />
              </Link>
            </div>
            <div className="carousel-item">
              <Link href="/general-dentistry">
                <img src="/assets/img/banner/generaldentistry-desktop-banner.webp" className="d-block w-100" alt="banner2" loading="lazy" />
              </Link>
            </div>
            <div className="carousel-item">
              <Link href="https://cosmodentofacial.com/craniofacial-trauma/">
                <img src="/assets/img/banner/trauma-desktop-banner.webp" className="d-block w-100" alt="banner3" loading="lazy" />
              </Link>
            </div>
            <div className="carousel-item">
              <Link href="https://cosmodentofacial.com/workshop">
                <img src="/assets/img/banner/implant-desktop-banner1.webp" className="d-block w-100" alt="banner4" loading="lazy" />
              </Link>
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

      </section>
      <section className="vl-banner-area2 fix" id="hiddenInDesktop">
        <div id="carouselExample3" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <Link href="https://cosmodentofacial.com/masterclass">
                <img src="/assets/img/banner/laser-mobile-banner.webp" className="d-block w-100" alt="Banner 1" fetchPriority="high" />
              </Link>
            </div>
            <div className="carousel-item">
              <Link href="/general-dentistry">
                <img src="/assets/img/banner/generaldentistry-mobile-banner.webp" className="d-block w-100" alt="Banner 2" loading="lazy" />
              </Link>
            </div>
            <div className="carousel-item">
              <Link href="https://cosmodentofacial.com/craniofacial-trauma/">
                <img src="/assets/img/banner/trauma-mobile-banner.webp" className="d-block w-100" alt="Banner 3" loading="lazy" />
              </Link>
            </div>
            <div className="carousel-item">
              <Link href="https://cosmodentofacial.com/workshop">
                <img src="/assets/img/banner/implant-mobile-banner1.webp" className="d-block w-100" alt="Banner 4" loading="lazy" />
              </Link>
            </div>
          </div>

          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample3" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>

          <button className="carousel-control-next" type="button" data-bs-target="#carouselExample3" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>

      {/*================= Banner section End =================*/}
      <ModalVideo channel="youtube" isOpen={isOpen} videoId="7e90gBu4pas" onClose={() => setOpen(false)} />
    </>
  );
}
