const education = [
    { degree: "M.B.B.S", place: "Govt. Medical College, Tirunelveli, Tamil Nadu" },
    { degree: "D.L.O", place: "Dayanand Medical College, Ludhiana, Punjab" },
    { degree: "DNB (ENT)", place: "St. Stephens Hospital, Tis Hazari, Delhi" },
];

const practice = [
    { place: "Fims Hospital, Sonipat", since: "Consultant since Jan 2017" },
    { place: "Bhagwan Das Hospital, Sonipat", since: "Consultant since March 2019" },
    { place: "Cygnus JK Hindu Hospital, Sonipat", since: "Consultant since Feb 2019" },
    { place: "Maharaja Agarsein Charitable Hospital, Gannaur", since: "Consultant since Feb 2019" },
    { place: "Oscar Hospital, Sonipat", since: "Consultant since March 2021" },
    { place: "Also visits various hospitals and clinics", since: "For surgeries and consultation" },
];

export default function Section2() {
    return (
        <>
            {/*================= Education & practice start =================*/}
            <section className="dr-detail-section dr-detail-section-alt">
                <div className="container">
                    <span className="dr-detail-eyebrow">Credentials &amp; Practice</span>
                    <h2 className="dr-detail-title">Education &amp; Current Practice</h2>

                    <div className="dr-info-panels">
                        <div className="dr-info-panel">
                            <div className="dr-info-panel-head">
                                <span className="dr-info-panel-icon">
                                    <i className="fas fa-graduation-cap"></i>
                                </span>
                                <h3>Education</h3>
                            </div>
                            {education.map((item) => (
                                <div className="dr-info-row" key={item.degree}>
                                    <strong>{item.degree}</strong>
                                    <span>{item.place}</span>
                                </div>
                            ))}
                        </div>

                        <div className="dr-info-panel">
                            <div className="dr-info-panel-head">
                                <span className="dr-info-panel-icon">
                                    <i className="fas fa-hospital"></i>
                                </span>
                                <h3>Current Practice</h3>
                            </div>
                            {practice.map((item) => (
                                <div className="dr-info-row" key={item.place}>
                                    <strong>{item.place}</strong>
                                    <span>{item.since}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            {/*================= Education & practice End =================*/}
        </>
    );
}
