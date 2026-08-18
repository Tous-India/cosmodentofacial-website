const formatFacts = [
    { icon: "fa-calendar-days", label: "Duration", value: "12 Months" },
    { icon: "fa-chalkboard-user", label: "Format", value: "Lectures + Hands-On" },
    { icon: "fa-user-injured", label: "Practical", value: "Live Patient Demos" },
    { icon: "fa-notes-medical", label: "Cases", value: "6 Total Cases" },
];

const transformations = [
    {
        before: "Uncertain when to treat vs. when to refer out",
        after: "Confident diagnosing and treatment-planning common cases",
    },
    {
        before: "Hesitant with fixed appliances and wire mechanics",
        after: "Comfortable placing and adjusting fixed appliances",
    },
    {
        before: "No clear approach to Class II & Class III malocclusion",
        after: "Confident correcting Class II, Class III, open bite, and deep bite cases",
    },
    {
        before: "Unsure how to finish and retain a case long-term",
        after: "Equipped with reliable retention protocols",
    },
];

export default function Section2() {
    return (
        <>
            {/*================= FOMO section start =================*/}
            <section className="ortho-fomo">
                <div className="container">
                    <div className="ortho-fomo-inner">
                        <span className="ortho-fomo-icon">
                            <i className="fas fa-triangle-exclamation"></i>
                            <span className="ortho-fomo-ping"></span>
                        </span>
                        <div className="ortho-fomo-text">
                            <span className="ortho-fomo-tag">Limited Availability</span>
                            <h3>Seats Fill Up Fast &mdash; Every Single Batch</h3>
                            <p>Each batch is kept intentionally small so every participant gets real hands-on time. Once a batch is full, you&rsquo;ll need to wait for the next one.</p>
                        </div>
                    </div>
                </div>
            </section>
            {/*================= FOMO section End =================*/}

            {/*================= Format facts bar start =================*/}
            <section className="ortho-facts">
                <div className="container">
                    <div className="ortho-facts-row">
                        {formatFacts.map((fact) => (
                            <div className="ortho-facts-item" key={fact.label}>
                                <span className="ortho-facts-icon">
                                    <i className={`fas ${fact.icon}`}></i>
                                </span>
                                <span className="ortho-facts-value">{fact.value}</span>
                                <span className="ortho-facts-label">{fact.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/*================= Format facts bar End =================*/}

            {/*================= Challenge section start =================*/}
            <section className="ortho-challenge">
                <div className="container">
                    <span className="ortho-eyebrow-tag">The Challenge</span>
                    <h2 className="ortho-block-title">
                        You Know the Theory &mdash; Applying It Chairside Is a Different Skill.
                    </h2>

                    <div className="ortho-transform">
                        <div className="ortho-transform-head">
                            <span className="ortho-transform-head-label ortho-transform-head-before">Before</span>
                            <span></span>
                            <span className="ortho-transform-head-label ortho-transform-head-after">After</span>
                        </div>
                        {transformations.map((item) => (
                            <div className="ortho-transform-row" key={item.before}>
                                <p className="ortho-transform-before"><i className="fas fa-xmark"></i>{item.before}</p>
                                <span className="ortho-transform-arrow">
                                    <i className="fas fa-arrow-right"></i>
                                </span>
                                <p className="ortho-transform-after">{item.after}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/*================= Challenge section End =================*/}
        </>
    );
}
