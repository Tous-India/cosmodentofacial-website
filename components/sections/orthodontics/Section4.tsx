import Link from "next/link";

const reasons = [
    {
        icon: "fa-shield-halved",
        title: "Case-Based Learning",
        description: "Every concept is taught through real clinical scenarios, not just theory.",
    },
    {
        icon: "fa-hand-sparkles",
        title: "Hands-On Practice",
        description: "Practical sessions reinforce every module so skills transfer directly to the chair.",
    },
    {
        icon: "fa-diagram-project",
        title: "Structured, Phase-Wise Curriculum",
        description: "A clear progression from fundamentals to advanced case management.",
    },
    {
        icon: "fa-user-check",
        title: "Guidance for All Levels",
        description: "Whether you're a recent graduate or an experienced clinician, the curriculum adapts to you.",
    },
];

const audience = [
    "General dentists looking to add orthodontic services to their practice",
    "Recent dental graduates building foundational orthodontic skills",
    "Dental professionals seeking a structured, case-based refresher in orthodontics",
];

const outcomes = [
    "Confidently diagnose common malocclusions and plan appropriate treatment",
    "Bond, band, and manage fixed appliances with correct wire mechanics",
    "Read cephalograms and OPGs for accurate case analysis",
    "Correct Class II & Class III, open bite, and deep bite cases",
    "Finish cases with reliable, long-term retention protocols",
];

export default function Section4() {
    return (
        <>
            {/*================= Why choose us start =================*/}
            <section className="ortho-why">
                <div className="container">
                    <span className="ortho-eyebrow-tag">Why Choose Us</span>
                    <h2 className="ortho-block-title">We Don&rsquo;t Just Teach Orthodontics &mdash; We Build Clinical Confidence.</h2>

                    <div className="ortho-why-grid">
                        <div className="ortho-why-media">
                            <img src="/assets/img/about/teaching.webp" alt="Why Choose Us" className="ortho-why-img" />
                        </div>

                        <div className="ortho-why-cards">
                            {reasons.map((reason) => (
                                <div className="ortho-why-card" key={reason.title}>
                                    <span className="ortho-why-icon">
                                        <i className={`fas ${reason.icon}`}></i>
                                    </span>
                                    <h3>{reason.title}</h3>
                                    <p>{reason.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            {/*================= Why choose us End =================*/}

            {/*================= Audience & outcomes start =================*/}
            <section className="ortho-section">
                <div className="container">
                    <span className="ortho-eyebrow-tag ortho-eyebrow-center">Fit &amp; Outcomes</span>
                    <h2 className="ortho-block-title">Is This Programme Right for You?</h2>

                    <div className="ortho-fit-grid">
                        <div className="ortho-fit-card">
                            <span className="ortho-fit-icon">
                                <i className="fas fa-user-doctor"></i>
                            </span>
                            <h3>Who Should Attend</h3>
                            <ul className="ortho-list">
                                {audience.map((item) => (
                                    <li key={item}>
                                        <i className="fas fa-check-circle"></i>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="ortho-fit-card ortho-fit-card-accent">
                            <span className="ortho-fit-icon">
                                <i className="fas fa-chart-line"></i>
                            </span>
                            <h3>What You&rsquo;ll Be Able to Do</h3>
                            <ul className="ortho-list">
                                {outcomes.map((item) => (
                                    <li key={item}>
                                        <i className="fas fa-check-circle"></i>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="vl-cta-btns enquire-btn" id="bookNowBtn" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                        <Link href="/contact">Enquire Now</Link>
                    </div>
                </div>
            </section>
            {/*================= Audience & outcomes End =================*/}
        </>
    );
}
