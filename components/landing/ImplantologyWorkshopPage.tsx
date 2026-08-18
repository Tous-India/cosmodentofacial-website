"use client";

import { useEffect } from "react";

const VENDOR_SCRIPTS = [
            "/lp/implantology-workshop/assets/vendors/jquery/jquery-3.6.0.min.js",
            "/lp/implantology-workshop/assets/vendors/bootstrap/js/bootstrap.bundle.min.js",
            "/lp/implantology-workshop/assets/vendors/jarallax/jarallax.min.js",
            "/lp/implantology-workshop/assets/vendors/jquery-ajaxchimp/jquery.ajaxchimp.min.js",
            "/lp/implantology-workshop/assets/vendors/jquery-appear/jquery.appear.min.js",
            "/lp/implantology-workshop/assets/vendors/jquery-circle-progress/jquery.circle-progress.min.js",
            "/lp/implantology-workshop/assets/vendors/jquery-magnific-popup/jquery.magnific-popup.min.js",
            "/lp/implantology-workshop/assets/vendors/jquery-validate/jquery.validate.min.js",
            "/lp/implantology-workshop/assets/vendors/nouislider/nouislider.min.js",
            "/lp/implantology-workshop/assets/vendors/odometer/odometer.min.js",
            "/lp/implantology-workshop/assets/vendors/swiper/swiper.min.js",
            "/lp/implantology-workshop/assets/vendors/tiny-slider/tiny-slider.min.js",
            "/lp/implantology-workshop/assets/vendors/wnumb/wNumb.min.js",
            "/lp/implantology-workshop/assets/vendors/wow/wow.js",
            "/lp/implantology-workshop/assets/vendors/isotope/isotope.js",
            "/lp/implantology-workshop/assets/vendors/countdown/countdown.min.js",
            "/lp/implantology-workshop/assets/vendors/owl-carousel/owl.carousel.min.js",
            "/lp/implantology-workshop/assets/vendors/bxslider/jquery.bxslider.min.js",
            "/lp/implantology-workshop/assets/vendors/bootstrap-select/js/bootstrap-select.min.js",
            "/lp/implantology-workshop/assets/vendors/vegas/vegas.min.js",
            "/lp/implantology-workshop/assets/vendors/jquery-ui/jquery-ui.js",
            "/lp/implantology-workshop/assets/vendors/timepicker/timePicker.js",
            "/lp/implantology-workshop/assets/vendors/circleType/jquery.circleType.js",
            "/lp/implantology-workshop/assets/vendors/circleType/jquery.lettering.min.js",
            "/lp/implantology-workshop/assets/vendors/sidebar-content/jquery-sidebar-content.js",
            "/lp/implantology-workshop/assets/vendors/twenty-twenty/twentytwenty.js",
            "/lp/implantology-workshop/assets/vendors/twenty-twenty/jquery.event.move.js",
            "/lp/implantology-workshop/assets/vendors/nice-select/jquery.nice-select.min.js",
            "/lp/implantology-workshop/assets/js/mellis.js",
];

