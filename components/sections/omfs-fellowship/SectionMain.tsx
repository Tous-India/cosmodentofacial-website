import Link from "next/link";

export default function SectionMain() {
    return (
        <>
            {/* ===== PAIN POINT — mirrors vl-about-area pattern ===== */}
            <section className="vl-about-area fix pt-100 pb-70">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 mb-30">
                            <div className="vl-about-area2 mr-20">
                                <div className="vl-about-thumb-box2 p-relative">
                                    <div className="vl-about-area-thumb1 reveal image-anime">
                                        <img className="w-100" src="/assets/img/slider/3.webp" alt="Surgical training" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 mb-30 vl-about-content-box">
                            <h3 className="subtitle" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>The Brutal Reality</h3>
                            <h2 className="about-us title text-anime-style-3">Dental school prepares you to treat a cavity — but paralyzes you when a fractured jaw walks in.</h2>
                            <p className="para" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                Most BDS graduates step into the real world with plenty of textbook definitions of Le Fort lines, but near-zero practical confidence when a patient presents with acute midface trauma or a severely displaced mandibular angle fracture.
                            </p>
                            <p className="para" data-aos="fade-up" data-aos-duration={800} data-aos-delay={400}>
                                You either panic, or you immediately write a referral slip — sending away a high-value surgical case, losing clinical authority in your area, and watching a senior maxillofacial surgeon take over.
                            </p>
                            <p className="para" data-aos="fade-up" data-aos-duration={800} data-aos-delay={500}>
                                <strong>You don't need another textbook.</strong> You need a structured, step-by-step blueprint that takes you from basic intraoral incisions to advanced virtual 3D surgical planning and reconstruction.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== SOLUTION + 3 PHASES — mirrors vl-service-bg-2 service section ===== */}
            <section className="vl-service-bg-2 fix pt-100 pb-70">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <div className="vl-service-section-title">
                                <div className="vl-section-title2 text-center mb-60">
                                    <h5 className="subtitle" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                        The Solution
                                    </h5>
                                    <h2 className="title pt-16 text-anime-style-3">
                                        Comprehensive Fellowship in Oral &amp; Maxillofacial Trauma
                                    </h2>
                                    <p className="para" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                        A Dual-Phase, Career-Accelerating Blueprint (Basic to Advanced) — designed by senior surgeons to give you the exact diagnostic, tactical, and business frameworks to run an active trauma sub-practice.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4 col-md-6 mb-30" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                            <div className="vl-service-icon-bo2x text-center">
                                <div className="icon">
                                    <span>
                                        <img src="/assets/img/icons/vl-service-icon-1.1.svg" alt="phase-1" />
                                    </span>
                                </div>
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="#">Phase 1: Core Online</Link>
                                    </h4>
                                    <p className="para">Standard incisions, Champy's miniplate placement, Le Fort realignment — the surgical fundamentals delivered 100% on-demand.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-30" data-aos="fade-up" data-aos-duration={800} data-aos-delay={400}>
                            <div className="vl-service-icon-bo2x text-center">
                                <div className="icon">
                                    <span>
                                        <img src="/assets/img/icons/vl-service-icon-1.2.svg" alt="phase-2" />
                                    </span>
                                </div>
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="#">Phase 2: Live Digital VSP</Link>
                                    </h4>
                                    <p className="para">3D scanning protocols, custom PSI designs, cutting jig architecture — next-generation virtual surgical planning with free open-source tools.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-30" data-aos="fade-up" data-aos-duration={800} data-aos-delay={500}>
                            <div className="vl-service-icon-bo2x text-center">
                                <div className="icon">
                                    <span>
                                        <img src="/assets/img/icons/vl-service-icon-1.3.svg" alt="phase-3" />
                                    </span>
                                </div>
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="#">Phase 3: The Tactile Lab</Link>
                                    </h4>
                                    <p className="para">Bone plating drills, wire adaptations, microvascular suturing — 3 days of intensive hands-on cadaveric and model-based skill building.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== CURRICULUM PILLAR 1 — exact l0-workshop pattern ===== */}
            <section className="l0-workshop" style={{ padding: '30px 0', marginTop: '0' }}>
                <div className="container">
                    <div className="section-title text-center">
                        <span className="section-title__tagline">Pillar 1: The Foundational Mechanics</span>
                        <h6 className="section-title__title">Basic Track — Standard Incisions to Emergency Stabilisation</h6>
                    </div>
                    <div className="row">
                        <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay="100ms">
                            <div className="l0-workshop__single">
                                <div className="l0-workshop__single-inner">
                                    <h2><i className="fas fa-cut"></i> The Art of the Incision</h2>
                                    <ul>
                                        <li>- Master clean maxillary vestibular exposures and extraoral submandibular approaches.</li>
                                        <li>- Protect critical nerve pathways at every exposure step.</li>
                                        <li>- Understand layered tissue dissection and meticulous wound closure.</li>
                                    </ul>
                                    <h2><i className="fas fa-th"></i> Fixation Fundamentals — Champy's Lines</h2>
                                    <ul>
                                        <li>- Stop guessing plate placement. Learn to place 1.5mm and 2.0mm miniplates along Champy's lines of osteosynthesis.</li>
                                        <li>- Understand tension vs. compression zones in mandibular fractures.</li>
                                        <li>- Screw angulation, monocortical vs. bicortical fixation — covered in detail.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay="200ms">
                            <div className="l0-workshop__single">
                                <div className="l0-workshop__single-inner">
                                    <h2><i className="fas fa-first-aid"></i> Emergency Stabilisation</h2>
                                    <ul>
                                        <li>- Handle acute mobile segments using stable arch bars and eyelet wiring workflows.</li>
                                        <li>- IMF (intermaxillary fixation) setup, application, and maintenance.</li>
                                        <li>- Manage soft tissue lacerations concurrent with skeletal injury.</li>
                                    </ul>
                                    <h2><i className="fas fa-bone"></i> Le Fort Fracture Realignment</h2>
                                    <ul>
                                        <li>- Classify midface fractures clinically and radiologically with confidence.</li>
                                        <li>- Step-by-step Le Fort I, II, and III reduction and fixation sequencing.</li>
                                        <li>- Understand zygomaticomaxillary complex (ZMC) approach and fixation points.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== CURRICULUM PILLAR 2 — same l0-workshop inside service-bg-2 ===== */}
            <section className="vl-service-bg-2 fix">
                <div className="l0-workshop" style={{ padding: '30px 0' }}>
                    <div className="container">
                        <div className="section-title text-center">
                            <span className="section-title__tagline">Pillar 2: Next-Generation Digital Surgery</span>
                            <h6 className="section-title__title">Advanced Track — Virtual Planning, 3D Printing &amp; Flap Reconstruction</h6>
                        </div>
                        <div className="row">
                            <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay="100ms">
                                <div className="l0-workshop__single">
                                    <div className="l0-workshop__single-inner">
                                        <h2><i className="fas fa-cube"></i> Virtual Surgical Planning (VSP)</h2>
                                        <ul>
                                            <li>- Convert patient CT scans (DICOM files) into clean 3D anatomical models using free, open-source software.</li>
                                            <li>- Simulate osteotomies, reductions, and fixation digitally before the operating room.</li>
                                            <li>- Generate accurate pre-operative planning reports and presentations.</li>
                                        </ul>
                                        <h2><i className="fas fa-print"></i> Custom 3D-Printed Hardware</h2>
                                        <ul>
                                            <li>- Design Patient-Specific Implants (PSIs), orbital floor templates, and surgical drilling jigs.</li>
                                            <li>- Understand STL file preparation, material selection, and sterilisation protocols.</li>
                                            <li>- Bridge between digital planning and intraoperative execution.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay="200ms">
                                <div className="l0-workshop__single">
                                    <div className="l0-workshop__single-inner">
                                        <h2><i className="fas fa-project-diagram"></i> Complex Flap Reconstruction</h2>
                                        <ul>
                                            <li>- Understand the structural mechanics behind major hard and soft tissue transfers.</li>
                                            <li>- Fibula free flap and radial forearm free flap — indications, design, and harvest anatomy.</li>
                                            <li>- Microvascular anastomosis concepts and recipient site preparation.</li>
                                        </ul>
                                        <h2><i className="fas fa-eye"></i> Orbital &amp; Panfacial Reconstruction</h2>
                                        <ul>
                                            <li>- Orbital floor and medial wall reconstruction using mesh and custom implants.</li>
                                            <li>- Panfacial fracture sequencing — a structured bottom-up or top-down approach.</li>
                                            <li>- Post-operative imaging assessment and complication recognition.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== WHAT YOU GET — mirrors vl-work-area with service boxes ===== */}
            <section className="vl-work-area fix pt-100 pb-70">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <div className="vl-section-title2 text-center mb-60">
                                <h5 className="subtitle" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                    Your Transformation
                                </h5>
                                <h2 className="title pt-16 text-anime-style-3">What You Get the Moment You Graduate</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-6 mb-30" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                            <div className="vl-service-icon-bo2x">
                                <div className="icon">
                                    <span>
                                        <img src="/assets/img/icons/vl-service-icon-2.1.svg" alt="certificate" />
                                    </span>
                                </div>
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="#">Prestigious Physical Fellowship Certificate</Link>
                                    </h4>
                                    <p className="para">Mount it on your clinic wall to instantly establish elite clinical trust with patients and local hospitals. Recognised by the Cosmodentofacial Academy faculty.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 mb-30" data-aos="fade-up" data-aos-duration={800} data-aos-delay={400}>
                            <div className="vl-service-icon-bo2x">
                                <div className="icon">
                                    <span>
                                        <img src="/assets/img/icons/vl-service-icon-2.2.svg" alt="toolkit" />
                                    </span>
                                </div>
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="#">Trauma Toolkit Starter Pack</Link>
                                    </h4>
                                    <p className="para">Tier 2 students receive a physical kit: high-quality wire-twisting forceps, arch bars, and a 3D-printed skull model to practice wire adaptations at home.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 mb-30" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                            <div className="vl-service-icon-bo2x">
                                <div className="icon">
                                    <span>
                                        <img src="/assets/img/icons/vl-service-icon-2.3.svg" alt="community" />
                                    </span>
                                </div>
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="#">Lifelong Case Consultation Network</Link>
                                    </h4>
                                    <p className="para">Access a private, closed-circle group where you can upload anonymized CT scans of active trauma cases and receive real-time sequencing help from faculty.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 mb-30" data-aos="fade-up" data-aos-duration={800} data-aos-delay={400}>
                            <div className="vl-service-icon-bo2x">
                                <div className="icon">
                                    <span>
                                        <img src="/assets/img/icons/vl-service-icon-2.4.svg" alt="blueprint" />
                                    </span>
                                </div>
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="#">The Practice Setup Blueprint</Link>
                                    </h4>
                                    <p className="para">A dedicated module on securing on-call ER hospital tie-ups, drafting medico-legal consents, and pricing your surgical cases for a profitable trauma sub-practice.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== MENTOR — exact vl-team-bg2 pattern from home Section5 ===== */}
            <section className="vl-team-bg2 fix pt-100 pb-100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 mb-30">
                            <div className="vl-team-sec-title2">
                                <div className="vl-section-title2 mb-60">
                                    <img src="/assets/img/about/dr-ujjwal.webp" alt="Dr. Ujjwal Prem" className="w-100 br-30" />
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 mb-30">
                            <div className="vl-team-sec-title2">
                                <div className="vl-section-title2 mb-60">
                                    <h5 className="subtitle" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>Your Mentor</h5>
                                    <h2 className="title pt-16 text-anime-style-3">Designed &amp; Delivered by Senior Surgeons</h2>
                                    <p className="para" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                        <br />
                                        This fellowship is crafted and taught by practising maxillofacial surgeons who have handled hundreds of complex trauma cases — from simple mandible fractures to complex panfacial reconstructions with free flap coverage.
                                        <br /><br />
                                        You are not learning from a textbook. You are learning from active operating-room experience, structured into a step-by-step curriculum that takes you from zero confidence to independent surgical decision-making.
                                    </p>
                                    <h6 className="dr-name"><br />— Dr. Ujjwal Prem, MDS Oral &amp; Maxillofacial Surgery</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== PRICING ===== */}
            <section className="vl-service-bg-2 fix pt-100 pb-70" id="omfs-pricing">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <div className="vl-section-title2 text-center mb-60">
                                <h5 className="subtitle" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                    Choose Your Level
                                </h5>
                                <h2 className="title pt-16 text-anime-style-3">Choose Your Level of Mastery</h2>
                                <p className="para" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                    Both tracks include the complete online curriculum. The Master Fellowship adds the tactile, hands-on lab experience that builds true surgical muscle memory.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="row justify-content-center">
                        {/* Tier 1 */}
                        <div className="col-lg-5 col-md-10 mb-30" data-aos="fade-right" data-aos-duration={800} data-aos-delay={300}>
                            <div className="omfs-price-card">
                                <div className="omfs-price-head">
                                    <span className="omfs-price-tier">Tier 1</span>
                                    <h3 className="omfs-price-name">Core Fellowship</h3>
                                    <p className="omfs-price-type">Online Only</p>
                                </div>
                                <ul className="omfs-price-list">
                                    <li><i className="fas fa-check"></i> 100% On-Demand Digital Lectures</li>
                                    <li><i className="fas fa-check"></i> 3D Printing &amp; VSP Software Drills</li>
                                    <li><i className="fas fa-check"></i> Live Case Review Webinars</li>
                                    <li><i className="fas fa-check"></i> Prestigious Fellowship Certificate</li>
                                    <li className="omfs-price-no"><i className="fas fa-times"></i> 3-Day Intensive Hands-on Lab</li>
                                    <li className="omfs-price-no"><i className="fas fa-times"></i> Physical Surgical Starter Kit</li>
                                    <li className="omfs-price-no"><i className="fas fa-times"></i> Lifetime Community Consult Access</li>
                                </ul>
                                <div className="vl-cta-btns enquire-btn" style={{ textAlign: "center", paddingBottom: "24px" }}>
                                    <a className=" " href="/contact">Enquire Now</a>
                                </div>
                            </div>
                        </div>
                        {/* Tier 2 */}
                        <div className="col-lg-5 col-md-10 mb-30" data-aos="fade-left" data-aos-duration={800} data-aos-delay={400}>
                            <div className="omfs-price-card omfs-price-card--featured">
                                <div className="omfs-price-badge">Most Popular</div>
                                <div className="omfs-price-head omfs-price-head--featured">
                                    <span className="omfs-price-tier">Tier 2</span>
                                    <h3 className="omfs-price-name">Master Fellowship</h3>
                                    <p className="omfs-price-type">Hybrid + Live Lab</p>
                                </div>
                                <ul className="omfs-price-list">
                                    <li><i className="fas fa-check"></i> 100% On-Demand Digital Lectures</li>
                                    <li><i className="fas fa-check"></i> 3D Printing &amp; VSP Software Drills</li>
                                    <li><i className="fas fa-check"></i> Live Case Review Webinars</li>
                                    <li><i className="fas fa-check"></i> 3-Day Intensive Hands-on Lab</li>
                                    <li><i className="fas fa-check"></i> Physical Surgical Starter Kit</li>
                                    <li><i className="fas fa-check"></i> Lifetime Community Consult Access</li>
                                    <li><i className="fas fa-check"></i> Prestigious Fellowship Certificate</li>
                                </ul>
                                <div className="vl-cta-btns enquire-btn" style={{ textAlign: "center", paddingBottom: "24px" }}>
                                    <a className=" " href="/contact">Secure My Seat</a>
                                </div>
                                <p className="omfs-price-note">Limited seats for the 3-day bootcamp</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== GUARANTEE + CTA — exact vl-cta-area-bg2 pattern from home Section10 ===== */}
            <section className="vl-cta-area-bg2 fix">
                <div className="container">
                    <div className="vl-cta-bg2 br-30">
                        <div className="row align-items-center">
                            <div className="col-lg-7">
                                <div className="vl-cta-content2">
                                    <h3 className="title text-anime-style-3">Our 100% Structural Confidence Guarantee</h3>
                                    <p className="para pt-16 pb-32" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                        If after the first 3 online modules you don't feel entirely more confident reading a complex trauma CT scan and planning a surgical approach than you did during your entire dental school career — write to us for a <strong>full, no-questions-asked refund.</strong>
                                    </p>
                                    <div className="vl-cta-btns enquire-btn" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                                        <a className=" " href="#omfs-pricing">Secure Your Fellowship Seat Today</a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-1" />
                            <div className="col-lg-4">
                                <div className="vl-cta-thumb2 image-anime reveal">
                                    <img className="w-100 br-30" src="/assets/img/choose/cta.webp" alt="guarantee" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
