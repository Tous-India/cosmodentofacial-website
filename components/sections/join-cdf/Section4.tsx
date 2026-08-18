"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

const swiperOptions = {
  modules: [Autoplay],
  slidesPerView: 3,
  spaceBetween: 30,
  autoplay: {
    delay: 2500,  // Time between slides in ms
    disableOnInteraction: false,  // Keep autoplay even after interaction
  },
  loop: true,  // Enable looping for continuous slide
  breakpoints: {
    320: {
      slidesPerView: 1,  // 1 slide per view on small screens
      spaceBetween: 30,
    },
    575: {
      slidesPerView: 1,  // 1 slide per view on medium screens
      spaceBetween: 30,
    },
    767: {
      slidesPerView: 1,  // 1 slide per view on larger mobile screens
      spaceBetween: 30,
    },
    991: {
      slidesPerView: 2,  // 2 slides per view on tablets
      spaceBetween: 30,
    },
    1199: {
      slidesPerView: 3,  // 3 slides per view on desktop
      spaceBetween: 30,
    },
    1350: {
      slidesPerView: 3,  // Maintain 3 slides on very large screens
      spaceBetween: 30,
    },
  },
};

export default function Section4() {
  return (
    <>
      {/*================= Brand section start =================*/}
      <section className="vl-brand-area-inner fix pt-70 pb-70" id="testimonials">
        <div className="container">
          <div className="row">
            <div className="vl-brand-iner-title">
              <h5 className="subtitle text-center">Testimonials</h5>
              <h3 className="title text-center">What Our Clients Say</h3>
            </div>
          </div>
          <div className="row mt-4 d-flex">
            {/* Swiper Component for 3 Testimonials */}
            <Swiper {...swiperOptions} className="swiper-container">
              <SwiperSlide>
                <div className="testimonial-one__single">
                  <div className="testimonial-one__icon-quote">
                    <img src="assets/images/icon/icon-quote.png" alt="" />
                  </div>
                  <div className="testimonial-one__single-inner">
                    <div className="testimonial-one__rating">
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                    </div>
                    <p className="testimonial-one__text-2">
                      As Dr. Ujjwal’s mentor, I’ve seen his passion grow. His
                      teaching blends expertise with a friendly approach, making
                      techniques easy to grasp.
                    </p>
                    <div className="testimonial-one__client-info">
                      <div className="testimonial-one__client-img"></div>
                      <div className="testimonial-one__content">
                        <h3 className="testimonial-one__client-name">
                          Prof. R. Sharma
                        </h3>
                        <p className="testimonial-one__client-sub-title">
                          Mentor &amp; Laser Dentistry Expert
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="testimonial-one__single">
                  <div className="testimonial-one__icon-quote">
                    <img src="assets/images/icon/icon-quote.png" alt="" />
                  </div>
                  <div className="testimonial-one__single-inner">
                    <div className="testimonial-one__rating">
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                    </div>
                    <p className="testimonial-one__text-2">
                      Within a month, I expanded services, improved comfort, boosted acceptance, and increased patient satisfaction—easily covering my investment many times over.
                    </p>
                    <div className="testimonial-one__client-info">
                      <div className="testimonial-one__client-img"></div>
                      <div className="testimonial-one__content">
                        <h3 className="testimonial-one__client-name">
                          Dr. M. Reddy
                        </h3>
                        <p className="testimonial-one__client-sub-title">
                          COSMETIC DENTIST
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="testimonial-one__single">
                  <div className="testimonial-one__icon-quote">
                    <img src="assets/images/icon/icon-quote.png" alt="" />
                  </div>
                  <div className="testimonial-one__single-inner">
                    <div className="testimonial-one__rating">
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                    </div>
                    <p className="testimonial-one__text-2">
                      The institute's world-class facilities and hands-on,
                      evidence-based modules gave me the skills and confidence to
                      offer laser treatments to my patients.
                    </p>
                    <div className="testimonial-one__client-info">
                      <div className="testimonial-one__client-img"></div>
                      <div className="testimonial-one__content">
                        <h3 className="testimonial-one__client-name">
                          Dr. S. Kapoor
                        </h3>
                        <p className="testimonial-one__client-sub-title">
                          FORMER TRAINEE
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="testimonial-one__single">
                  <div className="testimonial-one__icon-quote">
                    <img src="assets/images/icon/icon-quote.png" alt="" />
                  </div>
                  <div className="testimonial-one__single-inner">
                    <div className="testimonial-one__rating">
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                      <span className="fa fa-star"></span>
                    </div>
                    <p className="testimonial-one__text-2">
                      Cosmodentofacial’s training boosted my confidence with hands-on experience, expert instructors, advanced techniques, and valuable insights.
                    </p>
                    <div className="testimonial-one__client-info">
                      <div className="testimonial-one__client-img"></div>
                      <div className="testimonial-one__content">
                        <h3 className="testimonial-one__client-name">
                          Dr. Anup Singh
                        </h3>
                        <p className="testimonial-one__client-sub-title">
                          Laser Dentistry Specialist
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </section>
      {/*================= Brand section End =================*/}
    </>
  );
}
