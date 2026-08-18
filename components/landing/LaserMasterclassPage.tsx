"use client";

import { useEffect } from "react";

const VENDOR_SCRIPTS = [
            "/lp/laser-masterclass/assets/vendors/jquery/jquery-3.6.0.min.js",
            "/lp/laser-masterclass/assets/vendors/bootstrap/js/bootstrap.bundle.min.js",
            "/lp/laser-masterclass/assets/vendors/jarallax/jarallax.min.js",
            "/lp/laser-masterclass/assets/vendors/jquery-ajaxchimp/jquery.ajaxchimp.min.js",
            "/lp/laser-masterclass/assets/vendors/jquery-appear/jquery.appear.min.js",
            "/lp/laser-masterclass/assets/vendors/jquery-circle-progress/jquery.circle-progress.min.js",
            "/lp/laser-masterclass/assets/vendors/jquery-magnific-popup/jquery.magnific-popup.min.js",
            "/lp/laser-masterclass/assets/vendors/jquery-validate/jquery.validate.min.js",
            "/lp/laser-masterclass/assets/vendors/nouislider/nouislider.min.js",
            "/lp/laser-masterclass/assets/vendors/odometer/odometer.min.js",
            "/lp/laser-masterclass/assets/vendors/swiper/swiper.min.js",
            "/lp/laser-masterclass/assets/vendors/tiny-slider/tiny-slider.min.js",
            "/lp/laser-masterclass/assets/vendors/wnumb/wNumb.min.js",
            "/lp/laser-masterclass/assets/vendors/wow/wow.js",
            "/lp/laser-masterclass/assets/vendors/isotope/isotope.js",
            "/lp/laser-masterclass/assets/vendors/countdown/countdown.min.js",
            "/lp/laser-masterclass/assets/vendors/owl-carousel/owl.carousel.min.js",
            "/lp/laser-masterclass/assets/vendors/bxslider/jquery.bxslider.min.js",
            "/lp/laser-masterclass/assets/vendors/bootstrap-select/js/bootstrap-select.min.js",
            "/lp/laser-masterclass/assets/vendors/vegas/vegas.min.js",
            "/lp/laser-masterclass/assets/vendors/jquery-ui/jquery-ui.js",
            "/lp/laser-masterclass/assets/vendors/timepicker/timePicker.js",
            "/lp/laser-masterclass/assets/vendors/circleType/jquery.circleType.js",
            "/lp/laser-masterclass/assets/vendors/circleType/jquery.lettering.min.js",
            "/lp/laser-masterclass/assets/vendors/sidebar-content/jquery-sidebar-content.js",
            "/lp/laser-masterclass/assets/vendors/twenty-twenty/twentytwenty.js",
            "/lp/laser-masterclass/assets/vendors/twenty-twenty/jquery.event.move.js",
            "/lp/laser-masterclass/assets/vendors/nice-select/jquery.nice-select.min.js",
            "/lp/laser-masterclass/assets/js/mellis.js",
];

