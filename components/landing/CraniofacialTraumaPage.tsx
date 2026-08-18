"use client";

import { useEffect } from "react";

export default function CraniofacialTraumaPage() {
    useEffect(() => {
        const cleanups: Array<() => void> = [];

        // ---- Lead popup ----
        const overlay = document.getElementById("omfLeadOverlay");
        const form = document.getElementById("omfLeadForm") as HTMLFormElement | null;

        const openLead = (e?: Event) => {
            if (e) e.preventDefault();
            overlay?.classList.add("omf-lead--open");
            document.body.style.overflow = "hidden";
        };
        const closeLead = (e?: Event) => {
            if (e && e.target !== overlay) return;
            overlay?.classList.remove("omf-lead--open");
            document.body.style.overflow = "";
        };
        const forceClose = () => {
            overlay?.classList.remove("omf-lead--open");
            document.body.style.overflow = "";
        };

        // Any "Enroll Now" / "Secure ... Seat" CTA opens the popup
        const triggers = Array.from(
            document.querySelectorAll<HTMLAnchorElement>(
                '.omf-header__btn, .omf-btn--primary, .omf-float a, a[href="#secure-seat"]'
            )
        );
        triggers.forEach((el) => {
            el.addEventListener("click", openLead);
            cleanups.push(() => el.removeEventListener("click", openLead));
        });

        if (overlay) {
            overlay.addEventListener("click", closeLead);
            cleanups.push(() => overlay.removeEventListener("click", closeLead));
        }
        const closeBtn = document.querySelector(".omf-lead-close");
        if (closeBtn) {
            closeBtn.addEventListener("click", forceClose);
            cleanups.push(() => closeBtn.removeEventListener("click", forceClose));
        }

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") forceClose();
        };
        document.addEventListener("keydown", onKey);
        cleanups.push(() => document.removeEventListener("keydown", onKey));

        // Form is presentational for now - no backend endpoint in the static export.
        const onSubmit = (e: Event) => {
            e.preventDefault();
            const success = document.getElementById("omfLeadSuccess");
            if (form && success) {
                form.style.display = "none";
                success.style.display = "block";
            }
        };
        if (form) {
            form.addEventListener("submit", onSubmit);
            cleanups.push(() => form.removeEventListener("submit", onSubmit));
        }

        // ---- Floating bars ----
        const floats = document.querySelectorAll(".omf-float");
        const footer = document.querySelector(".omf-footer");
        const hero = document.querySelector(".omf-hero") as HTMLElement | null;
        const updateFloat = () => {
            const scrolled = window.scrollY > (hero ? hero.offsetHeight : 300);
            const footerVisible =
                !!footer && footer.getBoundingClientRect().top < window.innerHeight;
            floats.forEach((el) => {
                if (scrolled && !footerVisible) el.classList.add("omf-float--show");
                else el.classList.remove("omf-float--show");
            });
        };
        window.addEventListener("scroll", updateFloat, { passive: true });
        cleanups.push(() => window.removeEventListener("scroll", updateFloat));
        updateFloat();

        // ---- Countdown ----
        const end = new Date("December 31, 2025 23:59:59").getTime();
        const timer = window.setInterval(() => {
            const el = document.querySelector(".phone-timer");
            if (!el) return;
            const diff = end - Date.now();
            if (diff < 0) {
                el.textContent = "Enrollment closed!";
                return;
            }
            const d = Math.floor(diff / 86400000);
            const h = Math.floor((diff % 86400000) / 3600000);
            const m = Math.floor((diff % 3600000) / 60000);
            const s = Math.floor((diff % 60000) / 1000);
            el.textContent = `${d}d ${h}h ${m}m ${s}s`;
        }, 1000);
        cleanups.push(() => window.clearInterval(timer));

        // ---- Vendor plugins (jQuery / WOW / Owl) ----
        let cancelled = false;
        const loadScript = (src: string) =>
            new Promise<void>((resolve, reject) => {
                const existing = document.querySelector(`script[src="${src}"]`);
                if (existing) return resolve();
                const s = document.createElement("script");
                s.src = src;
                s.async = false;
                s.onload = () => resolve();
                s.onerror = () => reject(new Error(src));
                document.body.appendChild(s);
            });

        (async () => {
            try {
                await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js");
                await Promise.all([
                    loadScript("https://cdnjs.cloudflare.com/ajax/libs/wow/1.1.2/wow.min.js"),
                    loadScript("https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/owl.carousel.min.js"),
                ]);
                if (cancelled) return;

                const w = window as any;
                if (w.WOW) new w.WOW().init();

                const $ = w.jQuery;
                if ($ && $.fn.owlCarousel) {
                    $(".omf-why-carousel").owlCarousel({
                        loop: true,
                        autoplay: true,
                        autoplayTimeout: 3000,
                        smartSpeed: 600,
                        items: 1,
                        nav: false,
                        dots: true,
                        animateOut: "fadeOut",
                    });
                    $(".omf-testimonial-carousel").owlCarousel({
                        loop: true,
                        autoplay: true,
                        autoplayTimeout: 5000,
                        smartSpeed: 700,
                        margin: 20,
                        nav: true,
                        dots: true,
                        navText: [
                            '<i class="fa-solid fa-chevron-left"></i>',
                            '<i class="fa-solid fa-chevron-right"></i>',
                        ],
                        responsive: {
                            0: { items: 1, nav: false },
                            768: { items: 2 },
                            1200: { items: 2 },
                        },
                    });
                }
            } catch {
                /* vendor script failed to load - page still renders */
            }
        })();

        return () => {
            cancelled = true;
            cleanups.forEach((fn) => fn());
            document.body.style.overflow = "";
        };
    }, []);

    return (
        <>
            <div className="page-wrapper">

              {/* ══════════════════════════════════════════
                   HEADER
              ══════════════════════════════════════════ */}
              <header className="omf-header">
                <p className="omf-header__text">
                  <span className="omf-header__desktop-text"><i className="fa-solid fa-globe"></i> Available Online Worldwide</span>
                  <span className="omf-header__sep omf-header__extra">|</span>
                  <span className="omf-header__extra"><i className="fa-solid fa-users"></i> <b className="omf-header__highlight">Limited Seats</b> for the 2-Day Hands-on Surgical Bootcamp</span>
                  <span className="omf-header__fomo">
                    <span className="omf-header__fomo-dot"></span>
                    <span className="omf-header__fomo-track">
                      <span><b>12 seats</b> left for the Lab Bootcamp</span>
                      <span className="omf-header__fomo-sep">·</span>
                      <span><b>23 doctors</b> enrolled this week</span>
                      <span className="omf-header__fomo-sep">·</span>
                      <span>Next batch <b>closing soon</b></span>
                      <span className="omf-header__fomo-sep">·</span>
                      <span><b>12 seats</b> left for the Lab Bootcamp</span>
                      <span className="omf-header__fomo-sep">·</span>
                      <span><b>23 doctors</b> enrolled this week</span>
                      <span className="omf-header__fomo-sep">·</span>
                      <span>Next batch <b>closing soon</b></span>
                    </span>
                  </span>
                </p>
                <a href="#secure-seat" className="omf-header__btn">Enroll Now</a>
              </header>

              {/* ══════════════════════════════════════════
                   HERO
              ══════════════════════════════════════════ */}
              <section className="omf-hero">
                <div className="container">
                  <div className="row align-items-center g-5">

                    {/* Left: Image */}
                    <div className="col-lg-5 col-12">
                      <div className="omf-hero-imgwrap">
                        <img src="/lp/craniofacial-trauma/cosmo-img/hero-img.webp" alt="Dr. Ujjwal Prem" className="omf-hero-img" />
                      </div>
                    </div>

                    {/* Right: Copy */}
                    <div className="col-lg-7 col-12">
                      <span className="omf-eyebrow mb-2 d-inline-flex"><i className="fa-solid fa-graduation-cap"></i> Shadow Programme</span>
                      <div className="omf-hero-proof mb-3">
                        <div className="omf-hero-stars">★★★★★</div>
                        <span>Trusted by 500+ dental professionals across India</span>
                      </div>

                      <h1 className="omf-hero-title">
                        Stop Referring Away<br />
                        <span className="omf-accent">Craniofacial Emergencies.</span><br />
                        Become the Confident<br />First Responder in Your Region.
                      </h1>

                      <p className="omf-hero-sub">
                        The definitive <strong>Hybrid Programme</strong> bridging the gap between dental school theory and real-world oral &amp; maxillofacial surgery — from acute trauma management to Virtual Surgical Planning &amp; 3D reconstruction.
                      </p>

                      <ul className="omf-hero-bullets">
                        <li><span className="omf-hero-check"><i className="fa-solid fa-check"></i></span> Diagnose &amp; manage midface and mandibular trauma confidently</li>
                        <li><span className="omf-hero-check"><i className="fa-solid fa-check"></i></span> Master 3D Digital Workflow</li>
                        <li><span className="omf-hero-check"><i className="fa-solid fa-check"></i></span> Build a high-ticket trauma sub-practice with ER hospital tie-ups</li>
                      </ul>

                      <div className="omf-hero-cta">
                        <a href="#secure-seat" className="omf-btn omf-btn--primary omf-btn--lg">
                          <i className="fa-solid fa-lock"></i> Secure My Shadow Seat
                        </a>
                      </div>
                    </div>

                  </div>

                  {/* Stats strip */}
                  <div className="omf-hero-statsbar">
                    <div className="omf-hero-statsbar__item">
                      <span className="omf-hero-statsbar__num">12+</span>
                      <span className="omf-hero-statsbar__label">Years of Surgical Expertise</span>
                    </div>
                    <div className="omf-hero-statsbar__div"></div>
                    <div className="omf-hero-statsbar__item">
                      <span className="omf-hero-statsbar__num">500+</span>
                      <span className="omf-hero-statsbar__label">Dental Professionals Trained</span>
                    </div>
                    <div className="omf-hero-statsbar__div"></div>
                    <div className="omf-hero-statsbar__item">
                      <span className="omf-hero-statsbar__num">3</span>
                      <span className="omf-hero-statsbar__label">Phase Curriculum Blueprint</span>
                    </div>
                    <div className="omf-hero-statsbar__div"></div>
                    <div className="omf-hero-statsbar__item">
                      <span className="omf-hero-statsbar__num">100%</span>
                      <span className="omf-hero-statsbar__label">Satisfaction Guarantee</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* ══════════════════════════════════════════
                   PAIN POINT
              ══════════════════════════════════════════ */}
              <section className="omf-section omf-section--alt">
                <div className="container">
                  <div className="omf-section-head text-center">
                    <span className="omf-tagline">The Brutal Reality</span>
                    <h2 className="omf-section-title">You know the theory — but when a trauma patient walks in, you freeze.</h2>
                  </div>

                  <div className="row g-4">
                    <div className="col-lg-4 col-md-6 col-12">
                      <div className="omf-pain-card">
                        <div className="omf-pain-icon"><i className="fa-solid fa-book-skull"></i></div>
                        <h4>Textbook Definitions, Zero Confidence</h4>
                        <p>You know what Le Fort lines are — but when a midface trauma patient walks in, theory and clinical reality are worlds apart.</p>
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-12">
                      <div className="omf-pain-card">
                        <div className="omf-pain-icon"><i className="fa-solid fa-file-circle-xmark"></i></div>
                        <h4>Referring Away High-Value Cases</h4>
                        <p>Every mandibular fracture you send elsewhere is a surgical case lost — and your clinical authority walks out the door with it.</p>
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-8 col-12 mx-md-auto mx-lg-0">
                      <div className="omf-pain-card">
                        <div className="omf-pain-icon"><i className="fa-solid fa-triangle-exclamation"></i></div>
                        <h4>No Structured Pathway</h4>
                        <p>Isolated CPD lectures don't build surgical competence. No step-by-step blueprint from basic incisions to advanced 3D reconstruction.</p>
                      </div>
                    </div>
                  </div>

                </div>
              </section>

              {/* ══════════════════════════════════════════
                   SOLUTION + PATHWAY
              ══════════════════════════════════════════ */}
              <section className="omf-section">
                <div className="container">
                  <div className="omf-section-head text-center">
                    <span className="omf-tagline">The Solution</span>
                    <h2 className="omf-section-title">Introducing: The Comprehensive Programme in<br />Oral &amp; Maxillofacial Trauma</h2>
                    <p className="omf-section-sub">A <strong>Dual-Phase, Career-Accelerating Blueprint</strong> (Basic to Advanced) — designed by senior surgeons to give you the exact diagnostic, tactical, and business frameworks to run an active trauma sub-practice.</p>
                  </div>

                  <div className="row g-4">
                    <div className="col-lg-4 col-12">
                      <div className="omf-phase-card">
                        <div className="omf-phase-icon-wrap">
                          <i className="fa-solid fa-laptop-medical"></i>
                        </div>
                        <h3 className="omf-phase-title">Phase 1: Core Online</h3>
                        <p className="omf-phase-desc">Standard incisions, Champy's miniplate placement, Le Fort realignment — the surgical fundamentals delivered 100% on-demand.</p>
                      </div>
                    </div>
                    <div className="col-lg-4 col-12">
                      <div className="omf-phase-card omf-phase-card--featured">
                        <div className="omf-phase-icon-wrap">
                          <i className="fa-solid fa-cube"></i>
                        </div>
                        <h3 className="omf-phase-title">Phase 2: 3D Digital Workflow</h3>
                        <p className="omf-phase-desc">3D scanning protocols, CBCT &amp; digital workflow — next-generation virtual surgical planning with free open-source tools.</p>
                      </div>
                    </div>
                    <div className="col-lg-4 col-12">
                      <div className="omf-phase-card">
                        <div className="omf-phase-icon-wrap">
                          <i className="fa-solid fa-stethoscope"></i>
                        </div>
                        <h3 className="omf-phase-title">Phase 3: The Tactile Lab</h3>
                        <p className="omf-phase-desc">Bone plating drills, wire adaptations, microvascular suturing — 2 days of intensive hands-on cadaveric and model-based skill building.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* ══════════════════════════════════════════
                   CURRICULUM
              ══════════════════════════════════════════ */}
              <section className="omf-section omf-section--alt">
                <div className="container">
                  <div className="omf-section-head text-center">
                    <span className="omf-eyebrow"><i className="fa-solid fa-book-open"></i> Curriculum</span>
                    <h2 className="omf-section-title">Two powerful tracks. One transformative programme.</h2>
                  </div>

                  {/* Pillar 1 */}
                  <div className="omf-pillar-block omf-pillar-block--1">
                    <div className="omf-pillar-block__label">
                      <span className="omf-pillar-block__num">01</span>
                      <div>
                        <h3 className="omf-pillar-block__title">The Foundational Mechanics</h3>
                        <p className="omf-pillar-block__sub">Basic Track — Confidence from Day One</p>
                      </div>
                    </div>
                    <div className="omf-pillar-block__topics">
                      <img src="/lp/craniofacial-trauma/cosmo-img/foundational-mechanics.webp" alt="The Foundational Mechanics" className="omf-brutal-img omf-brutal-img--contain mb-3" />
                      <div className="row g-3">
                        <div className="col-lg-4 col-12">
                          <div className="omf-topic-card">
                            <i className="fas fa-cut"></i>
                            <h5>The Art of the Incision</h5>
                            <p>Master vestibular exposures, submandibular approaches, and nerve protection.</p>
                          </div>
                        </div>
                        <div className="col-lg-4 col-12">
                          <div className="omf-topic-card">
                            <i className="fas fa-tools"></i>
                            <h5>Fixation Fundamentals</h5>
                            <p>Place 1.5mm & 2.0mm miniplates along Champy's lines — no more guesswork.</p>
                          </div>
                        </div>
                        <div className="col-lg-4 col-12">
                          <div className="omf-topic-card">
                            <i className="fas fa-bolt"></i>
                            <h5>Emergency Stabilization</h5>
                            <p>Handle acute mobile segments with arch bars and eyelet wiring under pressure.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pillar 2 */}
                  <div className="omf-pillar-block omf-pillar-block--2">
                    <div className="omf-pillar-block__label">
                      <span className="omf-pillar-block__num">02</span>
                      <div>
                        <h3 className="omf-pillar-block__title">Next-Generation Digital Surgery</h3>
                        <p className="omf-pillar-block__sub">Advanced Track — The Future of Surgical Planning</p>
                      </div>
                    </div>
                    <div className="omf-pillar-block__topics">
                      <img src="/lp/craniofacial-trauma/cosmo-img/digital-surgery.webp" alt="Next-Generation Digital Surgery" className="omf-brutal-img omf-brutal-img--contain mb-3" />
                      <div className="row g-3">
                        <div className="col-lg-4 col-12">
                          <div className="omf-topic-card omf-topic-card--dark">
                            <i className="fas fa-vr-cardboard"></i>
                            <h5>Virtual Surgical Planning</h5>
                            <p>Convert DICOM CT scans into 3D models and plan reconstructions before the OR.</p>
                          </div>
                        </div>
                        <div className="col-lg-4 col-12">
                          <div className="omf-topic-card omf-topic-card--dark">
                            <i className="fas fa-print"></i>
                            <h5>Custom 3D-Printed Hardware</h5>
                            <p>Design PSIs, orbital floor templates, and surgical jigs step by step.</p>
                          </div>
                        </div>
                        <div className="col-lg-4 col-12">
                          <div className="omf-topic-card omf-topic-card--dark">
                            <i className="fas fa-procedures"></i>
                            <h5>Complex Flap Reconstruction</h5>
                            <p>Fibula and radial forearm free flaps for major tissue transfers.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-center mt-4">
                    <a href="#secure-seat" className="omf-btn omf-btn--primary">Enroll in the Programme</a>
                  </div>
                </div>
              </section>

              {/* ══════════════════════════════════════════
                   BENEFITS
              ══════════════════════════════════════════ */}
              <section className="omf-section">
                <div className="container">
                  <div className="omf-section-head text-center">
                    <span className="omf-eyebrow"><i className="fa-solid fa-gift"></i> What You Get</span>
                    <h2 className="omf-section-title">What You Receive the Moment You Complete Your Programme</h2>
                  </div>

                  <div className="row g-3">
                    <div className="col-xl-6 col-lg-6 col-6">
                      <div className="omf-benefit-card">
                        <span className="omf-benefit-num">01</span>
                        <div className="omf-benefit-icon"><i className="fa-solid fa-certificate"></i></div>
                        <div className="omf-benefit-body">
                          <h4>Participation Certificate</h4>
                          <p>Mount it on your clinic wall to instantly establish elite clinical trust with patients and local hospitals.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-6 col-lg-6 col-6">
                      <div className="omf-benefit-card">
                        <span className="omf-benefit-num">02</span>
                        <div className="omf-benefit-icon"><i className="fa-solid fa-kit-medical"></i></div>
                        <div className="omf-benefit-body">
                          <h4>Trauma Toolkit Pack <span className="omf-tier-tag">Module 2</span></h4>
                          <p>Forceps, arch bars, and a 3D-printed skull model to practice hardware adaptations at home.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-6 col-lg-6 col-6">
                      <div className="omf-benefit-card">
                        <span className="omf-benefit-num">03</span>
                        <div className="omf-benefit-icon"><i className="fa-solid fa-people-group"></i></div>
                        <div className="omf-benefit-body">
                          <h4>Lifelong Case Consult Network <span className="omf-tier-tag">Module 2</span></h4>
                          <p>Upload anonymized CT scans and get real-time sequencing help from faculty in a private closed group.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-6 col-lg-6 col-6">
                      <div className="omf-benefit-card">
                        <span className="omf-benefit-num">04</span>
                        <div className="omf-benefit-icon"><i className="fa-solid fa-hospital"></i></div>
                        <div className="omf-benefit-body">
                          <h4>Practice Setup Blueprint</h4>
                          <p>Secure ER hospital tie-ups, draft medico-legal consents, and price surgical cases for maximum revenue.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* ══════════════════════════════════════════
                   BEFORE / AFTER
              ══════════════════════════════════════════ */}
              <section className="omf-section omf-section--alt">
                <div className="container">
                  <div className="omf-section-head text-center">
                    <span className="omf-tagline">Your Transformation</span>
                    <h2 className="omf-section-title">This Programme doesn't just teach surgery — it changes the entire trajectory of your career.</h2>
                  </div>
                  <div className="row g-4">
                    <div className="col-lg-6 col-12">
                      <div className="omf-ba-card omf-ba-card--before">
                        <div className="omf-ba-head">
                          <div className="omf-ba-icon omf-ba-icon--before"><i className="fa-solid fa-xmark"></i></div>
                          <h3><span className="omf-before-label">Before</span> the Programme</h3>
                        </div>
                        <ul className="omf-ba-list">
                          <li><i className="fa-solid fa-xmark"></i>Paralyzed when complex trauma walks through the door.</li>
                          <li><i className="fa-solid fa-xmark"></i>Writing referral slips and losing high-value surgical cases.</li>
                          <li><i className="fa-solid fa-xmark"></i>No framework for 3D planning or digital surgery tools.</li>
                          <li><i className="fa-solid fa-xmark"></i>Uncertain about charging premium fees or approaching hospitals.</li>
                          <li><i className="fa-solid fa-xmark"></i>Feeling stagnant with no clear clinical upgrade path.</li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-lg-6 col-12">
                      <div className="omf-ba-card omf-ba-card--after">
                        <div className="omf-ba-head">
                          <div className="omf-ba-icon omf-ba-icon--after"><i className="fa-solid fa-check"></i></div>
                          <h3><span className="omf-after-label">After</span> the Programme</h3>
                        </div>
                        <ul className="omf-ba-list">
                          <li><i className="fa-solid fa-check"></i>Confident first responder managing craniofacial emergencies independently.</li>
                          <li><i className="fa-solid fa-check"></i>Converting trauma cases into high-ticket treatments at your own clinic.</li>
                          <li><i className="fa-solid fa-check"></i>Fluent in 3D workflow, process design, and surgical jigs.</li>
                          <li><i className="fa-solid fa-check"></i>Hospital tie-ups secured, consents drafted, cases priced for profit.</li>
                          <li><i className="fa-solid fa-check"></i>Recognized as the go-to OMS specialist in your region.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* ══════════════════════════════════════════
                   PRICING TIERS
              ══════════════════════════════════════════ */}
              <section className="omf-section" id="secure-seat">
                <div className="container">
                  <div className="omf-section-head text-center">
                    <span className="omf-eyebrow"><i className="fa-solid fa-layer-group"></i> Pricing</span>
                    <h2 className="omf-section-title">Two investment levels. One life-changing programme.</h2>
                  </div>

                  {/* Unified comparison panel */}
                  <div className="omf-cmp">

                    {/* Column headers */}
                    <div className="omf-cmp__head">
                      <div className="omf-cmp__feature-col">
                        <div>
                          <span className="omf-eyebrow mb-2 d-inline-flex"><i className="fa-solid fa-layer-group"></i> Choose Your Plan</span>
                          <p className="omf-cmp__fc-label">Programme in Oral &amp; Maxillofacial Trauma</p>
                          <p className="omf-cmp__fc-sub">Select the tier that matches your learning goal and budget.</p>
                        </div>
                        <ul className="omf-cmp__fc-stats">
                          <li><i className="fa-solid fa-circle-check"></i> 12+ Modules</li>
                          <li><i className="fa-solid fa-circle-check"></i> Certificate on Completion</li>
                          <li><i className="fa-solid fa-circle-check"></i> 100% Satisfaction Guarantee</li>
                        </ul>
                      </div>
                      <div className="omf-cmp__plan">
                        <span className="omf-cmp__plan-tag">Module 1</span>
                        <p className="omf-cmp__plan-name">Online Programme</p>
                        <p className="omf-cmp__plan-mode"><i className="fa-solid fa-wifi"></i> Online Only</p>
                        <p className="omf-cmp__plan-price">₹15,000</p>
                        <a href="https://rzp.io/rzp/fEgpk7w" target="_blank" className="omf-btn omf-btn--outline omf-btn--full">Enroll Now</a>
                      </div>
                      <div className="omf-cmp__plan omf-cmp__plan--featured">
                        <div className="omf-cmp__popular"><i className="fa-solid fa-fire-flame-curved"></i> Most Popular</div>
                        <span className="omf-cmp__plan-tag omf-cmp__plan-tag--light">Module 2</span>
                        <p className="omf-cmp__plan-name">Shadow Programme</p>
                        <p className="omf-cmp__plan-mode"><i className="fa-solid fa-dumbbell"></i> Hybrid + 2-Day Lab</p>
                        <p className="omf-cmp__plan-price">₹45,000 <span className="omf-cmp__plan-note">incl. ₹60k material</span></p>
                        <a href="https://rzp.io/rzp/xlvEM6d" target="_blank" className="omf-btn omf-btn--cream omf-btn--full">Enroll Now</a>
                      </div>
                    </div>

                    {/* Feature rows */}
                    <div className="omf-cmp__row">
                      <div className="omf-cmp__label">100% On-Demand Digital Lectures</div>
                      <div className="omf-cmp__cell"><i className="fa-solid fa-check omf-cmp__yes"></i></div>
                      <div className="omf-cmp__cell omf-cmp__cell--dark"><i className="fa-solid fa-check omf-cmp__yes--light"></i></div>
                    </div>
                    <div className="omf-cmp__row">
                      <div className="omf-cmp__label">3D Printing &amp; VSP Software Drills</div>
                      <div className="omf-cmp__cell"><i className="fa-solid fa-check omf-cmp__yes"></i></div>
                      <div className="omf-cmp__cell omf-cmp__cell--dark"><i className="fa-solid fa-check omf-cmp__yes--light"></i></div>
                    </div>
                    <div className="omf-cmp__row">
                      <div className="omf-cmp__label">Live Case Review Webinars</div>
                      <div className="omf-cmp__cell"><i className="fa-solid fa-check omf-cmp__yes"></i></div>
                      <div className="omf-cmp__cell omf-cmp__cell--dark"><i className="fa-solid fa-check omf-cmp__yes--light"></i></div>
                    </div>
                    <div className="omf-cmp__row">
                      <div className="omf-cmp__label">Practice Setup Blueprint Module</div>
                      <div className="omf-cmp__cell"><i className="fa-solid fa-check omf-cmp__yes"></i></div>
                      <div className="omf-cmp__cell omf-cmp__cell--dark"><i className="fa-solid fa-check omf-cmp__yes--light"></i></div>
                    </div>
                    <div className="omf-cmp__row">
                      <div className="omf-cmp__label">Participation Certificate</div>
                      <div className="omf-cmp__cell"><span className="omf-cmp__note">Digital</span></div>
                      <div className="omf-cmp__cell omf-cmp__cell--dark"><span className="omf-cmp__note omf-cmp__note--light">Physical</span></div>
                    </div>
                    <div className="omf-cmp__row">
                      <div className="omf-cmp__label">2-Day Intensive Hands-on</div>
                      <div className="omf-cmp__cell"><i className="fa-solid fa-minus omf-cmp__no"></i></div>
                      <div className="omf-cmp__cell omf-cmp__cell--dark"><i className="fa-solid fa-check omf-cmp__yes--light"></i></div>
                    </div>
                    <div className="omf-cmp__row">
                      <div className="omf-cmp__label">Physical Surgical Starter Kit</div>
                      <div className="omf-cmp__cell"><i className="fa-solid fa-minus omf-cmp__no"></i></div>
                      <div className="omf-cmp__cell omf-cmp__cell--dark"><i className="fa-solid fa-check omf-cmp__yes--light"></i></div>
                    </div>
                    <div className="omf-cmp__row omf-cmp__row--last">
                      <div className="omf-cmp__label">Lifetime Community Consult Access</div>
                      <div className="omf-cmp__cell"><i className="fa-solid fa-minus omf-cmp__no"></i></div>
                      <div className="omf-cmp__cell omf-cmp__cell--dark"><i className="fa-solid fa-check omf-cmp__yes--light"></i></div>
                    </div>

                  </div>

                  {/* Mobile pricing cards (shown only on mobile, hides table) */}
                  <div className="omf-cmp-cards">
                    {/* Module 1 */}
                    <div className="omf-cmp-card">
                      <span className="omf-cmp-card__tag">Module 1</span>
                      <h3 className="omf-cmp-card__name">Online Programme</h3>
                      <p className="omf-cmp-card__mode"><i className="fa-solid fa-wifi"></i> Online Only</p>
                      <p className="omf-cmp-card__price">₹15,000</p>
                      <ul className="omf-cmp-card__features">
                        <li className="omf-cmp-card__feat--yes"><i className="fa-solid fa-check"></i> 100% On-Demand Digital Lectures</li>
                        <li className="omf-cmp-card__feat--yes"><i className="fa-solid fa-check"></i> 3D Printing &amp; VSP Software Drills</li>
                        <li className="omf-cmp-card__feat--yes"><i className="fa-solid fa-check"></i> Live Case Review Webinars</li>
                        <li className="omf-cmp-card__feat--yes"><i className="fa-solid fa-check"></i> Practice Setup Blueprint Module</li>
                        <li className="omf-cmp-card__feat--yes"><i className="fa-solid fa-check"></i> Digital Participation Certificate</li>
                        <li className="omf-cmp-card__feat--no"><i className="fa-solid fa-xmark"></i> 2-Day Intensive Hands-on Lab</li>
                        <li className="omf-cmp-card__feat--no"><i className="fa-solid fa-xmark"></i> Physical Surgical Starter Kit</li>
                        <li className="omf-cmp-card__feat--no"><i className="fa-solid fa-xmark"></i> Lifetime Community Consult Access</li>
                      </ul>
                      <a href="https://rzp.io/rzp/fEgpk7w" target="_blank" className="omf-btn omf-btn--outline omf-btn--full">Enroll in Online Programme</a>
                    </div>
                    {/* Module 2 */}
                    <div className="omf-cmp-card omf-cmp-card--featured">
                      <div className="omf-cmp-card__popular"><i className="fa-solid fa-fire-flame-curved"></i> Most Popular</div>
                      <span className="omf-cmp-card__tag omf-cmp-card__tag--light">Module 2</span>
                      <h3 className="omf-cmp-card__name">Shadow Programme</h3>
                      <p className="omf-cmp-card__mode"><i className="fa-solid fa-dumbbell"></i> Hybrid + 2-Day Lab</p>
                      <p className="omf-cmp-card__price">₹45,000 <span className="omf-cmp-card__note">₹60,000 worth of material included</span></p>
                      <ul className="omf-cmp-card__features">
                        <li className="omf-cmp-card__feat--yes"><i className="fa-solid fa-check"></i> 100% On-Demand Digital Lectures</li>
                        <li className="omf-cmp-card__feat--yes"><i className="fa-solid fa-check"></i> 3D Printing &amp; VSP Software Drills</li>
                        <li className="omf-cmp-card__feat--yes"><i className="fa-solid fa-check"></i> Live Case Review Webinars</li>
                        <li className="omf-cmp-card__feat--yes"><i className="fa-solid fa-check"></i> Practice Setup Blueprint Module</li>
                        <li className="omf-cmp-card__feat--yes"><i className="fa-solid fa-check"></i> Physical Participation Certificate</li>
                        <li className="omf-cmp-card__feat--yes"><i className="fa-solid fa-check"></i> 2-Day Intensive Hands-on Lab</li>
                        <li className="omf-cmp-card__feat--yes"><i className="fa-solid fa-check"></i> Physical Surgical Starter Kit</li>
                        <li className="omf-cmp-card__feat--yes"><i className="fa-solid fa-check"></i> Lifetime Community Consult Access</li>
                      </ul>
                      <a href="https://rzp.io/rzp/xlvEM6d" target="_blank" className="omf-btn omf-btn--cream omf-btn--full">Enroll in Shadow Programme</a>
                    </div>
                  </div>

                  {/* Guarantee */}
                  <div className="omf-guarantee">
                    <div className="omf-guarantee__icon"><i className="fa-solid fa-shield-halved"></i></div>
                    <div>
                      <h4>Our 100% Structural Confidence Guarantee</h4>
                      <p>If after the first 3 online modules you don't feel entirely more confident reading a complex trauma CT scan and planning an approach than you did during your entire dental school career — write to us for a <strong>full, no-questions-asked refund.</strong></p>
                    </div>
                  </div>

                </div>
              </section>

              {/* ══════════════════════════════════════════
                   WHY CHOOSE US
              ══════════════════════════════════════════ */}
              <section className="omf-section omf-section--alt">
                <div className="container">
                  <div className="omf-section-head text-center">
                    <span className="omf-tagline">Why Choose Us?</span>
                    <h2 className="omf-section-title">We Don't Just Teach Oral Surgery — We Build Surgical Careers.</h2>
                  </div>

                  <div className="row align-items-stretch g-4">
                    {/* Award card */}
                    <div className="col-xl-4 col-lg-4 col-12">
                      <div className="omf-why-award-card">
                        <div className="owl-carousel owl-theme omf-why-carousel">
                          <div className="omf-why-slide"><img src="/lp/craniofacial-trauma/cosmo-img/why-choose-us.webp" alt="Why Choose Us" /></div>
                          <div className="omf-why-slide"><img src="/lp/craniofacial-trauma/cosmo-img/carousel-img1.webp" alt="Why Choose Us" /></div>
                          <div className="omf-why-slide"><img src="/lp/craniofacial-trauma/cosmo-img/carousel-img2.webp" alt="Why Choose Us" /></div>
                          <div className="omf-why-slide"><img src="/lp/craniofacial-trauma/cosmo-img/carousel-img3.webp" alt="Why Choose Us" /></div>
                        </div>
                        <p className="omf-why-quote">
                          <i className="fa-solid fa-quote-left"></i>&nbsp;
                          500+ Dental Professionals Empowered with Advanced Surgical Skills.
                          &nbsp;<i className="fa-solid fa-quote-right"></i>
                        </p>
                      </div>
                    </div>

                    {/* 4 why boxes */}
                    <div className="col-xl-8 col-lg-8 col-12">
                      <div className="row g-4 h-100">
                        <div className="col-md-6 col-6">
                          <div className="omf-why-card">
                            <div className="omf-why-icon"><i className="fa-solid fa-shield-heart"></i></div>
                            <div className="omf-why-body">
                              <h4>Confidence in Every Procedure</h4>
                              <p>Manage craniofacial trauma with precision, speed, and clinical authority.</p>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-6">
                          <div className="omf-why-card">
                            <div className="omf-why-icon"><i className="fa-solid fa-user-doctor"></i></div>
                            <div className="omf-why-body">
                              <h4>Techniques from Real ORs</h4>
                              <p>Every technique is battle-tested in real surgical environments.</p>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-6">
                          <div className="omf-why-card">
                            <div className="omf-why-icon"><i className="fa-solid fa-brain"></i></div>
                            <div className="omf-why-body">
                              <h4>Master the Logic, Not Steps</h4>
                              <p>We teach the WHY so you can adapt to any trauma case.</p>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-6">
                          <div className="omf-why-card">
                            <div className="omf-why-icon"><i className="fa-solid fa-route"></i></div>
                            <div className="omf-why-body">
                              <h4>Personalised Pathways</h4>
                              <p>Curriculum adapts whether you're a fresh BDS or experienced clinician.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* ══════════════════════════════════════════
                   TESTIMONIALS
              ══════════════════════════════════════════ */}
              <section className="omf-testimonial-section">
                <div className="container">

                  <div className="omf-section-head text-center mb-5">
                    <span className="omf-eyebrow"><i className="fa-solid fa-star"></i> Alumni Reviews</span>
                    <h2 className="omf-testimonial-heading">From Confused to Confident</h2>
                    <p className="omf-testimonial-sub">Real experiences from dental professionals who took the leap.</p>
                  </div>

                  <div className="owl-carousel owl-theme omf-testimonial-carousel">

                    <div className="omf-tcard">
                      <div className="omf-tcard__quote">"</div>
                      <p className="omf-tcard__text">As Dr. Ujjwal's mentor, I've seen his passion grow. His teaching blends deep surgical expertise with a clinically grounded approach, making complex techniques genuinely accessible.</p>
                      <div className="omf-tcard__footer">
                        <div className="omf-tcard__stars">
                          <i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i>
                        </div>
                        <div className="omf-tcard__author">
                          <div className="omf-img-ph omf-img-ph--avatar"><i className="fa-solid fa-camera"></i></div>
                          <div>
                            <strong>Prof. R. Sharma</strong>
                            <span>Mentor &amp; OMS Expert</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="omf-tcard">
                      <div className="omf-tcard__quote">"</div>
                      <p className="omf-tcard__text">The hands-on lab was a game-changer. I went from referring every trauma case to confidently managing mandibular fractures within weeks of completing the programme.</p>
                      <div className="omf-tcard__footer">
                        <div className="omf-tcard__stars">
                          <i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i>
                        </div>
                        <div className="omf-tcard__author">
                          <div className="omf-img-ph omf-img-ph--avatar"><i className="fa-solid fa-camera"></i></div>
                          <div>
                            <strong>Dr. S. Kapoor</strong>
                            <span>BDS Graduate, Programme Alumni</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="omf-tcard">
                      <div className="omf-tcard__quote">"</div>
                      <p className="omf-tcard__text">I now have two ER hospital tie-ups and a clear pricing structure for trauma cases. The Practice Setup module alone was worth the entire investment many times over.</p>
                      <div className="omf-tcard__footer">
                        <div className="omf-tcard__stars">
                          <i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i>
                        </div>
                        <div className="omf-tcard__author">
                          <div className="omf-img-ph omf-img-ph--avatar"><i className="fa-solid fa-camera"></i></div>
                          <div>
                            <strong>Dr. M. Reddy</strong>
                            <span>Oral Surgeon, Programme Alumni</span>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </section>

              {/* ══════════════════════════════════════════
                   MEET YOUR MENTORS
              ══════════════════════════════════════════ */}
              <section className="omf-section omf-about">
                <div className="container">
                  <div className="omf-section-head text-center">
                    <span className="omf-eyebrow"><i className="fa-solid fa-user-doctor"></i> Meet Your Mentors</span>
                    <h2 className="omf-about-title">Learn From Industry-Leading Surgeons</h2>
                  </div>

                  {/* Dr. Hitinder Jeet Pal */}
                  <div className="row align-items-center g-5 omf-mentor-row">
                    <div className="col-lg-5 col-12">
                      <img src="/lp/craniofacial-trauma/cosmo-img/hitinder.webp" alt="Dr. Hitinder Jeet Pal" className="omf-about-img omf-coinstr-img" />
                    </div>
                    <div className="col-lg-7 col-12">
                      <h3 className="omf-mentor-name">Dr. Hitinder Jeet Pal</h3>
                      <p className="omf-coinstr-creds">M.B.B.S &middot; DLO &middot; DNB (ENT)</p>
                      <p className="omf-about-text">Dr. Hitinder Jeet Pal is an ENT and Head &amp; Neck surgeon with 15 years of experience performing the full spectrum of ENT procedures &mdash; from basic ENT care to advanced head and neck onco &amp; skull base surgeries, and facial plastic surgeries such as rhinoplasty and maxillofacial trauma &mdash; independently, averaging 50 surgeries a month, with expertise spanning ear, nose, throat, head &amp; neck oncology and skull base procedures. He holds an M.B.B.S from Govt. Medical College, Tirunelveli, a D.L.O from Dayanand Medical College, Ludhiana, and a DNB (ENT) from St. Stephens Hospital, Delhi, and currently consults at Fims Hospital, Bhagwan Das Hospital, Cygnus JK Hindu Hospital, Maharaja Agarsein Charitable Hospital and Oscar Hospital in Sonipat. Alongside his clinical practice, Dr. Pal has an extensive teaching background, having served as senior resident faculty at Gyan Sagar Medical College, Rajpura, and Mata Gujri Medical College, Kishanganj, and as ENT faculty for various NEET PG coaching institutes (including Dr. Bhatia, IAMS, and PGDIAMS) from 2013 to 2020, and has attended 24+ workshops, conferences and hands-on cadaver dissection courses &mdash; including at AIIMS New Delhi, HCG Cancer Hospital and Sir Ganga Ram Hospital &mdash; in facial trauma, rhinoplasty, neck dissection and skull base surgery.</p>
                    </div>
                  </div>

                  <hr className="omf-mentor-divider" />

                  {/* Dr. Ujjwal Prem */}
                  <div className="row align-items-center g-5 omf-mentor-row">
                    <div className="col-lg-5 col-12">
                      <img src="/lp/craniofacial-trauma/cosmo-img/dr-ujjwal.webp" alt="Dr. Ujjwal Prem" className="omf-about-img omf-coinstr-img" />
                    </div>
                    <div className="col-lg-7 col-12">
                      <h3 className="omf-mentor-name">Dr. Ujjwal Prem</h3>
                      <p className="omf-coinstr-creds">MDS &middot; Oral &amp; Maxillofacial Surgery</p>
                      <p className="omf-about-text">Dr. Ujjwal Prem, MDS post-graduate with over 12+ years of experience, is a leader in Oral &amp; Maxillofacial Surgery and laser dentistry. He has trained 500+ dental professionals across India and is passionate about closing the massive gap between dental school education and real-world surgical confidence.</p>
                      <p className="omf-about-text mt-3">Having recognized the urgent need for structured, clinically-proven OMS training for BDS graduates, Dr. Prem designed this Programme as a dual-phase blueprint that builds diagnostic mastery, tactical skill, and a monetizable trauma sub-practice from the ground up.</p>
                    </div>
                  </div>

                  <div className="text-center mt-5">
                    <a href="#" className="omf-btn omf-btn--primary">Enroll Now</a>
                  </div>
                </div>
              </section>


              {/* ══════════════════════════════════════════
                   FOOTER
              ══════════════════════════════════════════ */}
              <footer className="omf-footer">
                <div className="container">
                  <div className="omf-footer__inner">
                    <div className="omf-footer__logo">
                      <img src="/lp/craniofacial-trauma/cosmo-img/footer-logo.png" alt="Cosmodentofacial Academy" width="110" />
                    </div>
                    <div className="omf-footer__copy">
                      <p>©2026 COSMODENTOFACIAL ACADEMY. ALL RIGHTS RESERVED</p>
                    </div>
                    <div className="omf-footer__social">
                      <span>Contact me :</span>
                      <a href="https://wa.me/918684900999"><i className="fa-brands fa-whatsapp"></i></a>
                      <a href="mailto:cosmodentofacial@gmail.com"><i className="fa-solid fa-envelope"></i></a>
                      <a href="https://www.instagram.com/cosmodentofacial?igsh=bTk3N3FmdTRmN21v"><i className="fab fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
              </footer>

              {/* Vertical side button (desktop right) */}
              <a href="#secure-seat" className="omf-side-btn">Enroll Now</a>

              {/* Vertical side button (mobile left) */}
              <a href="#secure-seat" className="omf-side-btn-mobile">Enroll Now</a>

              {/* Lead Capture Popup */}
              <div className="omf-lead-overlay" id="omfLeadOverlay">
                <div className="omf-lead-modal">
                  <button className="omf-lead-close">&times;</button>

                  {/* Dark header */}
                  <div className="omf-lead-head">
                    <span className="omf-lead-head__tag"><i className="fa-solid fa-lock"></i> Secure Your Seat</span>
                    <h2 className="omf-lead-title">Programme in OMF Trauma</h2>
                    <p className="omf-lead-sub">Fill your details — we'll reach out within 24 hrs.</p>
                  </div>

                  {/* Form body */}
                  <div className="omf-lead-body">
                    <form className="omf-lead-form" id="omfLeadForm">
                      <div className="omf-lead-row">
                        <div className="omf-lead-field">
                          <label>Full Name <span>*</span></label>
                          <input type="text" name="name" placeholder="Dr. Your Name" required={true} />
                        </div>
                        <div className="omf-lead-field">
                          <label>Phone <span>*</span></label>
                          <input type="tel" name="phone" placeholder="+91 98765 43210" required={true} />
                        </div>
                      </div>
                      <div className="omf-lead-field">
                        <label>Email Address <span>*</span></label>
                        <input type="email" name="email" placeholder="you@example.com" required={true} />
                      </div>
                      <div className="omf-lead-field">
                        <label>Interested In</label>
                        <select name="tier">
                          <option value="Online Programme (Online) — ₹15,000">Online Programme (Online) — ₹15,000</option>
                          <option value="Shadow Programme (Hybrid) — ₹45,000">Shadow Programme (Hybrid) — ₹45,000</option>
                          <option value="Not sure yet">Not sure yet</option>
                        </select>
                      </div>
                      <button type="submit" className="omf-btn omf-btn--primary omf-btn--full omf-lead-submit">
                        <span className="omf-lead-submit-text"><i className="fa-solid fa-paper-plane"></i> Send My Enquiry</span>
                        <span className="omf-lead-loading" style={{ display: "none" }}><i className="fa-solid fa-spinner fa-spin"></i> Sending…</span>
                      </button>
                      <p className="omf-lead-trust"><i className="fa-solid fa-shield-halved"></i> 100% secure &amp; never shared.</p>
                    </form>

                    <div className="omf-lead-success" id="omfLeadSuccess" style={{ display: "none" }}>
                      <div className="omf-lead-success__icon"><i className="fa-solid fa-circle-check"></i></div>
                      <h3>Thank You!</h3>
                      <p>We've received your enquiry and will contact you within 24 hours.</p>
                    </div>
                  </div>
                </div>
              </div>


            </div>{/* /.page-wrapper */}

        </>
    );
}