export default function ImplantologyWorkshopPage() {
    useEffect(() => {
        const cleanups: Array<() => void> = [];
        let cancelled = false;

        // ---- Hero video: default muted, tap to toggle, autoplay while in view ----
        const video = document.getElementById("myVideo") as HTMLVideoElement | null;
        const muteIcon = document.getElementById("muteIcon");
        let observer: IntersectionObserver | undefined;

        if (video) {
            video.muted = true;

            if (muteIcon) {
                const toggleMute = () => {
                    video.muted = !video.muted;
                    muteIcon.textContent = video.muted ? "\u{1F507}" : "\u{1F50A}";
                };
                muteIcon.addEventListener("click", toggleMute);
                cleanups.push(() => muteIcon.removeEventListener("click", toggleMute));
            }

            observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.intersectionRatio > 0.2) {
                            video.play().catch(() => {
                                /* autoplay blocked by the browser */
                            });
                        } else if (entry.intersectionRatio === 0) {
                            video.pause();
                        }
                    });
                },
                { threshold: [0, 0.2, 1] }
            );
            observer.observe(video);
            cleanups.push(() => observer?.disconnect());
        }

        // ---- Floating CTA bars appear after 30s ----
        const floatTimer = window.setTimeout(() => {
            document.querySelector(".floating-container")?.classList.add("show");
            document.querySelector(".floating-container-phone")?.classList.add("show");
        }, 30000);
        cleanups.push(() => window.clearTimeout(floatTimer));

        // ---- Countdown ----
        const end = new Date("November 21, 2025 23:59:59").getTime();
        const countdownTimer = window.setInterval(() => {
            const el = document.querySelector(".phone-timer");
            if (!el) return;
            const diff = end - Date.now();
            if (diff < 0) {
                el.textContent = "Workshop is over!";
                window.clearInterval(countdownTimer);
                return;
            }
            const d = Math.floor(diff / 86400000);
            const h = Math.floor((diff % 86400000) / 3600000);
            const m = Math.floor((diff % 3600000) / 60000);
            const s = Math.floor((diff % 60000) / 1000);
            el.textContent = `${d}d ${h}h ${m}m ${s}s`;
        }, 1000);
        cleanups.push(() => window.clearInterval(countdownTimer));

        // ---- Vendor scripts (must load in order - all are jQuery plugins) ----
        const loadScript = (src: string) =>
            new Promise<void>((resolve) => {
                if (document.querySelector(`script[data-lp="${src}"]`)) return resolve();
                const s = document.createElement("script");
                s.src = src;
                s.async = false;
                s.dataset.lp = src;
                s.onload = () => resolve();
                s.onerror = () => resolve(); // keep going - one bad plugin shouldn't kill the page
                document.body.appendChild(s);
            });

        (async () => {
            for (const src of VENDOR_SCRIPTS) {
                if (cancelled) return;
                await loadScript(src);
            }
            if (cancelled) return;
            // mellis.js registers its sliders inside `$(window).on("load")`. That event
            // already fired long before this effect ran, so replay it to trigger init.
            window.dispatchEvent(new Event("load"));
        })();

        return () => {
            cancelled = true;
            cleanups.forEach((fn) => fn());
        };
    }, []);

    return (
        <>
              <div className="page-wrapper">

                <header>
                  {/* <span class="header-line">If you want to discover your unique style in laser dentistry, this course is for YOU!</span> */}
                   {/* <p class="header-line text-white">Hurry! <b style="color:red;">only 20 seats left</b> for this exclusive laser dentistry masterclass 
                   <span class="phone-timer"></span> </p> */}
                   <p className="header-line text-white">Hurry up! for this exclusive dental implantology workshop 
                   <span className="phone-timer"></span> </p>
        
                
                  <a href="https://rzp.io/rzp/P3KSlhT" className="register-now-btn" id="hiddenInPhone">Register Now</a>
                </header>
                <div className="stricky-header stricked-menu main-menu">
                  <div className="sticky-header__content"></div>

                  {/* /.sticky-header__content */}
                </div>{/* /.stricky-header */}

                {/*Welcome One Start*/}
                {/* <section class="welcome-one">
                  <div class="container">
                    <div class="row">
                      <div class="col-xl-7 col-lg-6">
                        <div class="welcome-one__right">
                          <div class="section-title text-left">

                            <span class="section-title__tagline">Academy Of Cosmodentofacial</span>
                            <p class="rating"> <u> 4.7 </u> &nbsp;
                              <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                              <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                              <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                              <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                              <i class="fa-solid fa-star-half-stroke" style="color: #FFD43B;"></i>
                            </p>
                
                            <h2 class="section-title__title" id="main-heading" style="color:#342005;">“<b style="font-family:'Montserrat', sans-serif;">Upskill. Uplift. Upgrade Your Practice.</b>”
                            </h2>
                          </div>

                          <div class="glassPoints">
                            <p class="glassPoints hook-point" style="">Learn to attract high-value implant patients through precision and trust.</p>
                             <p class="glassPoints" style="font-size: 18px; margin-bottom: .6rem;">In the
                              workshop, you'll learn <b>3 secrets</b> :</p> 
                            <ul>
                              <li>How to simplify complex implant cases with confidence and precision?</li>
                              <li>How to achieve predictable, long-lasting implant success every time?</li>
                              <li>How to grow your implant practice and attract premium patients?</li>
                            </ul>
                          </div>
                          <div class="" style="display:flex; ">
                            <ul class="welcome-one__points list-unstyled" style="border-right:1px solid #80808069;">
                              <li>
                                <div class="text" style="margin-right: 2rem;">
                                  <h4 style="font-weight: 700; font-size: 2.5rem; font-family: Calibri, sans-serif; ">₹45,000</h4>
                                  <p style="font-family: Calibri, sans-serif;"><s>₹79,999</s></p>
                                  <p style="color: red; font-size: .8rem; line-height:1.1rem; font-weight: 700; " class="text-blink">
                                    Valid Till 21st October !</p>
                                </div>
                              </li>
                            </ul>
                            <ul class="list-unstyled venueSection">
                              <li><i class="fa-solid fa-calendar-days"></i>31st October to 2nd November, 2025</li>
                              <li><i class="fa-solid fa-clock"></i>10:00 AM to 5:00 PM</li>
                              <li><i class="fa-solid fa-home"></i>Venue : Alwar</li>
                            </ul>
                          </div>
                          <div class="">
                            <div class="welcome-one__btn-box">
                              <a href="https://rzp.io/rzp/P3KSlhT" class="welcome-one__btn thm-btn">Book Now</a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="col-xl-5 col-lg-6">
                        <div class="welcome-one__left">
                          <div class="welcome-one__img-box wow" data-wow-delay="100ms" data-wow-duration="2500ms">
                            <div  class="welcome-one__img videoForOnlyLaptop" style="overflow:hidden;">
                              <img src="assets/cosmo-img/dr.png" alt="">
                 
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section> */}
                <section className="">
                  <a href="https://rzp.io/rzp/P3KSlhT"><img src="/lp/implantology-workshop/assets/cosmo-img/desktop-banner-new.jpg" alt="" id="hiddenInPhone" style={{ width: "100%", height: "auto" }} /></a>

                  <a href="https://rzp.io/rzp/P3KSlhT"><img src="/lp/implantology-workshop/assets/cosmo-img/mobile-banner-new.jpg" alt="" id="hiddenInDesktop" style={{ width: "100%", height: "auto" }} /></a>
      
                </section>
                {/*Welcome One End*/}


                <section className="services-details-one">
                  <div className="instagram__title">
                    <div className="section-title text-center">
                      <span id="realStruggle" className="section-title__tagline">Workshop Highlights</span>
                      <h2 className="section-title__title" style={{ fontSize: "18px", lineHeight: "1.5rem", padding: "0px 20px" }}>From basics to pro
                        tips — everything you need to know.</h2>
                    </div>
                  </div>
                  <div className="container">
                    <div className="services-details-one__massages">
                      <div className="row">

                        <div className="col-xl-6 col-lg-6 col-md-6">
                          <div className="services-details-one__massages-left">
                            <div className="highlight-section">
                               <div className="whatGet">
                                {/* <h4>What You’ll Get</h4> */}
                                <ul>
                                  <li>Live Surgery Demonstrations – Watch real full-mouth implant cases performed by Dr. Ujjwal Prem.</li>
                                  <li>Hands-On Practice – Learn implant placement, sinus lift, and prosthetic loading under expert guidance.</li>
                                  <li>Advanced Techniques – Master All-on-4 / All-on-6, pterygoid implants & ridge augmentation.</li>
                                  <li>Simplified Prosthetic Protocols – From impression to final prosthesis with digital integration.</li>
                                  <li>Direct Mentorship – Small batch training for personalized attention and one-on-one learning.</li>
                                </ul>
                              </div> 
                  
                            </div>
                          </div>
                        </div>
                        <div className="col-xl-6 col-lg-6 col-md-6">
                          <div className="services-details-one__massages-right">
                            <div id="highlight-video" className="services-details-one__massages-img videoForOnlyLaptop" style={{ overflow: "hidden" }}>
                              <img src="/lp/implantology-workshop/assets/cosmo-img/workshop-highlights.png" alt="" />
                            </div>
                          </div>
                        </div>
            
                      </div>
                    </div>
                  </div>
                </section>



                 <section className="workshop-card">
                  <div className="container">
                    <div className="section-title text-center">
                      <span id="realStruggle" className="section-title__tagline">3-Day Transformative Journey in Implantology</span>
                      <h2 style={{ fontSize: "18px", lineHeight: "1.5rem" }} className="section-title__title" id="struggling-laser">Deep dive into theory, surgical mastery & prosthetic excellence — <br />
                          guided live and hands-on under expert mentorship.</h2>
                    </div>
                    <div className="row">
                      {/*Services One Single Start*/}
                      <div className="col-xl-4 col-lg-4 wow fadeInUp" data-wow-delay="100ms">
                        <div className="services-one__single class" id="threeDaysWorkshop">
                          <div className="services-one__single-inner">
                            <h2><span className="before">Day 1 – Foundation </span> & Surgical Blueprint</h2>
                            <p>Lay the groundwork for clinical confidence</p>
                            {/* <h4>What You'll Learn:</h4> */}
                            <ul>
                              <li>Principles of modern implantology & patient selection</li>
                              <li>Understanding osseointegration and implant biomechanics</li>
                              <li>Radiographic analysis (CBCT planning & virtual implant placement)</li>
                              <li>Flap design techniques and suturing excellence</li>
                              <li>Hands-On: Suturing & Basic Implant Placement on Models</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="col-xl-4 col-lg-4 wow fadeInUp" id="arrowIcon" data-wow-delay="100ms">
                        <div className="services-one__single class" id="threeDaysWorkshop">
                          <div className="services-one__single-inner">
                            <h2> <span className="center">Day 2 – Surgical</span> Excellence in Action</h2>
                            <p>Step into the operating zone</p>
                            {/* <h4>What You'll Learn:</h4> */}
                            <ul>
                              <li>Sinus lift techniques (direct & indirect) — step-by-step mastery</li>
                              <li>Ridge augmentation & bone grafting protocols</li>
                              <li>Introduction to pterygoid implants — expanding your treatment range</li>
                              <li>LIVE Surgery by Dr. Ujjwal Prem: Full-Mouth Rehabilitation using All-on-4 / All-on-6 Protocol</li>
                              <li>Hands-On: Sinus Lift & Ridge Split Practice</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="col-xl-4 col-lg-4 wow fadeInUp" id="arrowIcon" data-wow-delay="100ms">
                        <div className="services-one__single class" id="threeDaysWorkshop">
                          <div className="services-one__single-inner">
                            <h2> <span className="after">Day 3 – Prosthetics,</span> Digital Workflow & Complications</h2>
                            <p>Turn surgical success into prosthetic excellence</p>
                            {/* <h4>What You'll Learn:</h4> */}
                            <ul>
                              <li>Step-by-step prosthetic protocols in implant dentistry</li>
                              <li>All-on-4 / All-on-6 prosthetic loading & occlusion design</li>
                              <li>Integrating digital dentistry for precision and predictability</li>
                              <li>Managing complications & revision strategies</li>
                              <li>Live Demo: Prosthetic Loading & Multi-Unit Abutments</li>
                              {/* <li>Interactive Case Discussions + Q/A with Dr. Ujjwal Prem</li> */}
                            </ul>
                          </div>
                        </div>
                      </div>
                      {/*Services One Single End*/}
                    </div>
                  </div>
                </section>



                {/*Instagram Start*/}
                {/* <section class="instagram" style="margin-top: 8rem;">
                  <div class="container">
                    <div class="row">
                      <div class="col-xl-2 col-lg-4 col-md-6">
                        <div class="instagram__single">
                          <div class="instagram__img">
                            <img src="assets/makeupImgs/img43.jpg" alt="">
                            <div class="instagram__img-icon">
                              <a href="#"><span class="fab fa-instagram"></span></a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="col-xl-2 col-lg-4 col-md-6">
                        <div class="instagram__single">
                          <div class="instagram__img">
                            <img src="assets/makeupImgs/img44.jpg" alt="">
                            <div class="instagram__img-icon">
                              <a href="#"><span class="fab fa-instagram"></span></a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="col-xl-2 col-lg-4 col-md-6">
                        <div class="instagram__single">
                          <div class="instagram__img">
                            <img src="assets/makeupImgs/img45.jpg" alt="">
                            <div class="instagram__img-icon">
                              <a href="#"><span class="fab fa-instagram"></span></a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="col-xl-2 col-lg-4 col-md-6">
                        <div class="instagram__single">
                          <div class="instagram__img">
                            <img src="assets/makeupImgs/img48.jpg" alt="">
                            <div class="instagram__img-icon">
                              <a href="#"><span class="fab fa-instagram"></span></a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="col-xl-2 col-lg-4 col-md-6">
                        <div class="instagram__single">
                          <div class="instagram__img">
                            <img src="assets/makeupImgs/img49.jpg" alt="">
                            <div class="instagram__img-icon">
                              <a href="#"><span class="fab fa-instagram"></span></a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="col-xl-2 col-lg-4 col-md-6">
                        <div class="instagram__single">
                          <div class="instagram__img">
                            <img src="assets/makeupImgs/img50.jpg" alt="">
                            <div class="instagram__img-icon">
                              <a href="#"><span class="fab fa-instagram"></span></a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>


                  </div>
                </section> */}
                {/*Instagram End*/}

                {/*Services One Start*/}
                <section className="services-one" style={{ marginTop: "2rem" }}>
                  <div className="container">
                    <div className="section-title text-center">
                      <span id="realStruggle" className="section-title__tagline">Problems & The Solution</span>
                      <h2 style={{ fontSize: "18px", lineHeight: "1.5rem" }} className="section-title__title" id="struggling-laser">
                        Struggling with dental implants? You’re not alone — this workshop
                        <br /> will take you from confusion to clinical confidence.</h2>
                    </div>
                    <div className="row">
                      {/*Services One Single Start*/}
                      <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay="100ms">
                        <div className="services-one__single afterclass" id="beforeAfterMasterclass">
                          <div className="services-one__single-inner">
                            <h2><span className="before">Before</span> the Workshop</h2>
                            <ul>
                              <li>Implant cases feel complex and time-consuming.</li>
                              <li>Limited hands-on experience and uncertainty with advanced techniques.</li>
                              <li>Difficulty in managing complications and patient expectations.</li>
                              <li>Relying on theoretical knowledge without clinical confidence.</li>
                              <li>Feeling stuck and unsure how to scale your implant practice.</li>
                              {/* <li>Fear of drills, blood, and pain during dental procedures.</li>
                              <li>Traditional procedures result in long recovery times, swelling, and discomfort.</li>
                              <li>Dentists are restricted by traditional tools and struggle to stand out.</li>
                              <li>Traditional surgeries are time-consuming and tiring.</li>
                              <li>Struggling to differentiate from competitors and attract high-value patients.</li> */}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* <div class="arrowIcon">
            
                      </div> */}
                      <div className="col-xl-6 col-lg-6 wow fadeInUp" id="arrowIcon" data-wow-delay="100ms">
                        {/* <div class="afterIcon">
                          <img src="assets/cosmo-img/arrow.png" alt="after-icon">
                        </div> */}
                        <div className="services-one__single afterclass" id="beforeAfterMasterclass">
                          <div className="services-one__single-inner">
                            <h2> <span className="after">After</span> the Workshop</h2>
                            <ul>
                              <li>Place implants with precision and confidence using guided protocols.</li>
                              <li>Perform sinus lifts, pterygoid, and full-mouth rehabilitation with ease.</li>
                              <li>Simplify prosthetic workflows and deliver predictable results.</li>
                              <li>Handle complex cases independently and professionally.</li>
                              <li>Build a reputation as a skilled implantologist trusted by patients.</li>
                              {/* <li>Laser technology provides painless, vibration-free treatments reducing anxiety.</li>
                              <li>Laser treatments promote faster healing, less swelling.</li>
                              <li>Laser dentistry delivers high-tech solutions for differentiation.</li>
                              <li>Laser procedures are faster and require no suturing, improving efficiency.</li>
                              <li>Laser dentistry enhances brand reputation, attracting high-value patients and boosting retention.</li> */}
                            </ul>
                          </div>
                        </div>
                      </div>
                      {/*Services One Single End*/}
                    </div>
                  </div>
                </section>
                {/*Services One End*/}


                {/*Before And After Start*/}

                {/* <section class="before-and-after">
                  <div class="container">
                    <div class="section-title text-center">
                      <span id="realStruggle" class="section-title__tagline">Collabs & Featured On</span>
                      <h2 class="section-title__title" style="font-size: 18px; line-height: 1.5rem;">At Cosmodentofacial Academy, we offer Aricam Laser Equipment, <br>delivering precision and efficiency for comfortable, effective procedures.</h2>
          
                    </div>
                    <div class="instagram-two__bottom">
                      <div class="feature-img" >
                        <div class="col">
                          <img src="assets/cosmo-img/m1.webp" alt="">
                        </div>
                        <div class="col">
                          <img src="assets/cosmo-img/m2.png" alt="">
                        </div>
                        <div class="col">
                          <img src="assets/cosmo-img/m3.png" alt="">
                        </div>
                      </div>-*/}
                      {/* <div class="instagram-two__carousel thm-owl__carousel owl-theme owl-carousel" data-owl-options='{
                                    "items": 1,
                                    "margin": 0,
                                    "smartSpeed": 700,
                                    "loop":true,
                                    "autoplay": 6000,
                                    "nav":true,
                                    "dots":false,
                                    "navText": ["<span class=\"icon-left-arrow\"></span>","<span class=\"icon-right-arrow\"></span>"],
                                    "responsive":{
                                        "0":{
                                            "items":1
                                        },
                                        "768":{
                                            "items":3
                                        },
                                        "992":{
                                            "items": 4
                                        },
                                        "1200":{
                                            "items": 5
                                        }
                                    }
                                }'>
                        <div class="item">
                          <div class="instagram-two__single">
                            <div class="instagram-two__img">
                              <img src="assets/cosmo-img/m1.webp" alt="">
                  
                            </div>
                          </div>
                        </div>
                        <div class="item">
                          <div class="instagram-two__single">
                            <div class="instagram-two__img">
                              <img src="assets/cosmo-img/m2.png" alt="">
                  
                            </div>
                          </div>
                        </div>
                        <div class="item">
                          <div class="instagram-two__single">
                            <div class="instagram-two__img">
                              <img src="assets/cosmo-img/m3.png" alt="">
                  
                            </div>
                          </div>
                        </div>
                      </div> */}
                    {/*</div>
                  </div>
                </section> */}
                {/*Before And After End*/}


                <section className="services-one">
                  <div className="container">
                    <div className="section-title text-center">
                      <span id="realStruggle" className="section-title__tagline">Why Join This Workshop?</span>
                      {/* <h2 class="section-title__title" style="font-size: 18px; line-height: 1.5rem;">We Don’t Just Teach Laser Dentistry, We Help You Master It.</h2> */}
                      <h2 className="section-title__title" style={{ fontSize: "18px", lineHeight: "1.5rem" }}>When it comes to mastering dental implantology, not all workshops are created equal. <br />
            This 3-day intensive training is built to give you the knowledge, confidence, <br /> and clinical skills that translate directly into real-world success.</h2>
                      {/* <h2 style="font-size: 1.2rem; line-height: 1.5rem;" class="section-title__title">You’re not alone! Women
                        everywhere experience these struggles, <br> and that’s exactly why we created this masterclass.</h2> */}
                    </div>


                    <div className="row" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {/*Services One Single Start*/}
                      <div className="col-xl-4 col-lg-4 wow fadeInUp" data-wow-delay="100ms">
                        <div className="services-one__single" id="beforeAfterMasterclass">

                          {/* <div class="services-one__single-inner">
                            <img width="200" src="assets/whyChooseLogoCircle.jpg" alt="">
                            <h4 class="font-makeup" style="padding:1rem 0; font-family:Playfair Display; font-weight:700;"> AKANKSHA
                              <br> SHARMA
                            </h4>

                            <p class="bridesMakeup">
                              <i class="fa-solid fa-quote-left"></i>&nbsp;
                              1000+ brides glowing with joy on their perfect wedding day look. &nbsp; <i
                                class="fa-solid fa-quote-right"></i>
                            </p>
                          </div> */}

                          <div className="services-one__single-inner" style={{ overflow: "hidden", width: "100%", height: "auto", padding: "2rem !important" }}>
                            <img style={{ borderRadius: ".5rem", padding: "0rem", width: "100%", height: "100%" }} src="/lp/implantology-workshop/assets/cosmo-img/award.png" alt="award" />
                            {/* <video autoplay loop muted width="100%" height="auto" style="border-radius: .5rem; padding:0rem;">
                              <source src="assets/cosmo-img/dr-vdo1.mp4" type="video/mp4">
                              Your browser does not support the video tag.
                            </video> */}

                            <p className="bridesMakeup">
                              <i className="fa-solid fa-quote-left"></i>&nbsp;
                              500+ Dental Professionals Empowered with Advanced Implant Training.&nbsp; <i className="fa-solid fa-quote-right"></i>
                            </p>
                            {/* <img style="border-radius: .5rem; padding:0rem; width:100%; height:100%;" src="assets/cosmo-img/receiving-award.webp" alt="receiving-award"> */}


                          </div>

                        </div>
                      </div>


                      <div className="col-xl-8 col-lg-8 wow fadeInUp" data-wow-delay="100ms">
                        <div className="row">
                          <div className="col-lg-6 col-md-6">
                            <div className="services-one__single" id="beforeAfterMasterclass">
                              <div className="services-one__single-inner" id="whyChooseBox1">
                                <img src="/lp/implantology-workshop/assets/cosmo-img/confidence.png" alt="" />
                                <h4 style={{ padding: "1rem 0", fontWeight: "600" }}>Confidence in Every Procedure</h4>
                                <p style={{ lineHeight: "1.5rem" }}>No more uncertainty — gain the confidence to perform precise dental implantology treatments with ease and skill.
                                   {/* Master pro techniques, perfect your signature look, and elevate your makeup game in just one class. */}
                                  </p>
                              </div>
                            </div>
                          </div>

                          <div className="col-lg-6 col-md-6">
                            <div className="services-one__single" id="beforeAfterMasterclass">
                              <div className="services-one__single-inner" id="whyChooseBox1">
                                <img src="/lp/implantology-workshop/assets/cosmo-img/techniques.png" alt="" />
                                <h4 style={{ padding: "1rem 0", fontWeight: "600" }}>Techniques That Work in <br /> Real Life</h4>
                                <p style={{ lineHeight: "1.5rem" }}>Master advanced techniques that not only look impressive but also improve patient outcomes and efficiency in your practice.</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="row">
                          <div className="col-lg-6 col-md-6">
                            <div className="services-one__single" id="beforeAfterMasterclass">
                              <div className="services-one__single-inner" id="whyChooseBox1">
                                <img src="/lp/implantology-workshop/assets/cosmo-img/tools.png" alt="" />
                                <h4 style={{ padding: "1rem 0", fontWeight: "600" }}>Master Implantology, <br />Not Just the Procedure</h4>
                                <p style={{ lineHeight: "1.5rem" }}>We teach you the why behind every technique, so you can master dental implantology, not just follow steps. 
                                  {/* Create with intention, not imitation. Build techniques that adapt to every face, every occasion. Because true mastery goes beyond trends. */}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="col-lg-6 col-md-6">
                            <div className="services-one__single" id="beforeAfterMasterclass">
                              <div className="services-one__single-inner" id="whyChooseBox1">
                                <img src="/lp/implantology-workshop/assets/cosmo-img/personalized.png" alt="" />
                                <h4 style={{ padding: "1rem 0", fontWeight: "600" }}>Personalised <br /> Learning</h4>
                                <p style={{ lineHeight: "1.5rem" }}>Whether you're a beginner or an experienced professional, learn at your pace and in a way that suits your learning style.</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/*Services One Single End*/}
                      </div>
                    </div>
                    </div>
                </section>



                {/*Testimonial One Start*/}
                <section className="testimonial-one">
                  <div className="testimonial-one__bg-box">
                    <div className="testimonial-one__bg">
                    </div>
                  </div>
                  <div className="container">
                    <div className="testimonial-one__top">
                      <div className="row">
                        <div className="col-xl-6 col-lg-6">
                          <div className="testimonial-one__left">
                            <div className="section-title text-left">
                              {/* <span class="section-title__tagline" style="font-size: 1rem; font-family: Poppins;">Masterclass
                                Reviews</span> */}
                              <h2 className="section-title__title testimonial-heading" style={{ textTransform: "uppercase" }}>Testimonials</h2>
                            </div>
                          </div>
                        </div>
                        <div className="col-xl-6 col-lg-6">
                          <div className="testimonial-one__right">
                            <p className="testimonial-one__text" style={{ fontFamily: "Poppins", color: "#303030" }}>From confused to confident — their journey
                              says it all.
                              Read how this workshop changed their game.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="testimonial-one__bottom">
                      <div className="testimonial-one__carousel thm-owl__carousel owl-theme owl-carousel" data-owl-options="{
                                    &quot;items&quot;: 1,
                                    &quot;margin&quot;: 30,
                                    &quot;smartSpeed&quot;: 700,
                                    &quot;loop&quot;:true,
                                    &quot;autoplay&quot;: 6000,
                                    &quot;nav&quot;:false,
                                    &quot;dots&quot;:false,
                                    &quot;navText&quot;: [&quot;<span class=\&quot;icon-left-arrow\&quot;></span>&quot;,&quot;<span class=\&quot;icon-right-arrow\&quot;></span>&quot;],
                                    &quot;responsive&quot;:{
                                        &quot;0&quot;:{
                                            &quot;items&quot;:1,
                                            &quot;margin&quot;:14,
                                            &quot;nav&quot;:true
                                        },
                                        &quot;768&quot;:{
                                            &quot;items&quot;:2
                                        },
                                        &quot;992&quot;:{
                                            &quot;items&quot;: 2
                                        },
                                        &quot;1200&quot;:{
                                            &quot;items&quot;: 3
                                        }
                                    }
                                }">
                        <div className="item">
                          <div className="testimonial-one__single">
                            <div className="testimonial-one__icon-quote">
                              <img src="/lp/implantology-workshop/assets/images/icon/icon-quote.png" alt="" />
                            </div>
                            <div className="testimonial-one__single-inner">
                              <div className="testimonial-one__rating">
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                              </div>
                              <p className="testimonial-one__text-2" style={{ fontFamily: "Poppins" }}>This workshop was the most impactful. Real-world applications, personalized expert guidance, and hands-on experience made a significant difference.</p>
                              <div className="testimonial-one__client-info">
                                <div className="testimonial-one__client-img">
                                </div>
                                <div className="testimonial-one__content">
                                  <h3 className="testimonial-one__client-name">Prof. R. Sharma</h3>
                                  <p className="testimonial-one__client-sub-title">Mentor & Dental Implantology Expert</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="item">
                          <div className="testimonial-one__single">
                            <div className="testimonial-one__icon-quote">
                              <img src="/lp/implantology-workshop/assets/images/icon/icon-quote.png" alt="" />
                            </div>
                            <div className="testimonial-one__single-inner">
                              <div className="testimonial-one__rating">
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                              </div>
                              <p className="testimonial-one__text-2" style={{ fontFamily: "Poppins" }}>Dr. Ujjwal Prem’s insights and mentorship helped me understand the deeper aspects of implants. Now, I’m performing advanced procedures confidently, and my patients are seeing the results!</p>
                              <div className="testimonial-one__client-info">
                                <div className="testimonial-one__client-img">
                                </div>
                                <div className="testimonial-one__content">
                                  <h3 className="testimonial-one__client-name">Dr. S. Kapoor</h3>
                                  <p className="testimonial-one__client-sub-title">Former Trainee</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="item">
                          <div className="testimonial-one__single">
                            <div className="testimonial-one__icon-quote">
                              <img src="/lp/implantology-workshop/assets/images/icon/icon-quote.png" alt="" />
                            </div>
                            <div className="testimonial-one__single-inner">
                              <div className="testimonial-one__rating">
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                              </div>
                              <p className="testimonial-one__text-2" style={{ fontFamily: "Poppins" }}>The course was thorough, well-structured, and immensely practical. It gave me the skills to handle everything from basic to full-mouth rehabilitation with precision and care.</p>
                              <div className="testimonial-one__client-info">
                                <div className="testimonial-one__client-img">
                                </div>
                                <div className="testimonial-one__content">
                                  <h3 className="testimonial-one__client-name">Dr. M. Reddy</h3>
                                  <p className="testimonial-one__client-sub-title"> Cosmetic Dentist</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
                {/*Testimonial One End*/}



                {/* 3-Day Transformative Curriculum */}
     

                 {/* <section class="l0-workshop" style="">
      
                    <div class="section-title text-center">
                      <span id="realStruggle" class="section-title__tagline">3-Day Transformative Journey in Implantology</span>
                      <h3 style="font-size: 18px; line-height: 1.5rem;" class="section-title__title"
                        id="struggling-laser">
                        Deep dive into theory, surgical mastery & prosthetic excellence — <br> guided live and hands-on under expert mentorship.</h3>
            
                    </div>
                    <div class="container">
        

                    <div class="day-card">
                        <div class="day-header">
                            <div class="day-title">
                                <h2>Day 1 – Foundation & Surgical Blueprint</h2>
                                <p>Lay the groundwork for clinical confidence</p>
                            </div>
                        </div>

                        <div class="section">
                            <h3>What You'll Learn:</h3>
                            <ul>
                                <li>Principles of modern implantology & patient selection</li>
                                <li>Understanding osseointegration and implant biomechanics</li>
                                <li>Radiographic analysis (CBCT planning & virtual implant placement)</li>
                                <li>Flap design techniques and suturing excellence</li>
                            </ul>
                        </div>

                        <div class="section">
                            <h3>Hands-On & Demonstration:</h3>
                            <ul>
                                <li>Guided model-based suturing and basic implant placement</li>
                                <li>Demo: Guided vs. Freehand Implantology — when and how to choose each</li>
                            </ul>
                        </div>

                        <div class="outcome">
                            <strong>🎯 Outcome:</strong>
                            <p>Build a strong scientific foundation and surgical readiness before you step into live procedures.</p>
                        </div>
                    </div>

                    <div class="day-card">
                        <div class="day-header">
                            <div class="day-title">
                                <h2>Day 2 – Surgical Excellence in Action</h2>
                                <p>Step into the operating zone</p>
                            </div>
                        </div>

                        <div class="section">
                            <h3>What You'll Learn:</h3>
                            <ul>
                                <li>Sinus lift techniques (direct & indirect) — step-by-step mastery</li>
                                <li>Ridge augmentation & bone grafting protocols</li>
                                <li>Introduction to pterygoid implants — expanding your treatment range</li>
                            </ul>
                        </div>

                        <div class="section">
                            <h3>Live Surgery by Dr. Ujjwal Prem:</h3>
                            <ul>
                                <li>Full-Mouth Rehabilitation using All-on-4 / All-on-6 protocols</li>
                            </ul>
                        </div>

                        <div class="section">
                            <h3>Hands-On Practice:</h3>
                            <ul>
                                <li>Sinus lift & ridge split on models under expert guidance</li>
                            </ul>
                        </div>

                        <div class="outcome">
                            <strong>🎯 Outcome:</strong>
                            <p>Gain real surgical exposure and confidence to perform advanced implant procedures in your own practice.</p>
                        </div>
                    </div>

                    <div class="day-card">
                        <div class="day-header">
                            <div class="day-title">
                                <h2>Day 3 – Prosthetics, Digital Workflow & Complications</h2>
                                <p>Turn surgical success into prosthetic excellence</p>
                            </div>
                        </div>

                        <div class="section">
                            <h3>What You'll Learn:</h3>
                            <ul>
                                <li>Step-by-step prosthetic protocols in implant dentistry</li>
                                <li>All-on-4 / All-on-6 prosthetic loading & occlusion design</li>
                                <li>Integrating digital dentistry for precision and predictability</li>
                                <li>Managing complications & revision strategies</li>
                            </ul>
                        </div>

                        <div class="section">
                            <h3>Live Demonstration & Discussion:</h3>
                            <ul>
                                <li>Prosthetic loading and multi-unit abutment workflows</li>
                                <li>Interactive case reviews and open Q&A with Dr. Ujjwal Prem</li>
                            </ul>
                        </div>

                        <div class="outcome">
                            <strong>🎯 Outcome:</strong>
                            <p>Simplify prosthetic challenges, deliver long-lasting results, and handle complications with expert clarity.</p>
                        </div>
                    </div>

        
                </div>
                    <div class="l0-workshop-btn" style="text-align:center;">
                      <a href="https://rzp.io/rzp/P3KSlhT" class="button welcome-one__btn thm-btn">Book Now</a>
                    </div>
                  </div>
                </section> */}

                {/* <section class="workshop-card" style="">
                  <div class="container">
                    <div class="section-title text-center">
                      <span id="realStruggle" class="section-title__tagline">3-Day Transformative Journey in Implantology</span>
                      <h2 style="font-size: 18px; line-height: 1.5rem;" class="section-title__title"
                        id="struggling-laser">Deep dive into theory, surgical mastery & prosthetic excellence — <br>
                          guided live and hands-on under expert mentorship.</h2>
                    </div>
                    <div class="row">
        
                      <div class="col-xl-4 col-lg-4 wow fadeInUp" data-wow-delay="100ms">
                        <div class="services-one__single class" id="threeDaysWorkshop">
                          <div class="services-one__single-inner">
                            <h2><span class="before">Day 1 – Foundation </span> & Surgical Blueprint</h2>
                            <p>Lay the groundwork for clinical confidence</p>
                            <ul>
                              <li>Principles of modern implantology & patient selection</li>
                              <li>Understanding osseointegration and implant biomechanics</li>
                              <li>Radiographic analysis (CBCT planning & virtual implant placement)</li>
                              <li>Flap design techniques and suturing excellence</li>
                              <li>Hands-On: Suturing & Basic Implant Placement on Models</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div class="col-xl-4 col-lg-4 wow fadeInUp" id="arrowIcon" data-wow-delay="100ms">
                        <div class="services-one__single class" id="threeDaysWorkshop">
                          <div class="services-one__single-inner">
                            <h2> <span class="center">Day 2 – Surgical</span> Excellence in Action</h2>
                            <p>Step into the operating zone</p>
                            <ul>
                              <li>Sinus lift techniques (direct & indirect) — step-by-step mastery</li>
                              <li>Ridge augmentation & bone grafting protocols</li>
                              <li>Introduction to pterygoid implants — expanding your treatment range</li>
                              <li>LIVE Surgery by Dr. Ujjwal Prem: Full-Mouth Rehabilitation using All-on-4 / All-on-6 Protocol</li>
                              <li>Hands-On: Sinus Lift & Ridge Split Practice</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div class="col-xl-4 col-lg-4 wow fadeInUp" id="arrowIcon" data-wow-delay="100ms">
                        <div class="services-one__single class" id="threeDaysWorkshop">
                          <div class="services-one__single-inner">
                            <h2> <span class="after">Day 3 – Prosthetics,</span> Digital Workflow & Complications</h2>
                            <p>Turn surgical success into prosthetic excellence</p>
                            <ul>
                              <li>Step-by-step prosthetic protocols in implant dentistry</li>
                              <li>All-on-4 / All-on-6 prosthetic loading & occlusion design</li>
                              <li>Integrating digital dentistry for precision and predictability</li>
                              <li>Managing complications & revision strategies</li>
                              <li>Live Demo: Prosthetic Loading & Multi-Unit Abutments</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section> */}
                 {/* L0 Workshop End */}




                {/*Contact One Start (laptop) */}
                <section className="contact-one" id="hideInPhone">
                  <div className="container">
                    <div className="row" id="about-artist">
                      <div className="col-lg-6">
                        <div className="contact-one__right">
                          <img className="visionaryImg" width="500" src="/lp/implantology-workshop/assets/cosmo-img/dr-ujjwal.webp" alt="" />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="contact-one__left">
                          <div className="section-title text-left">
                            <span className="section-title__tagline" style={{ fontSize: "1rem" }}>About</span>
                            <h2 className="section-title__title">VISIONARY DENTIST</h2>
                          </div>
                          <p className="contact-one__text" style={{ textWrap: "pretty", lineHeight: "1.5rem", color: "#393939" }}>Dr. Ujjwal Prem, an MDS post-graduate with over 12 years of experience, is a distinguished Oral & Maxillofacial Surgeon and Implantologist. He serves as the Director of Healing Fairy Health Care Pvt. Ltd., CEO of UDC & MSC, and is a Life Member of AOMSI. His career includes serving as a Dental Surgeon in the Indian Air Force, Hon. Secretary of IDA Sonipat Branch, and Consultant at Maharaja Agrasen Hospital and SRM Group of Hospitals. 
                          </p>

                          <p style={{ paddingTop: "1.5rem", textWrap: "pretty", lineHeight: "1.5rem", color: "#393939" }}>
                            With over 11,000 successful implants placed in both maxilla and mandible, Dr. Prem is a pioneer in All-on-4 / All-on-6 protocols, Pterygoid implants, and Sinus lift techniques. His teaching approach focuses on simplifying complex procedures and empowering dentists to perform advanced implant surgeries with precision and confidence.</p>

                          <a href="https://rzp.io/rzp/P3KSlhT" className="welcome-one__btn thm-btn" style={{ marginTop: "2rem", border: "none" }}>Book
                            Now</a>

                        </div>
                      </div>
          
                    </div>
                  </div>
                </section>
                {/*Contact One End*/}

                {/*Contact One Start (phone) */}
                <section className="contact-one" id="hideInLaptop">
                  <div className="container">
                    <div className="row" id="about-artist">
                      <div className="col-lg-6">
                        <div className="contact-one__left">
                          <div className="section-title text-left">
                            <span className="section-title__tagline" style={{ fontSize: "1rem" }}>About</span>
                            <h2 className="section-title__title">VISIONARY DENTIST</h2>
                          </div>


                          <div className="contact-one__right">
                            <img className="visionaryImg" width="500" src="/lp/implantology-workshop/assets/cosmo-img/dr-ujjwal.webp" alt="" />
                          </div>




                        </div>
                      </div>
                      <div className="col-lg-6">

                        <p className="contact-one__text" style={{ textWrap: "pretty", lineHeight: "1.5rem", color: "#393939" }}>Dr. Ujjwal Prem, an MDS post-graduate with over 12 years of experience, is a distinguished Oral & Maxillofacial Surgeon and Implantologist. He serves as the Director of Healing Fairy Health Care Pvt. Ltd., CEO of UDC & MSC, and is a Life Member of AOMSI. His career includes serving as a Dental Surgeon in the Indian Air Force, Hon. Secretary of IDA Sonipat Branch, and Consultant at Maharaja Agrasen Hospital and SRM Group of Hospitals. 
                        </p>

                        <p style={{ paddingTop: "1.5rem", textWrap: "pretty", lineHeight: "1.5rem", color: "#393939" }}>
                          With over 11,000 successful implants placed in both maxilla and mandible, Dr. Prem is a pioneer in All-on-4 / All-on-6 protocols, Pterygoid implants, and Sinus lift techniques. His teaching approach focuses on simplifying complex procedures and empowering dentists to perform advanced implant surgeries with precision and confidence.</p>

                        <a href="https://rzp.io/rzp/P3KSlhT" className="welcome-one__btn thm-btn" style={{ marginTop: "2rem", padding: "10px 20px", border: "none" }}>Book
                          Now</a>

                      </div>
                    </div>
                  </div>
                </section>
                {/*Contact One End*/}



                {/*Site Footer Start*/}
                <footer className="site-footer">
                  <div className="container">
                    <div className="site-footer__top">
                      <div className="row footerAlign">
                        <div className="col-xl-3 col-lg-3 col-md-2 wow fadeInUp" data-wow-delay="100ms">
                          <div className="footer-widget__column footer-widget__contact-box">
                            <div className="footer-widget__contact">
                              {/* <img width="100" src="assets/footerLogo.png" alt="Makeup-By-Akanksha"> */}
                              <img width="100" src="/lp/implantology-workshop/assets/cosmo-img/footer-logo.png" alt="Cosmodentofacial-Academy" />
                            </div>
                          </div>
                        </div>

                        <div className="col-xl-6 col-lg-6 col-md-5 wow fadeInUp" data-wow-delay="300ms">
                          <div className="footer-widget__column footer-widget__timing">
                            <div className="footer-widget__title-box">
                              <p>©2025 COSMODENTOFACIAL ACADEMY. ALL RIGHTS RESERVED</p>

                              {/* <h4 class="footer-widget__title">Copyright © makeupbyakanksha.in 2025. All Rights Reserved.</h4> */}
                            </div>
                          </div>
                        </div>

                        <div className="col-xl-3 col-lg-3 col-md-5 wow fadeInUp" data-wow-delay="400ms">
                          <div className="footer-widget__column footer-widget__social-box">
                            <div className="site-footer__social">
                              <h4 className="footer-widget__title">Contact me : &nbsp;</h4>
                              {/* <p style="font-size: 1rem;">Contact me &nbsp;</p> */}
                              <a href="tel:+91 8684900999"><i className="fa-solid fa-phone"></i></a>
                              <a href="https://wa.me/918684900999"><i className="fa-brands fa-whatsapp"></i></a>
                              <a href="https://www.instagram.com/cosmodentofacial_/"><i className="fab fa-instagram"></i></a>
                            </div>
                          </div>
                        </div>

                      </div>

                    </div>
                  </div>
                </footer>
                {/*Site Footer End*/}


                <a className="buttonLink" href="https://rzp.io/rzp/P3KSlhT"><button type="button" className="btn btn-large verticalButton">Book Now</button></a>


                {/* start floating menu */}
                <div className="floating-container">
                  <div className="floating-menu">
                    <a href="https://rzp.io/rzp/P3KSlhT" className="button welcome-one__btn thm-btn">Book Now</a>
                    <span><i className="fa-solid fa-calendar-days"></i>21st-23rd November, 2025</span>
                    <span><i className="fa-solid fa-clock"></i>10:00 AM to 5:00 PM</span>
                    <span><i className="fa-solid fa-home"></i>Venue : Alwar</span>
                    <div className="floating-menu-price">
                      <span style={{ fontFamily: "Calibri, sans-serif" }}>₹45,000</span>
                      <p style={{ fontFamily: "Calibri, sans-serif" }}><s>₹79,999</s></p>
                      <p className="text-blink valid-till">
                                    Valid Till 21st November !</p>
                    </div>
                  </div>
                </div>
                {/* end floating menu */}

                {/* valid till 21st October same day registration 45,000 */}

                {/* start phone floating menu */}
                <div className="floating-container-phone">
                  <div className="floating-menu-phone">
                    <a href="https://rzp.io/rzp/P3KSlhT" className="button welcome-one__btn thm-btn">Book Now</a>
                    <div className="booking-details">
                      <p><i className="fa-solid fa-calendar-days"></i>21st-23rd November, 2025</p>
                      <p><i className="fa-solid fa-clock"></i>10:00 AM to 5:00 PM</p>
                      <p><i className="fa-solid fa-home"></i>Venue : Alwar</p>
                    </div>
                    <div className="floating-menu-price">
                      <span style={{ fontFamily: "Calibri, sans-serif" }}>₹45,000</span>
                      <p style={{ fontFamily: "Calibri, sans-serif" }}><s>₹79,999</s></p>
                      <p style={{ color: "red", fontSize: ".8rem", marginTop: "-11px", fontWeight: "700" }} className="text-blink valid-till">
                                    Valid Till 21st November!</p>
                    </div>
                  </div>
                </div>
                {/* end phone floating menu */}

  

                {/* <footer>
                  <div class="container">
                    <div class="row">
                      <div class="col-xl-3 col-lg-3 col-md-3">
                        <img width="100" src="assets/faviconXL.jpg" alt="">
                      </div>
                      <div class="col-xl-6 col-lg-6 col-md-6">
                        <p>© makeupbyakanksha 2025. All right reserved</p>
                      </div>
                      <div class="col-xl-3 col-lg-3 col-md-3">
                        <div class="footer-widget__column footer-widget__social-box">
                          <div class="site-footer__social">
                            <h4 class="footer-widget__title">Contact me : &nbsp;</h4>
                            <a href="tel:+945,0009332244"><i class="fa-solid fa-phone"></i></a>
                            <a href="https://wa.link/61g9qi"><i class="fa-brands fa-whatsapp"></i></a>
                            <a href="https://www.instagram.com/makeupbyakanksha/"><i class="fab fa-instagram"></i></a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </footer> */}


              </div>{/* /.page-wrapper */}

        </>
    );
}