export default function LaserMasterclassPage() {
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
        const end = new Date("September 21, 2025 23:59:59").getTime();
        const countdownTimer = window.setInterval(() => {
            const el = document.querySelector(".phone-timer");
            if (!el) return;
            const diff = end - Date.now();
            if (diff < 0) {
                el.textContent = "Masterclass is over!";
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
                   <p className="header-line text-white">Hurry! <b style={{ color: "red" }}>only 20 seats left</b> for this exclusive laser dentistry masterclass 
                   <span className="phone-timer"></span> </p>
        
                
                  <a href="https://rzp.io/rzp/BtM5X4a" className="register-now-btn" id="hiddenInPhone">Register Now</a>
                </header>
                {/* Course Nav Dropdown */}

                <div className="stricky-header stricked-menu main-menu">
                  <div className="sticky-header__content"></div>

                  {/* /.sticky-header__content */}
                </div>{/* /.stricky-header */}

                {/*Welcome One Start*/}
                <section className="welcome-one">
                  <div className="container">
                    <div className="row">
                      <div className="col-xl-7 col-lg-6">
                        <div className="welcome-one__right">
                          <div className="section-title text-left">

                            <span className="section-title__tagline">Academy Of Cosmodentofacial</span>
                            <p className="rating"> <u> 4.7 </u> &nbsp;
                              <i className="fa-solid fa-star" style={{ color: "#FFD43B" }}></i>
                              <i className="fa-solid fa-star" style={{ color: "#FFD43B" }}></i>
                              <i className="fa-solid fa-star" style={{ color: "#FFD43B" }}></i>
                              <i className="fa-solid fa-star" style={{ color: "#FFD43B" }}></i>
                              <i className="fa-solid fa-star-half-stroke" style={{ color: "#FFD43B" }}></i>
                            </p>
                            <h2 className="section-title__title" id="main-heading" style={{ color: "#342005" }}>“<b style={{ fontFamily: "'Montserrat', sans-serif" }}>Patients Are Demanding It.  
                               Are You Ready?</b>”
                            </h2>
                          </div>

                          {/* <p class="welcome-one__text">If you want to elevate your confidence, unlock your signature makeup style,
                            and master looks that truly reflect who you are — this masterclass is for YOU !</p> */}


                          <div className="glassPoints">
                            <p className="glassPoints hook-point">Learn to attract high paying customers without drills, scalpels and sutures.</p>
                             <p className="glassPoints" style={{ fontSize: "18px", marginBottom: ".6rem" }}>In the
                              masterclass, you'll learn <b>3 secrets</b> :</p> 


                            <ul>
                              <li>How to minimize chair time and attend more patients?</li>
                              {/* <li>Advanced Laser Techniques for flawless dental procedures</li> */}
                              <li>How to get the maximum out of laser <b style={{ fontWeight: "800" }}>Photobiomodulation</b>?</li>
                              {/* <li>The secrets to Faster Healing and reduced recovery times</li> */}
                              <li>How to get more satisfied and happily paying client?</li>
                            </ul>

                          </div>


                          {/* <ul class="welcome-one__points list-unstyled">
                            <li>
                              <div class="icon">
                                <span class="icon-special"></span>
                              </div>
                              <div class="text">
                                <h2>₹249</h2>
                                <p><s>₹4999</s></p>
                              </div>
                            </li>

                            <li>
                              <div class="icon">
                                <span class="icon-gift"></span>
                              </div>
                              <div class="text">
                            <li>9 March 2025, Sunday</li>
                            <li>12 PM - 2 PM</li>
                            <li>Google Meet</li>
                            </li>
                          </ul> */}

                          <div className="" style={{ display: "flex" }}>
                            <ul className="welcome-one__points list-unstyled" style={{ borderRight: "1px solid #80808069" }}>
                              <li>
                                {/* <div class="icon">
                                  <span class="icon-special"></span>
                                </div> */}
                                <div className="text" style={{ marginRight: "2rem" }}>
                                  {/* <h2>₹249</h2> */}
                                  <h4 style={{ fontWeight: "700", fontSize: "2.5rem", fontFamily: "Calibri, sans-serif" }}>₹2999</h4>
                                  <p style={{ fontFamily: "Calibri, sans-serif" }}><s>₹4999</s></p>

                                  <p style={{ color: "red", fontSize: ".8rem", lineHeight: "1.1rem", fontWeight: "700" }} className="text-blink">
                                    Valid Till 31st August !</p>
                                </div>
                              </li>
                            </ul>

                            <ul className="list-unstyled venueSection">
                              <li><i className="fa-solid fa-calendar-days"></i>21st September, 2025</li>
                              <li><i className="fa-solid fa-clock"></i>10:00 AM Onwards</li>
                              <li><i className="fa-solid fa-home"></i>Venue : Chandigarh, Lords Inn Zirakpur</li>
                            </ul>

                          </div>



                          <div className="">
                            {/* <p style="color: red; font-weight: 900; margin-top: 2rem;">Limited Seats</p> */}
                            {/* <div class="blink"><span>blinking text</span></div> */}
                            <div className="welcome-one__btn-box">
                              <a href="https://rzp.io/rzp/BtM5X4a" className="welcome-one__btn thm-btn">Book Now</a>
                            </div>

                          </div>
                        </div>
                      </div>
                      {/* <div class="col-xl-5 col-lg-6">
                        <div class="welcome-one__left">
                          <div class="welcome-one__img-box wow" data-wow-delay="100ms" data-wow-duration="2500ms">
                            <div  class="welcome-one__img videoForOnlyLaptop" style="overflow:hidden;">
                              <video autoplay loop muted playsinline preload="auto" width="450" height="auto" style="scale: 0.9;  margin-top:-4.5rem;" id="myVideo">
                                <source src="assets/cosmo-img/dr-vdo.mp4" type="video/mp4">
                                Your browser does not support the video tag.
                              </video>
                              <div id="muteIcon" class="mute-icon">🔇</div>
                            </div>
                          </div>
                        </div>
                      </div> */}

                      {/* <div class="col-xl-5 col-lg-6">
                        <div class="welcome-one__left">
                          <div class="welcome-one__img-box wow" data-wow-delay="100ms" data-wow-duration="2500ms">
                
                            <div class="welcome-one__img videoForOnlyLaptop" style="overflow:hidden; position: relative;">
                              <video autoplay loop muted playsinline preload="auto" width="450" height="auto"
                                style="scale: 0.9; margin-top:-4.5rem;" id="myVideo">
                               <source src="assets/cosmo-img/dr-vdo1.mp4" type="video/mp4">
                               Your browser does not support the video tag.
                              </video>

                        
                              <div id="muteIcon" class="mute-icon">🔇</div>
                            </div>
                          </div>
                        </div>
                      </div> */}

                      <div className="col-xl-5 col-lg-6">
              <div className="welcome-one__left">
                <div className="welcome-one__img-box wow" data-wow-delay="100ms" data-wow-duration="2500ms">
                  <div className="welcome-one__img videoForOnlyLaptop" style={{ overflow: "hidden", position: "relative" }}>
                    <video loop={true} muted={true} playsInline={true} preload="auto" width="450" style={{ scale: "0.9", marginTop: "-4.5rem" }} id="myVideo">
              <source src="/lp/laser-masterclass/assets/cosmo-img/dr-vdo2.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Mute/Unmute Icon */}
            <div id="muteIcon" style={{ position: "absolute", top: "10px", right: "20px", cursor: "pointer", fontSize: "22px", color: "#fff", padding: "5px 8px", borderRadius: "50%" }}>
              🔇
            </div>

                  </div>
                </div>
              </div>
            </div>


          
                    </div>
                  </div>
                </section>
                {/*Welcome One End*/}


                <section className="services-details-one">
                  <div className="instagram__title">
                    <div className="section-title text-center">
                      <span id="realStruggle" className="section-title__tagline">Masterclass Highlights</span>
                      <h2 className="section-title__title" style={{ fontSize: "18px", lineHeight: "1.5rem", padding: "0px 20px" }}>From basics to pro
                        tips — everything you need to know.</h2>
                    </div>
                    {/* <h3 style="font-family: Playfair Display; color: #000;">Masterclass Highlights & Who Should Join</h3> */}
                  </div>
                  <div className="container">
                    <div className="services-details-one__massages">
                      <div className="row">
            

                        <div className="col-xl-6 col-lg-6 col-md-6">
                          <div className="services-details-one__massages-right">
                            <div id="highlight-video" className="services-details-one__massages-img videoForOnlyLaptop" style={{ overflow: "hidden" }}>
                              <img src="/lp/laser-masterclass/assets/cosmo-img/class.jpg" alt="" />
                              {/* <video autoplay loop muted width="450" height="auto" style="scale: 0.9; margin-top:-4.5rem;">
                                <source src="assets/cosmo-img/laser-treatment.mp4" type="video/mp4">
                                Your browser does not support the video tag.
                              </video> */}

                              {/* <video width="450" src="assets/highlights.mp4"></video> */}

                            </div>
                          </div>
                        </div>
                        <div className="col-xl-6 col-lg-6 col-md-6">
                          <div className="services-details-one__massages-left">

                            <div className="highlight-section">
                               <div className="whatGet">
                                <h4>What You’ll Get</h4>
                                <ul>
                                  <li>Hands-On Training: Real-world applications for soft tissue, perio, endo, implantology and surgery.</li>
                                  <li>Patient Communication: Effectively demonstrate the benefits of laser treatments.</li>
                                  <li>Certification: Earn your certification and become a laser dentistry expert.</li>
                                  <li>Live Case Walkthroughs: Watch real procedures in action.</li>
                                </ul>
                              </div> 

                              <div className="whatFor">
                                {/* <h4>Who It’s <span style="color: #e6a4bd;">For</span> </h4> */}
                                <h4>Who It's For</h4>
                                <ul>
                                  <li>Dentists who want to increase efficiency and patient comfort.</li>
                                  <li>Professionals looking to stand out and charge premium fees.</li>
                                  <li>Dentists eager to master cutting-edge laser techniques.</li>
                                </ul>

                              </div>
                            </div>




                            {/* <p class="services-details-one__massages-text-1">Lorem ipsum is simply free text used by
                              copytyping
                              refreshing. Neque porro est qui dolorem ipsum quia quaed inventore veritatis et
                              quasi
                              architecto beatae vitae dicta sunt explicabo. Aelltes port lacus quis enim var sed
                              efficitur turpis gilla sed sit amet finibus eros.</p>
                            <p class="services-details-one__massages-text-2">Duis aute irure dolor in this helps to
                              break up
                              scar
                              tissue that forms following reprehenderit in voluptate velit esse cillum.</p>
                            <p class="services-details-one__massages-text-3">Lorem Ipsum is simply dummy text of the
                              printing
                              and
                              typesetting industry. Lorem Ipsum has been the ndustry standard dummy type specimen
                              book. It has survived not only five centuries.</p> */}

                          </div>
                        </div>
                      </div>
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
                        Struggling with lasers dentistry? You’re not alone — this masterclass is 
                        <br /> designed to take you from uncertainty to expertise.</h2>
                    </div>
                    <div className="row">
                      {/*Services One Single Start*/}
                      <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay="100ms">
                        <div className="services-one__single afterclass" id="beforeAfterMasterclass">
                          <div className="services-one__single-inner">
                            <h2><span className="before">Before</span> the Masterclass</h2>
                            <ul>
                              <li>Treatments take longer and feel routine, leaving you exhausted.</li>
                              <li>Limited confidence in using lasers effectively and safely.</li>
                              <li>Struggling to differentiate your practice in a crowded market.</li>
                              <li>Uncertainty about charging premium fees and building trust with patients.</li>
                              <li>Feeling stagnant and less inspired in daily clinical work.</li>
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
                            <h2> <span className="after">After</span> the Masterclass</h2>
                            <ul>
                              <li>Work faster, cleaner, and safer with advanced laser techniques.</li>
                              <li>Deliver precise, painless treatments that boost your professional reputation.</li>
                              <li>Build a high-tech, high-trust brand that allows you to command top fees.</li>
                              <li>Feel confident, in control, and highly sought after by patients.</li>
                              <li>Reignite inspiration, motivation, and excitement in your practice.</li>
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
                      <span id="realStruggle" className="section-title__tagline">Why Choose Us?</span>
                      <h2 className="section-title__title" style={{ fontSize: "18px", lineHeight: "1.5rem" }}>We Don’t Just Teach Laser Dentistry, We Help You Master It.</h2>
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
                            <img style={{ borderRadius: ".5rem", padding: "0rem", width: "100%", height: "100%" }} src="/lp/laser-masterclass/assets/cosmo-img/award.png" alt="award" />
                            {/* <video autoplay loop muted width="100%" height="auto" style="border-radius: .5rem; padding:0rem;">
                              <source src="assets/cosmo-img/dr-vdo1.mp4" type="video/mp4">
                              Your browser does not support the video tag.
                            </video> */}

                            <p className="bridesMakeup">
                              <i className="fa-solid fa-quote-left"></i>&nbsp;
                              500+ Dental Professionals Empowered with Advanced Laser Skills. &nbsp; <i className="fa-solid fa-quote-right"></i>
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
                                <img src="/lp/laser-masterclass/assets/cosmo-img/confidence.png" alt="" />
                                <h4 style={{ padding: "1rem 0", fontWeight: "600" }}>Confidence in Every Procedure</h4>
                                <p style={{ lineHeight: "1.5rem" }}>No more uncertainty — gain the confidence to perform precise laser treatments with ease and skill.
                                   {/* Master pro techniques, perfect your signature look, and elevate your makeup game in just one class. */}
                                  </p>
                              </div>
                            </div>
                          </div>

                          <div className="col-lg-6 col-md-6">
                            <div className="services-one__single" id="beforeAfterMasterclass">
                              <div className="services-one__single-inner" id="whyChooseBox1">
                                <img src="/lp/laser-masterclass/assets/cosmo-img/techniques.png" alt="" />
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
                                <img src="/lp/laser-masterclass/assets/cosmo-img/tools.png" alt="" />
                                <h4 style={{ padding: "1rem 0", fontWeight: "600" }}>Master the Art, <br /> Not Just the Tools</h4>
                                <p style={{ lineHeight: "1.5rem" }}>We teach you the why behind every technique, so you can master laser dentistry, not just follow steps. 
                                  {/* Create with intention, not imitation. Build techniques that adapt to every face, every occasion. Because true mastery goes beyond trends. */}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="col-lg-6 col-md-6">
                            <div className="services-one__single" id="beforeAfterMasterclass">
                              <div className="services-one__single-inner" id="whyChooseBox1">
                                <img src="/lp/laser-masterclass/assets/cosmo-img/personalized.png" alt="" />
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
                              Read how this masterclass changed their game.</p>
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
                              <img src="/lp/laser-masterclass/assets/images/icon/icon-quote.png" alt="" />
                            </div>
                            <div className="testimonial-one__single-inner">
                              <div className="testimonial-one__rating">
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                              </div>
                              <p className="testimonial-one__text-2" style={{ fontFamily: "Poppins" }}>As Dr. Ujjwal’s mentor, I’ve seen his passion grow. His teaching blends expertise with a friendly approach, making techniques easy to grasp.</p>
                              <div className="testimonial-one__client-info">
                                <div className="testimonial-one__client-img">
                                </div>
                                <div className="testimonial-one__content">
                                  <h3 className="testimonial-one__client-name">Prof. R. Sharma</h3>
                                  <p className="testimonial-one__client-sub-title">Mentor & Laser Dentistry Expert</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="item">
                          <div className="testimonial-one__single">
                            <div className="testimonial-one__icon-quote">
                              <img src="/lp/laser-masterclass/assets/images/icon/icon-quote.png" alt="" />
                            </div>
                            <div className="testimonial-one__single-inner">
                              <div className="testimonial-one__rating">
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                              </div>
                              <p className="testimonial-one__text-2" style={{ fontFamily: "Poppins" }}>The institute’s world-class facilities and hands-on, evidence-based modules gave me the skills and confidence to offer laser treatments to my patients.</p>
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
                              <img src="/lp/laser-masterclass/assets/images/icon/icon-quote.png" alt="" />
                            </div>
                            <div className="testimonial-one__single-inner">
                              <div className="testimonial-one__rating">
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                                <span className="fa fa-star"></span>
                              </div>
                              <p className="testimonial-one__text-2" style={{ fontFamily: "Poppins" }}>Within a month, I expanded services, improved comfort, and boosted acceptance—easily covering my investment many times over.</p>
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



                {/* L0 Workshop Start */}
     

                 <section className="l0-workshop">
                  <div className="container">
                    <div className="section-title text-center">
                      <span id="realStruggle" className="section-title__tagline">L1: Laser Dentistry Foundations</span>
                      <h3 style={{ fontSize: "18px", lineHeight: "1.5rem" }} className="section-title__title" id="struggling-laser">
                        Duration: 3-4 Hours | Target: Beginners / Fresh Graduates</h3>
                    </div>
                    <div className="row">
                      {/*Services One Single Start*/}
                      <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay="100ms">
                        <div className="l0-workshop__single" id="beforeAfterMasterclass">
                          <div className="l0-workshop__single-inner">
                            <h2><i className="fas fa-tooth"></i>
                                Introduction to Laser Technology in Dentistry</h2>
                            <ul>
                              <li>Understand the evolution of lasers in dental practices.</li>
                              <li>Learn about the different types of lasers and their impact on modern dentistry.</li>
                            </ul>
                            <h2><i className="fas fa-wave-square"></i>Laser Physics: Wavelengths, Power, and Modes</h2>
                            <ul>
                              <li>Gain insight into how lasers work at a scientific level.</li>
                              <li>Understand the role of wavelengths and power in dental procedures.</li>
                            </ul>
                            <h2><i className="fas fa-hand-sparkles"></i>Tissue Interaction Basics</h2>
                            <ul>
                              <li>Learn how lasers interact with soft and hard tissues in the mouth.</li>
                              <li>Explore the benefits of using lasers for various treatments.</li>
                            </ul>
                
                          </div>
                        </div>
                      </div>

                      {/* <div class="arrowIcon">
            
                      </div> */}
                      <div className="col-xl-6 col-lg-6 wow fadeInUp" id="arrowIcon" data-wow-delay="100ms">
                        <div className="afterIcon">
                          {/* <img src="assets/cosmo-img/laser-dentistry.png" alt="after-icon"> */}
                        </div>
                        <div className="l0-workshop__single" id="beforeAfterMasterclass">
                          <div className="l0-workshop__single-inner">
                            <h2><i className="fas fa-layer-group"></i>Classification & Types of Dental Lasers</h2>
                            <ul>
                              <li>Discover the difference between soft tissue and hard tissue lasers.</li>
                              <li>Get familiar with common laser systems used in dentistry, such as Diode, CO₂, Nd:YAG, and Er:YAG.</li>
                            </ul>
                            <h2><i className="fas fa-shield-alt"></i>Safety & Regulatory Guidelines</h2>
                            <ul>
                              <li>Learn important safety protocols and how to protect yourself and your patients during laser procedures.</li>
                              <li>Understand the FDA and CE regulations surrounding dental lasers.</li>
                            </ul>
                            <h2><i className="fas fa-user-md"></i>Setting Up Your Laser Practice</h2>
                            <ul>
                              <li>Learn how to properly set up your laser equipment and workspace.</li>
                              <li>Understand the essential patient education and consent procedures before using lasers in practice.</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      {/*Services One Single End*/}
                    </div>
                    <div className="l0-workshop-btn" style={{ textAlign: "center" }}>
                      <a href="https://rzp.io/rzp/BtM5X4a" className="button welcome-one__btn thm-btn">Book Now</a>
                    </div>
                  </div>
                </section>
                 {/* L0 Workshop End */}




                {/*Contact One Start (laptop) */}
                <section className="contact-one" id="hideInPhone">
                  <div className="container">
                    <div className="row" id="about-artist">
                      <div className="col-lg-6">
                        <div className="contact-one__right">
                          <img className="visionaryImg" width="500" src="/lp/laser-masterclass/assets/cosmo-img/dr-ujjwal.webp" alt="" />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="contact-one__left">
                          <div className="section-title text-left">
                            <span className="section-title__tagline" style={{ fontSize: "1rem" }}>About</span>
                            <h2 className="section-title__title">VISIONARY DENTIST</h2>
                          </div>
                          <p className="contact-one__text" style={{ textWrap: "pretty", lineHeight: "1.5rem", color: "#393939" }}>Dr. Ujjwal Prem, a MDS post-graduate with over 12+ years of experience, is a leader in laser dentistry. Passionate about transforming dental practices, he specializes in using laser technology to perform faster, cleaner, and pain-free procedures while significantly reducing healing time. 
                          </p>

                          <p style={{ paddingTop: "1.5rem", textWrap: "pretty", lineHeight: "1.5rem", color: "#393939" }}>
                            After recognizing the true potential of lasers particularly in the field of dentistry academy of cosmodentofacial created the 4-Level Laser Dentistry Mastery Course to provide dentists with practical, clinically proven techniques that improve patient outcomes and build confidence. With a commitment to minimally invasive dentistry, Dr. Prem aims to help dentists master laser treatments and elevate their practice with cutting-edge skills.</p>

                          <a href="https://rzp.io/rzp/BtM5X4a" className="welcome-one__btn thm-btn" style={{ marginTop: "2rem", border: "none" }}>Book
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
                            <img className="visionaryImg" width="500" src="/lp/laser-masterclass/assets/cosmo-img/dr-ujjwal.webp" alt="" />
                          </div>




                        </div>
                      </div>
                      <div className="col-lg-6">

                        <p className="contact-one__text" style={{ textWrap: "pretty", lineHeight: "1.5rem", color: "#393939" }}>Meet
                          Dr. Ujjwal Prem, a MDS post-graduate with over 12+ years of experience, is a leader in laser dentistry. Passionate about transforming dental practices, he specializes in using laser technology to perform faster, cleaner, and pain-free procedures while significantly reducing healing time. 
                        </p>

                        <p style={{ paddingTop: "1.5rem", textWrap: "pretty", lineHeight: "1.5rem", color: "#393939" }}>
                          After recognizing the true potential of lasers particularly in the field of dentistry academy of cosmodentofacial created the 4-Level Laser Dentistry Mastery Course to provide dentists with practical, clinically proven techniques that improve patient outcomes and build confidence. With a commitment to minimally invasive dentistry, Dr. Prem aims to help dentists master laser treatments and elevate their practice with cutting-edge skills.</p>

                        <a href="https://rzp.io/rzp/BtM5X4a" className="welcome-one__btn thm-btn" style={{ marginTop: "2rem", padding: "10px 20px", border: "none" }}>Book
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
                              <img width="100" src="/lp/laser-masterclass/assets/cosmo-img/footer-logo.png" alt="Cosmodentofacial-Academy" />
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


                <a className="buttonLink" href="https://rzp.io/rzp/BtM5X4a"><button type="button" className="btn btn-large verticalButton">Book Now</button></a>


                {/* start floating menu */}
                <div className="floating-container">
                  <div className="floating-menu">
                    <a href="https://rzp.io/rzp/BtM5X4a" className="button welcome-one__btn thm-btn">Book Now</a>
                    <span><i className="fa-solid fa-calendar-days"></i>21st September, 2025</span>
                    <span><i className="fa-solid fa-clock"></i>10:00 AM Onwards</span>
                    <span><i className="fa-solid fa-home"></i>Venue : Chandigarh, Lords Inn Zirakpur</span>
                    <div className="floating-menu-price">
                      <span style={{ fontFamily: "Calibri, sans-serif" }}>₹2999</span>
                      <p style={{ fontFamily: "Calibri, sans-serif" }}><s>₹4999</s></p>
                      <p className="text-blink valid-till">
                                    Valid Till 31st August !</p>
                    </div>
                  </div>
                </div>
                {/* end floating menu */}

                {/* valid till 31st august same day registration 2999 */}

                {/* start phone floating menu */}
                <div className="floating-container-phone">
                  <div className="floating-menu-phone">
                    <a href="https://rzp.io/rzp/BtM5X4a" className="button welcome-one__btn thm-btn">Book Now</a>
                    <div className="booking-details">
                      <p><i className="fa-solid fa-calendar-days"></i>21st September, 2025</p>
                      <p><i className="fa-solid fa-clock"></i>10:00 AM Onwards</p>
                      <p><i className="fa-solid fa-home"></i>Venue : Chandigarh, <br /> Lords Inn Zirakpur</p>
                    </div>
                    <div className="floating-menu-price">
                      <span style={{ fontFamily: "Calibri, sans-serif" }}>₹2999</span>
                      <p style={{ fontFamily: "Calibri, sans-serif" }}><s>₹4999</s></p>
                      <p style={{ color: "red", fontSize: ".8rem", marginTop: "-11px", fontWeight: "700" }} className="text-blink valid-till">
                                    Valid Till 31st August !</p>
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
                            <a href="tel:+929999332244"><i class="fa-solid fa-phone"></i></a>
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
